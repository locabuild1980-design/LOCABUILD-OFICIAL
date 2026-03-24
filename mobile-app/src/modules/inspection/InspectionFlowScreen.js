import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet, Text, View, ScrollView, TouchableOpacity,
  SafeAreaView, Alert, ActivityIndicator, Image, Dimensions, Platform
} from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { 
  ArrowLeft, Camera, Video, Clipboard, CheckCircle, 
  User, Truck, X, Plus, ChevronRight, PenTool, MapPin
} from 'lucide-react-native';
import { inspectionService } from '../../core/api/api';
import * as ImagePicker from 'react-native-image-picker';
import Geolocation from '@react-native-community/geolocation';

const { width } = Dimensions.get('window');

const CHECKLIST_ITEMS = [
  'Equipamento liga corretamente?',
  'Cabos e conexões intactas?',
  'Estrutura física sem danos graves?',
  'Acessórios completos (Cilindros, chaves, mangueiras)?',
  'Limpeza adequada para uso?'
];

export default function InspectionFlowScreen({ route, navigation }) {
  const { type, orderId } = route.params; // 'checkin' or 'checkout'
  const isCheckin = type === 'checkin';
  
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [who, setWho] = useState(''); // 'locatario' or 'parceiro'
  const [photos, setPhotos] = useState([]);
  const [video, setVideo] = useState(null);
  const [checklist, setChecklist] = useState(CHECKLIST_ITEMS.map(item => ({ item, ok: null })));
  const [signed, setSigned] = useState(false);
  const [location, setLocation] = useState(null);

  useEffect(() => {
    Geolocation.getCurrentPosition(
      (pos) => setLocation(pos),
      (err) => console.log('GPS Error:', err),
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
    );
  }, []);

  const handlePickPhoto = () => {
    if (photos.length >= 10) return;
    ImagePicker.launchCamera({ mediaType: 'photo', quality: 0.7 }, (resp) => {
      if (resp.assets) {
        setPhotos([...photos, resp.assets[0]]);
      }
    });
  };

  const handlePickVideo = () => {
    ImagePicker.launchCamera({ mediaType: 'video', videoQuality: 'medium', durationLimit: 30 }, (resp) => {
      if (resp.assets) {
        setVideo(resp.assets[0]);
      }
    });
  };

  const toggleCheck = (idx, val) => {
    const newCheck = [...checklist];
    newCheck[idx].ok = val;
    setChecklist(newCheck);
  };

  const isFormValid = () => {
    if (step === 1 && !who) return false;
    if (step === 2 && photos.length < 3) return false;
    if (step === 3 && !video) return false;
    if (step === 4 && checklist.some(c => c.ok === null)) return false;
    if (step === 5 && !signed) return false;
    return true;
  };

  const handleFinish = async () => {
    setLoading(true);
    try {
      const data = {
        orderId,
        type,
        role: who.toUpperCase(),
        gps: { lat: location?.coords?.latitude, lng: location?.coords?.longitude },
        timestamp: new Date().toISOString(),
        photos: photos.map(p => p.uri),
        videoUrl: video?.uri,
        checklist: checklist,
        signatureUrl: 'simulated_signature_url', // Mock for now
        status: 'completed'
      };

      await inspectionService.submit(data);

      Alert.alert('Sucesso! 🎉', `${isCheckin ? 'Check-in' : 'Check-out'} realizado com sucesso.`, [
        { text: 'Ir para Home', onPress: () => navigation.navigate('Home') }
      ]);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível enviar a inspeção agora. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const renderStepContent = () => {
    switch(step) {
      case 1: // Identificação
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Quem está realizando a {isCheckin ? 'retirada' : 'devolução'}?</Text>
            <TouchableOpacity 
              style={[styles.roleBtn, who === 'locatario' && styles.roleBtnActive]} 
              onPress={() => setWho('locatario')}
            >
              <User color={who === 'locatario' ? '#FFF' : COLORS.primary} size={32} />
              <Text style={[styles.roleBtnText, who === 'locatario' && { color: '#FFF' }]}>Sou o Locatário</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.roleBtn, who === 'parceiro' && styles.roleBtnActive]} 
              onPress={() => setWho('parceiro')}
            >
              <Truck color={who === 'parceiro' ? '#FFF' : COLORS.primary} size={32} />
              <Text style={[styles.roleBtnText, who === 'parceiro' && { color: '#FFF' }]}>Sou o Parceiro Logístico</Text>
            </TouchableOpacity>
          </View>
        );
      case 2: // Fotos (3-10)
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Fotos de Evidência</Text>
            <Text style={styles.stepSub}>Mínimo 3, máximo 10 fotos. Mostre o estado atual e etiquetas.</Text>
            <View style={styles.photoGrid}>
              {photos.map((p, i) => (
                <View key={i} style={styles.photoThumb}>
                  <Image source={{ uri: p.uri }} style={styles.photoImg} />
                  <TouchableOpacity style={styles.removePhoto} onPress={() => setPhotos(photos.filter((_, idx) => idx !== i))}>
                    <X color="#FFF" size={12} />
                  </TouchableOpacity>
                </View>
              ))}
              {photos.length < 10 && (
                <TouchableOpacity style={styles.addPhoto} onPress={handlePickPhoto}>
                  <Camera color={COLORS.primary} size={30} />
                  <Text style={styles.addPhotoText}>Adicionar</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        );
      case 3: // Vídeo (5-30s)
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Vídeo de Funcionamento</Text>
            <Text style={styles.stepSub}>Grave um vídeo curto (5-30s) provando que o equipamento está ligando.</Text>
            <TouchableOpacity style={styles.videoBtn} onPress={handlePickVideo}>
              {video ? (
                <View style={styles.videoPlaceholder}>
                  <CheckCircle color="#4CAF50" size={40} />
                  <Text style={styles.videoText}>Vídeo Gravado</Text>
                </View>
              ) : (
                <>
                  <Video color={COLORS.primary} size={40} />
                  <Text style={styles.videoText}>Gravar Vídeo</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        );
      case 4: // Checklist
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Inspeção de Itens</Text>
            {checklist.map((c, i) => (
              <View key={i} style={styles.checkCard}>
                <Text style={styles.checkText}>{c.item}</Text>
                <View style={styles.checkRow}>
                  <TouchableOpacity 
                    style={[styles.checkBtn, c.ok === true && styles.checkBtnOk]} 
                    onPress={() => toggleCheck(i, true)}
                  >
                    <Text style={[styles.checkBtnText, c.ok === true && { color: '#FFF' }]}>SIM</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={[styles.checkBtn, c.ok === false && styles.checkBtnNok]} 
                    onPress={() => toggleCheck(i, false)}
                  >
                    <Text style={[styles.checkBtnText, c.ok === false && { color: '#FFF' }]}>NÃO</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        );
      case 5: // Assinatura
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Assinatura Digital</Text>
            <Text style={styles.stepSub}>Assine abaixo para confirmar a {isCheckin ? 'retirada' : 'devolução'}.</Text>
            <TouchableOpacity style={styles.signatureBox} onPress={() => setSigned(true)}>
              {signed ? (
                <Text style={styles.signedText}>Assinado Digitalmente ✔️</Text>
              ) : (
                <>
                  <PenTool color={COLORS.textSecondary} size={30} />
                  <Text style={styles.signActionText}>Toque para assinar</Text>
                </>
              )}
            </TouchableOpacity>
            <View style={styles.metaRow}>
              <MapPin color={COLORS.primary} size={14} />
              <Text style={styles.metaText}>{location ? 'Localização Capturada' : 'Capturando GPS...'}</Text>
            </View>
          </View>
        );
      default: return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={26} />
        </TouchableOpacity>
        <Image 
          source={require('../../assets/logo_oficial.png')} 
          style={styles.logo} 
          resizeMode="contain"
        />
        <View style={{ width: 26 }} />
      </View>

      <View style={styles.progBarContainer}>
        {[1,2,3,4,5].map(i => (
          <View key={i} style={[styles.progStep, step >= i && styles.progStepActive]} />
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {renderStepContent()}
      </ScrollView>

      <View style={styles.footer}>
        {step > 1 && (
          <TouchableOpacity style={styles.backBtn} onPress={() => setStep(step - 1)}>
            <Text style={styles.backBtnText}>Voltar</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity 
          style={[styles.nextBtn, !isFormValid() && styles.nextBtnDisabled]} 
          onPress={() => step < 5 ? setStep(step + 1) : handleFinish()}
          disabled={!isFormValid() || loading}
        >
          {loading ? <ActivityIndicator color="#FFF" /> : (
            <Text style={styles.nextBtnText}>{step === 5 ? 'Finalizar' : 'Avançar'}</Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', 
    paddingHorizontal: 20, paddingVertical: 15, backgroundColor: COLORS.card 
  },
  logo: { width: 120, height: 40 },
  progBarContainer: { flexDirection: 'row', height: 4, backgroundColor: 'rgba(255,255,255,0.1)' },
  progStep: { flex: 1, height: '100%' },
  progStepActive: { backgroundColor: COLORS.primary },
  scroll: { padding: 20, paddingBottom: 100 },
  stepContainer: { flex: 1 },
  stepTitle: { color: '#FFF', fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 25 },
  stepSub: { color: COLORS.textSecondary, fontSize: 13, textAlign: 'center', marginBottom: 20 },
  roleBtn: { 
    backgroundColor: COLORS.card, padding: 25, borderRadius: SIZES.radius, 
    flexDirection: 'row', alignItems: 'center', marginBottom: 15, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)'
  },
  roleBtnActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  roleBtnText: { color: COLORS.textSecondary, fontSize: 16, fontWeight: 'bold', marginLeft: 20 },
  photoGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  photoThumb: { width: '30%', height: 100, marginBottom: 15, borderRadius: 8, overflow: 'hidden' },
  photoImg: { width: '100%', height: '100%' },
  removePhoto: { position: 'absolute', top: 5, right: 5, backgroundColor: 'rgba(0,0,0,0.5)', width: 20, height: 20, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  addPhoto: { width: '30%', height: 100, borderStyle: 'dashed', borderWidth: 1.5, borderColor: COLORS.primary, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(249,106,5,0.05)' },
  addPhotoText: { color: COLORS.primary, fontSize: 10, marginTop: 5, fontWeight: 'bold' },
  videoBtn: { height: 200, backgroundColor: COLORS.card, borderRadius: SIZES.radius, alignItems: 'center', justifyContent: 'center', borderStyle: 'dashed', borderWidth: 1.5, borderColor: COLORS.primary },
  videoText: { color: COLORS.primary, fontSize: 16, fontWeight: 'bold', marginTop: 15 },
  videoPlaceholder: { alignItems: 'center' },
  checkCard: { backgroundColor: COLORS.card, padding: 15, borderRadius: 12, marginBottom: 12 },
  checkText: { color: '#FFF', fontSize: 14, marginBottom: 12 },
  checkRow: { flexDirection: 'row' },
  checkBtn: { flex: 1, height: 40, backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  checkBtnOk: { backgroundColor: '#4CAF50' },
  checkBtnNok: { backgroundColor: '#FF4444' },
  checkBtnText: { color: COLORS.textSecondary, fontWeight: 'bold' },
  signatureBox: { height: 200, backgroundColor: COLORS.card, borderRadius: SIZES.radius, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  signActionText: { color: COLORS.textSecondary, marginTop: 10 },
  signedText: { color: '#4CAF50', fontWeight: 'bold', fontSize: 18 },
  metaRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 20 },
  metaText: { color: COLORS.textSecondary, fontSize: 12, marginLeft: 6 },
  footer: { 
    position: 'absolute', bottom: 0, left: 0, right: 0, 
    flexDirection: 'row', padding: 20, backgroundColor: COLORS.background, borderTopWidth: 1, borderColor: 'rgba(255,255,255,0.05)'
  },
  nextBtn: { flex: 2, height: 56, backgroundColor: COLORS.primary, borderRadius: SIZES.radius, alignItems: 'center', justifyContent: 'center' },
  nextBtnDisabled: { backgroundColor: 'rgba(249,106,5,0.3)' },
  nextBtnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  backBtn: { flex: 1, height: 56, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  backBtnText: { color: COLORS.textSecondary, fontSize: 16 }
});
