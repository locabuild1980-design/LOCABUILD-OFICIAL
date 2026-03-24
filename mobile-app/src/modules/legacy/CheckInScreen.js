import React, { useState, useRef } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { orderService } from '../services/api';
import {
  StyleSheet, Text, View, TouchableOpacity, SafeAreaView,
  ScrollView, Alert, Dimensions
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import {
  ArrowLeft, ArrowRight, Camera, Video, CheckCircle,
  AlertCircle, PenLine, MapPin, X, User, Truck,
  ShieldCheck, FileCheck
} from 'lucide-react-native';

const { width } = Dimensions.get('window');
const TOTAL_STEPS = 5;

const CHECKLIST_ITEMS = [
  { id: 'liga', label: 'Equipamento liga corretamente?', critico: true },
  { id: 'cabos', label: 'Cabos e conexões intactos?', critico: true },
  { id: 'estrutura', label: 'Estrutura sem danos visíveis?', critico: true },
  { id: 'acessorios', label: 'Acessórios completos conforme anúncio?', critico: false },
  { id: 'serial', label: 'Número de série visível e legível?', critico: false },
];

function StepHeader({ step, total, title, desc }) {
  return (
    <View style={sty.stepHeader}>
      <View style={sty.stepBubbles}>
        {Array.from({ length: total }).map((_, i) => (
          <View key={i} style={[sty.stepBubble, i < step - 1 && sty.stepBubbleDone, i === step - 1 && sty.stepBubbleCurrent]}>
            {i < step - 1
              ? <CheckCircle color="#FFF" size={12} />
              : <Text style={[sty.stepBubbleText, i === step - 1 && { color: '#FFF' }]}>{i + 1}</Text>
            }
          </View>
        ))}
      </View>
      <Text style={sty.stepTitle}>{title}</Text>
      {desc ? <Text style={sty.stepDesc}>{desc}</Text> : null}
    </View>
  );
}

function PhotoGrid({ photos, onAdd, onRemove, min = 3 }) {
  return (
    <View>
      <View style={sty.photoGrid}>
        {photos.map(p => (
          <View key={p.id} style={sty.photoThumb}>
            <Camera color={COLORS.primary} size={22} />
            <Text style={sty.photoLabel}>{p.label}</Text>
            <TouchableOpacity style={sty.photoRemove} onPress={() => onRemove(p.id)}>
              <X color="#FFF" size={12} />
            </TouchableOpacity>
          </View>
        ))}
        <TouchableOpacity style={sty.addPhotoBtn} onPress={onAdd}>
          <Camera color={COLORS.primary} size={28} />
          <Text style={sty.addPhotoBtnText}>+ Foto</Text>
        </TouchableOpacity>
      </View>
      <View style={sty.photoProgress}>
        <View style={[sty.photoProgressFill, { width: `${Math.min((photos.length / min) * 100, 100)}%` }]} />
      </View>
      <Text style={sty.photoCount}>
        {photos.length < min ? `${photos.length}/${min} fotos obrigatórias` : `✓ ${photos.length} fotos adicionadas`}
      </Text>
    </View>
  );
}

export default function CheckInScreen({ navigation, route }) {
  const { pedidoId = '1', equipmentName = 'Equipamento' } = route.params || {};

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [papel, setPapel] = useState('');
  const FOTO_LABELS = ['Frente', 'Lateral esquerda', 'Lateral direita', 'Parte elétrica', 'Número de série'];
  const [photos, setPhotos] = useState([]);
  const photoCount = useRef(0);
  const [videoOk, setVideoOk] = useState(false);
  const [checklist, setChecklist] = useState(
    CHECKLIST_ITEMS.reduce((acc, i) => ({ ...acc, [i.id]: null }), {})
  );
  const [assinado, setAssinado] = useState(false);
  const [gps, setGps] = useState(null);

  const stepValid = () => {
    if (step === 1) return !!papel;
    if (step === 2) return photos.length >= 3;
    if (step === 3) return videoOk;
    if (step === 4) return Object.values(checklist).every(v => v !== null);
    if (step === 5) return assinado && !!gps;
    return false;
  };

  const addPhoto = async () => {
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.7,
    });

    if (!result.canceled) {
      photoCount.current += 1;
      const label = FOTO_LABELS[photos.length] || `Foto ${photos.length + 1}`;
      setPhotos(prev => [...prev, { 
        id: String(photoCount.current), 
        uri: result.assets[0].uri, 
        label 
      }]);
    }
  };

  const capturarGPS = () => {
    setTimeout(() => setGps({ lat: -23.5505, lng: -46.6333, acc: '5m' }), 800);
  };

  const handleConcluir = async () => {
    setLoading(true);
    try {
      // Subir a primeira foto como teste real
      if (photos.length > 0) {
        const formData = new FormData();
        const firstPhoto = photos[0];
        
        // Android/iOS precisam que o URI seja tratado
        formData.append('file', {
          uri: firstPhoto.uri,
          name: `checkin_${pedidoId}.jpg`,
          type: 'image/jpeg',
        });

        await orderService.uploadInspectionPhoto(pedidoId, formData);
        console.log('FOTO ENVIADA COM SUCESSO AO BACKEND');
      }

      const body = {
        orderId: pedidoId,
        type: 'CHECK_IN_RETIRADA',
        userId: '1', // Simulado
        checklist,
        lat: gps?.lat || 0,
        lng: gps?.lng || 0,
      };

      await orderService.createInspection(pedidoId, body);
      
      setLoading(false);
      Alert.alert('Check-In Concluído! ✅',
        'Retirada registrada com sucesso. A foto está no Firebase Storage.',
        [{ text: 'Ver Atividades', onPress: () => navigation.navigate('Activities') }]
      );
    } catch (error) {
      setLoading(false);
      console.error('Erro no checkin:', error);
      Alert.alert('Erro', 'Não foi possível enviar a vistoria.');
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <View>
            <StepHeader step={1} total={TOTAL_STEPS} title="Quem está retirando o equipamento?" desc="Selecione seu papel nesta operação para registrar a responsabilidade corretamente." />
            {[
              { key: 'locatario', label: 'Sou o Locatário', desc: 'Estou retirando para uso próprio.', Icon: User, color: '#2196F3' },
              { key: 'parceiro', label: 'Sou o Parceiro (Motorista)', desc: 'Estou coletando para entrega ao locatário.', Icon: Truck, color: COLORS.primary },
            ].map(r => (
              <TouchableOpacity key={r.key} style={[sty.roleCard, papel === r.key && sty.roleCardActive]} onPress={() => setPapel(r.key)}>
                <View style={[sty.roleIcon, { backgroundColor: `${r.color}18` }]}><r.Icon color={r.color} size={28} /></View>
                <View style={{ flex: 1, marginLeft: 16 }}>
                  <Text style={sty.roleLabel}>{r.label}</Text>
                  <Text style={sty.roleDesc}>{r.desc}</Text>
                </View>
                {papel === r.key && <CheckCircle color={COLORS.primary} size={22} />}
              </TouchableOpacity>
            ))}
          </View>
        );

      case 2:
        return (
          <View>
            <StepHeader step={2} total={TOTAL_STEPS} title="Fotografe o Equipamento" desc="Mínimo 3 fotos obrigatórias: frente, lateral, parte elétrica e número de série." />
            <PhotoGrid photos={photos} onAdd={addPhoto} onRemove={id => setPhotos(p => p.filter(x => x.id !== id))} />
            <View style={sty.tipBox}>
              <AlertCircle color={COLORS.primary} size={14} />
              <Text style={sty.tipText}>Fotos nítidas protegem você. Documente danos pré-existentes para evitar responsabilização futura.</Text>
            </View>
          </View>
        );

      case 3:
        return (
          <View>
            <StepHeader step={3} total={TOTAL_STEPS} title="Grave o Equipamento Funcionando" desc="Vídeo de 5 a 30 segundos provando que o equipment funciona na retirada." />
            <TouchableOpacity
              style={[sty.videoCard, videoOk && sty.videoCardDone]}
              onPress={() => Alert.alert('Gravar vídeo', 'Grave a prova de funcionamento.', [
                { text: 'Simular gravação ✓', onPress: () => setVideoOk(true) },
                { text: 'Cancelar', style: 'cancel' }
              ])}
            >
              {videoOk ? <CheckCircle color="#4CAF50" size={48} /> : <Video color={COLORS.primary} size={48} />}
              <Text style={[sty.videoLabel, videoOk && { color: '#4CAF50' }]}>
                {videoOk ? 'Vídeo registrado com sucesso!' : 'Toque para gravar vídeo'}
              </Text>
              <Text style={sty.videoSub}>{videoOk ? 'Prova de funcionamento salva.' : 'Mín. 5s • Máx. 30s'}</Text>
            </TouchableOpacity>
            <View style={sty.tipBox}>
              <AlertCircle color={COLORS.primary} size={14} />
              <Text style={sty.tipText}>O vídeo tem valor jurídico e protege locador e locatário em disputas.</Text>
            </View>
          </View>
        );

      case 4:
        return (
          <View>
            <StepHeader step={4} total={TOTAL_STEPS} title="Checklist de Inspeção" desc='Responda todos os itens. Itens com ★ são críticos para definição de responsabilidade.' />
            {CHECKLIST_ITEMS.map(item => (
              <View key={item.id} style={sty.checkItem}>
                <View style={{ flex: 1 }}>
                  <Text style={sty.checkLabel}>{item.critico ? '★ ' : ''}{item.label}</Text>
                </View>
                <View style={sty.checkBtns}>
                  <TouchableOpacity style={[sty.checkBtn, checklist[item.id] === true && sty.checkBtnSim]} onPress={() => setChecklist(c => ({ ...c, [item.id]: true }))}>
                    <Text style={[sty.checkBtnText, checklist[item.id] === true && { color: '#FFF' }]}>SIM</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={[sty.checkBtn, checklist[item.id] === false && sty.checkBtnNao]} onPress={() => setChecklist(c => ({ ...c, [item.id]: false }))}>
                    <Text style={[sty.checkBtnText, checklist[item.id] === false && { color: '#FFF' }]}>NÃO</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
            {Object.values(checklist).some(v => v === false) && (
              <View style={[sty.tipBox, { borderColor: '#FF9800' }]}>
                <AlertCircle color="#FF9800" size={14} />
                <Text style={[sty.tipText, { color: '#FF9800' }]}>Itens marcados NÃO são registrados como condição pré-existente e protegem você.</Text>
              </View>
            )}
          </View>
        );

      case 5:
        return (
          <View>
            <StepHeader step={5} total={TOTAL_STEPS} title="Assinatura e Localização GPS" desc="Finalize com assinatura digital e captura de GPS para validade jurídica completa." />
            <Text style={sty.subLabel}>Assinatura Digital</Text>
            <TouchableOpacity
              style={[sty.signatureBox, assinado && sty.signatureBoxDone]}
              onPress={() => Alert.alert('Assinar', 'Assine confirmando a retirada.', [
                { text: 'Confirmar ✓', onPress: () => setAssinado(true) },
                { text: 'Cancelar', style: 'cancel' }
              ])}
            >
              {assinado
                ? <><CheckCircle color="#4CAF50" size={32} /><Text style={[sty.signLabel, { color: '#4CAF50', marginTop: 8 }]}>Assinatura registrada</Text></>
                : <><PenLine color={COLORS.primary} size={32} /><Text style={sty.signLabel}>Toque para assinar</Text></>
              }
            </TouchableOpacity>

            <Text style={[sty.subLabel, { marginTop: 16 }]}>Localização GPS</Text>
            <TouchableOpacity style={[sty.gpsBtn, gps && sty.gpsBtnDone]} onPress={capturarGPS}>
              <MapPin color={gps ? '#4CAF50' : COLORS.primary} size={22} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={sty.gpsLabel}>{gps ? 'Localização capturada' : 'Capturar GPS agora'}</Text>
                {gps && <Text style={sty.gpsSub}>Lat: {gps.lat} • Lng: {gps.lng} • ±{gps.acc}</Text>}
              </View>
              {gps && <CheckCircle color="#4CAF50" size={18} />}
            </TouchableOpacity>

            <View style={sty.tipBox}>
              <ShieldCheck color={COLORS.primary} size={14} />
              <Text style={sty.tipText}>GPS + Assinatura + Fotos + Vídeo + Checklist = validade jurídica completa para todos os envolvidos.</Text>
            </View>
          </View>
        );
    }
  };

  return (
    <SafeAreaView style={sty.container}>
      <View style={sty.header}>
        <TouchableOpacity onPress={() => step > 1 ? setStep(s => s - 1) : navigation.goBack()}>
          <ArrowLeft color="#FFF" size={26} />
        </TouchableOpacity>
        <View style={{ alignItems: 'center' }}>
          <Text style={sty.headerTitle}>Check-In (Retirada)</Text>
          <Text style={sty.headerSub}>Pedido #{pedidoId} • {equipmentName}</Text>
        </View>
        <View style={{ width: 26 }} />
      </View>

      <View style={sty.progressBar}>
        <View style={[sty.progressFill, { width: `${(step / TOTAL_STEPS) * 100}%` }]} />
      </View>

      <ScrollView contentContainerStyle={sty.scroll} showsVerticalScrollIndicator={false}>
        {renderStep()}
      </ScrollView>

      <View style={sty.footer}>
        {step > 1 && (
          <TouchableOpacity style={sty.backBtn} onPress={() => setStep(s => s - 1)}>
            <ArrowLeft color={COLORS.primary} size={20} />
            <Text style={sty.backBtnText}>Voltar</Text>
          </TouchableOpacity>
        )}
        {step < TOTAL_STEPS ? (
          <TouchableOpacity
            style={[sty.nextBtn, !stepValid() && { opacity: 0.4 }]}
            onPress={() => stepValid() && setStep(s => s + 1)}
            disabled={!stepValid()}
          >
            <Text style={sty.nextBtnText}>Próximo</Text>
            <ArrowRight color="#FFF" size={20} />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[sty.concludeBtn, (!stepValid() || loading) && { opacity: 0.5 }]}
            onPress={stepValid() ? handleConcluir : undefined}
            disabled={!stepValid() || loading}
          >
            <FileCheck color="#FFF" size={20} />
            <Text style={sty.concludeBtnText}>{loading ? 'Registrando...' : 'Concluir Check-In'}</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

const sty = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.card, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.06)' },
  headerTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  headerSub: { color: COLORS.textSecondary, fontSize: 11 },
  progressBar: { height: 4, backgroundColor: 'rgba(255,255,255,0.08)' },
  progressFill: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 2 },
  scroll: { padding: 20, paddingBottom: 110 },
  stepHeader: { marginBottom: 24 },
  stepBubbles: { flexDirection: 'row', marginBottom: 16 },
  stepBubble: { width: 30, height: 30, borderRadius: 15, backgroundColor: 'rgba(255,255,255,0.08)', alignItems: 'center', justifyContent: 'center', marginRight: 8, borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)' },
  stepBubbleDone: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  stepBubbleCurrent: { borderColor: COLORS.primary, backgroundColor: 'rgba(255,107,0,0.15)' },
  stepBubbleText: { color: COLORS.textSecondary, fontSize: 12, fontWeight: 'bold' },
  stepTitle: { color: '#FFF', fontSize: 19, fontWeight: 'bold', marginBottom: 6 },
  stepDesc: { color: COLORS.textSecondary, fontSize: 13, lineHeight: 19 },
  roleCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 18, marginBottom: 14, borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.08)' },
  roleCardActive: { borderColor: COLORS.primary },
  roleIcon: { width: 52, height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  roleLabel: { color: '#FFF', fontSize: 15, fontWeight: 'bold' },
  roleDesc: { color: COLORS.textSecondary, fontSize: 12, marginTop: 3 },
  photoGrid: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 10 },
  photoThumb: { width: 88, height: 88, borderRadius: 10, backgroundColor: 'rgba(255,107,0,0.08)', alignItems: 'center', justifyContent: 'center', margin: 5, borderWidth: 1, borderColor: 'rgba(255,107,0,0.25)', position: 'relative' },
  photoLabel: { color: COLORS.primary, fontSize: 9, fontWeight: 'bold', marginTop: 4, textAlign: 'center' },
  photoRemove: { position: 'absolute', top: 4, right: 4, backgroundColor: 'rgba(0,0,0,0.6)', borderRadius: 8, padding: 2 },
  addPhotoBtn: { width: 88, height: 88, borderRadius: 10, borderStyle: 'dashed', borderWidth: 1.5, borderColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,107,0,0.04)', margin: 5 },
  addPhotoBtnText: { color: COLORS.primary, fontSize: 12, fontWeight: 'bold', marginTop: 4 },
  photoProgress: { height: 4, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 2, marginBottom: 6, overflow: 'hidden' },
  photoProgressFill: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 2 },
  photoCount: { color: COLORS.textSecondary, fontSize: 12, textAlign: 'right' },
  videoCard: { alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 40, marginBottom: 16, borderStyle: 'dashed', borderWidth: 1.5, borderColor: COLORS.primary },
  videoCardDone: { borderColor: '#4CAF50', borderStyle: 'solid' },
  videoLabel: { color: '#FFF', fontSize: 15, fontWeight: 'bold', marginTop: 14 },
  videoSub: { color: COLORS.textSecondary, fontSize: 12, marginTop: 4 },
  checkItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 14, marginBottom: 10 },
  checkLabel: { color: '#FFF', fontSize: 14, lineHeight: 20 },
  checkBtns: { flexDirection: 'row', marginLeft: 10 },
  checkBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8, backgroundColor: 'rgba(255,255,255,0.06)', marginLeft: 6, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  checkBtnSim: { backgroundColor: '#4CAF50', borderColor: '#4CAF50' },
  checkBtnNao: { backgroundColor: '#FF4444', borderColor: '#FF4444' },
  checkBtnText: { color: COLORS.textSecondary, fontSize: 12, fontWeight: 'bold' },
  subLabel: { color: COLORS.textSecondary, fontSize: 12, fontWeight: 'bold', marginBottom: 8, textTransform: 'uppercase' },
  signatureBox: { height: 130, backgroundColor: COLORS.card, borderRadius: SIZES.radius, borderStyle: 'dashed', borderWidth: 1.5, borderColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  signatureBoxDone: { borderColor: '#4CAF50', borderStyle: 'solid' },
  signLabel: { color: COLORS.textSecondary, fontSize: 14, marginTop: 10 },
  gpsBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
  gpsBtnDone: { borderColor: '#4CAF50' },
  gpsLabel: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },
  gpsSub: { color: COLORS.textSecondary, fontSize: 11, marginTop: 2 },
  tipBox: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: 'rgba(255,107,0,0.08)', borderRadius: 8, padding: 12, marginTop: 10, borderWidth: 1, borderColor: 'rgba(255,107,0,0.15)' },
  tipText: { color: COLORS.textSecondary, fontSize: 12, marginLeft: 8, flex: 1, lineHeight: 18 },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, paddingBottom: 28, backgroundColor: COLORS.card, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.06)' },
  backBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  backBtnText: { color: COLORS.primary, fontWeight: 'bold', marginLeft: 6 },
  nextBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.primary, borderRadius: SIZES.radius, paddingVertical: 15, marginLeft: 10 },
  nextBtnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginRight: 8 },
  concludeBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: SIZES.radius, paddingVertical: 15, marginLeft: 10 },
  concludeBtnText: { color: '#FFF', fontSize: 15, fontWeight: 'bold', marginLeft: 8 },
});
