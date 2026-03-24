import React, { useState, useEffect } from 'react';
import {
  StyleSheet, Text, View, TextInput, TouchableOpacity,
  SafeAreaView, ScrollView, Alert, ActivityIndicator,
  KeyboardAvoidingView, Platform, Switch, Image
} from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import {
  ArrowLeft, Camera, Plus, X, ChevronDown, ChevronRight,
  DollarSign, Clock, HelpCircle, CheckCircle, Info, MapPin
} from 'lucide-react-native';
import { equipmentService } from '../../core/api/api';
import { auth } from '../../core/firebaseConfig';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';

// ─── Catálogo de Categorias Dependentes ───────────────────────────────────────
const CATALOG = {
  'Ferramentas': {
    subcategorias: ['Perfuração', 'Corte', 'Acabamento', 'Fixação'],
    tipos: {
      'Perfuração': ['Martelete perfurador', 'Furadeira de impacto', 'Perfuratriz rotativa'],
      'Corte': ['Serra circular', 'Serra sabre', 'Esmerilhadeira'],
      'Acabamento': ['Lixadeira orbital', 'Politriz', 'Pistola de pintura'],
      'Fixação': ['Parafusadeira', 'Pregador a pino', 'Pistola de prego'],
    },
  },
  'Betoneiras': {
    subcategorias: ['Elétrica', 'A gasolina', 'Industrial'],
    tipos: {
      'Elétrica': ['Betoneira 120L', 'Betoneira 250L', 'Betoneira 400L'],
      'A gasolina': ['Betoneira 400L Gasolina', 'Betoneira 600L Gasolina'],
      'Industrial': ['Betoneira Industrial 800L', 'Misturador industrial'],
    },
  },
  'Andaimes': {
    subcategorias: ['Metálico', 'De madeira', 'Suspenso'],
    tipos: {
      'Metálico': ['Andaime tubular', 'Andaime fachadeiro', 'Torre de andaime'],
      'De madeira': ['Andaime de madeira 2m', 'Andaime de madeira 4m'],
      'Suspenso': ['Andaime suspenso elétrico', 'Andaime suspenso manual'],
    },
  },
  'Geradores': {
    subcategorias: ['Portátil', 'Estacionário', 'Silencioso'],
    tipos: {
      'Portátil': ['Gerador 2kVA', 'Gerador 4kVA', 'Gerador 6kVA'],
      'Estacionário': ['Gerador 15kVA', 'Gerador 30kVA'],
      'Silencioso': ['Gerador Silencioso 5kVA', 'Gerador Silencioso 10kVA'],
    },
  },
  'Compressores': {
    subcategorias: ['De pistão', 'De parafuso', 'De diafragma'],
    tipos: {
      'De pistão': ['Compressor de pistão 25L', 'Compressor de pistão 50L'],
      'De parafuso': ['Compressor de parafuso 50L', 'Compressor de parafuso 100L'],
      'De diafragma': ['Compressor de diafragma 10L'],
    },
  },
  'Outros': {
    subcategorias: ['Equipamento especial', 'Múltiplo uso', 'Outros'],
    tipos: {
      'Equipamento especial': ['Equipamento especial'],
      'Múltiplo uso': ['Equipamento múltiplo uso'],
      'Outros': ['Outro'],
    },
  },
};

const CATEGORIAS = Object.keys(CATALOG);
const HORARIOS = ['06:00', '07:00', '08:00', '09:00', '10:00', '16:00', '17:00', '18:00', '19:00', '20:00'];

// ─── Componente de Seletor ─────────────────────────────────────────────────────
function Selector({ label, value, options, onSelect, error, disabled }) {
  const [open, setOpen] = useState(false);
  return (
    <View style={[selectorStyles.container, disabled && { opacity: 0.5 }]}>
      <Text style={selectorStyles.label}>{label}</Text>
      <TouchableOpacity
        style={[selectorStyles.button, error && selectorStyles.buttonError]}
        onPress={() => !disabled && setOpen(!open)}
      >
        <Text style={[selectorStyles.value, !value && selectorStyles.placeholder]}>
          {value || `Selecionar ${label.replace(' *', '')}`}
        </Text>
        <ChevronDown color={COLORS.textSecondary} size={18} />
      </TouchableOpacity>
      {error && <Text style={selectorStyles.errorText}>{error}</Text>}
      {open && (
        <View style={selectorStyles.dropdown}>
          {options.map((opt) => (
            <TouchableOpacity
              key={opt}
              style={selectorStyles.option}
              onPress={() => { onSelect(opt); setOpen(false); }}
            >
              <Text style={[selectorStyles.optionText, value === opt && { color: COLORS.primary, fontWeight: 'bold' }]}>{opt}</Text>
              {value === opt && <CheckCircle color={COLORS.primary} size={16} />}
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

const selectorStyles = StyleSheet.create({
  container: { marginBottom: 14 },
  label: { color: COLORS.textSecondary, fontSize: 12, marginBottom: 6 },
  button: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: SIZES.radius,
    paddingHorizontal: 15, height: 52,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)',
  },
  buttonError: { borderColor: '#FF4444' },
  value: { color: '#FFFFFF', fontSize: 15 },
  placeholder: { color: COLORS.textSecondary },
  errorText: { color: '#FF4444', fontSize: 12, marginTop: 4 },
  dropdown: {
    backgroundColor: COLORS.card, borderRadius: SIZES.radius, marginTop: 4,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)', overflow: 'hidden',
  },
  option: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 15, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  optionText: { color: '#FFFFFF', fontSize: 15 },
});

// ─── Componente de Campo de Texto ──────────────────────────────────────────────
function Field({ label, value, onChangeText, placeholder, keyboardType, multiline, maxLength, error }) {
  return (
    <View style={fieldStyles.container}>
      <Text style={fieldStyles.label}>{label}</Text>
      <TextInput
        style={[fieldStyles.input, multiline && fieldStyles.multiline, error && fieldStyles.inputError]}
        placeholder={placeholder}
        placeholderTextColor={COLORS.textSecondary}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType || 'default'}
        multiline={multiline}
        numberOfLines={multiline ? 4 : 1}
        textAlignVertical={multiline ? 'top' : 'center'}
        maxLength={maxLength}
      />
      {error && <Text style={fieldStyles.errorText}>{error}</Text>}
    </View>
  );
}

const fieldStyles = StyleSheet.create({
  container: { marginBottom: 14 },
  label: { color: COLORS.textSecondary, fontSize: 12, marginBottom: 6 },
  input: {
    backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: SIZES.radius,
    paddingHorizontal: 15, height: 52, color: '#FFFFFF', fontSize: 15,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)',
  },
  multiline: { height: 100, paddingTop: 14 },
  inputError: { borderColor: '#FF4444' },
  errorText: { color: '#FF4444', fontSize: 12, marginTop: 4 },
});

// ─── Tela Principal ────────────────────────────────────────────────────────────
export default function RegisterEquipmentScreen({ navigation }) {
  const [loading, setLoading] = useState(false);
  const [photos, setPhotos] = useState([]); // URLs simuladas
  const [titulo, setTitulo] = useState('');
  const [categoria, setCategoria] = useState('');
  const [subcategoria, setSubcategoria] = useState('');
  const [tipo, setTipo] = useState('');
  const [marcaModelo, setMarcaModelo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [precoDia, setPrecoDia] = useState('');
  const [precoSemana, setPrecoSemana] = useState('');
  const [retirada, setRetirada] = useState('');
  const [devolucao, setDevolucao] = useState('');
  const [isParceiro, setIsParceiro] = useState(false);
  const [perfilUso, setPerfilUso] = useState('');
  const [errors, setErrors] = useState({});
  const [user, setUser] = useState(null);

  useEffect(() => {
    AsyncStorage.getItem('user').then((s) => s && setUser(JSON.parse(s)));
  }, []);

  // Sugerir preço semanal automaticamente (6x a diária com desconto)
  useEffect(() => {
    const dia = parseFloat(precoDia.replace(',', '.'));
    if (!isNaN(dia) && dia > 0) {
      const sugerido = (dia * 6).toFixed(2).replace('.', ',');
      setPrecoSemana(sugerido);
    }
  }, [precoDia]);

  // Reset de seletores dependentes ao trocar categoria
  const handleCategoriaChange = (val) => {
    setCategoria(val);
    setSubcategoria('');
    setPerfilUso('');
    setTipo('');
    setErrors((e) => ({ ...e, categoria: null, subcategoria: null, tipo: null, perfilUso: null }));
  };

  const handleSubcategoriaChange = (val) => {
    setSubcategoria(val);
    setTipo('');
    setErrors((e) => ({ ...e, subcategoria: null, tipo: null }));
  };

  const addPhoto = async () => {
    if (photos.length >= 8) {
      Alert.alert('Limite atingido', 'Você pode enviar no máximo 8 fotos.');
      return;
    }

    const { status: camStatus } = await ImagePicker.requestCameraPermissionsAsync();
    if (camStatus !== 'granted') {
      Alert.alert('Permissão necessária', 'Precisamos de acesso à câmera.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: false,
      aspect: [4, 3],
      quality: 0.7,
    });

    if (!result.canceled) {
      const now = new Date();
      setPhotos((p) => [...p, {
        uri: result.assets[0].uri,
        timestamp: `${now.toLocaleDateString('pt-BR')} ${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`,
        lat: '-23.5505',
        lng: '-46.6333'
      }]);
      setErrors((e) => ({ ...e, photos: null }));
    }
  };

  const removePhoto = (idx) => {
    setPhotos((p) => p.filter((_, i) => i !== idx));
  };

  const validate = () => {
    const newErr = {};
    if (photos.length === 0) newErr.photos = 'Adicione pelo menos 1 foto.';
    if (!titulo || titulo.length < 5) newErr.titulo = 'Título deve ter no mínimo 5 caracteres.';
    if (!categoria) newErr.categoria = 'Selecione uma categoria.';
    if (!subcategoria) newErr.subcategoria = 'Selecione uma subcategoria.';
    if (!tipo) newErr.tipo = 'Selecione o tipo de equipamento.';
    if (!marcaModelo || marcaModelo.length < 2) newErr.marcaModelo = 'Informe a marca/modelo.';
    if (!descricao || descricao.length < 20) newErr.descricao = 'Descrição deve ter no mínimo 20 caracteres.';
    if (!precoDia || parseFloat(precoDia.replace(',', '.')) <= 0) newErr.precoDia = 'Informe um preço por dia válido.';
    if (!precoSemana || parseFloat(precoSemana.replace(',', '.')) <= 0) newErr.precoSemana = 'Informe um preço por semana válido.';
    if (!retirada) newErr.retirada = 'Selecione o horário de retirada.';
    if (!devolucao) newErr.devolucao = 'Selecione o horário de devolução.';
    
    setErrors(newErr);
    return Object.keys(newErr).length === 0;
  };

  const handlePublish = async () => {
    if (!validate()) {
      Alert.alert('Campos incompletos', 'Por favor, corrija os campos destacados antes de publicar.');
      return;
    }

    setLoading(true);
    try {
      const currentUser = auth.currentUser;
      if (!currentUser) {
        Alert.alert('Sessão expirada', 'Por favor, faça login novamente para publicar.');
        navigation.navigate('Login');
        return;
      }

      const equipmentData = {
        ownerId: currentUser.uid,
        ownerEmail: currentUser.email,
        title: titulo,
        categoryId: categoria,
        subcategoryId: subcategoria,
        perfilUso,
        equipmentTypeId: tipo,
        brand: marcaModelo,
        model: marcaModelo, // Simplificado conforme spec
        description: descricao,
        priceDay: parseFloat(precoDia.replace(',', '.')),
        priceWeek: parseFloat(precoSemana.replace(',', '.')),
        pickupTime: retirada,
        returnTime: devolucao,
        isLocaBuildPartner: isParceiro,
        photos: photos.map(p => ({
          uri: p.uri,
          timestamp: p.timestamp,
          location: { lat: p.lat, lng: p.lng }
        })),
        status: 'active'
      };

      const response = await equipmentService.create(equipmentData);

      if (response.data) {
        Alert.alert('Equipamento publicado! 🎉', 'Seu anúncio foi recebido e já está ativo na plataforma.', [
          { text: 'Ir para Home', onPress: () => navigation.navigate('Home') },
        ]);
      }
    } catch (error) {
      Alert.alert('Erro na publicação', error?.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  const subcategorias = getSubcategories(categoria);
  const tipos = getEquipmentTypes(categoria, subcategoria);

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <ArrowLeft color="#FFFFFF" size={26} />
          </TouchableOpacity>
          <Image 
            source={require('../../assets/logo_oficial.png')} 
            style={styles.headerLogo} 
            resizeMode="contain"
          />
          <View style={{ width: 26 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <View style={styles.progressWrapper}>
             <View style={[styles.progressLine, { width: '100%' }]} />
          </View>


          {/* ── Seção: Fotos ──────────────────────────────────── */}
          <Text style={styles.sectionTitle}>Fotos do Equipamento</Text>
          <Text style={styles.sectionHint}>Mínimo 1, máximo 8 fotos. Primeira foto será a capa.</Text>
          {errors.photos && <Text style={styles.errorText}>{errors.photos}</Text>}

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.photoRow}>
            {photos.map((photo, idx) => (
              <View key={idx} style={styles.photoContainer}>
                <View style={styles.photoThumb}>
                  {idx === 0 && <View style={styles.capaBadge}><Text style={styles.capaText}>CAPA</Text></View>}
                  <TouchableOpacity style={styles.removePhoto} onPress={() => removePhoto(idx)}>
                    <X color="#FFFFFF" size={14} />
                  </TouchableOpacity>
                  <Image source={{ uri: photo.uri }} style={styles.thumbImage} />
                </View>
                <View style={styles.photoMeta}>
                  <Text style={styles.photoMetaText}>{photo.timestamp}</Text>
                  <Text style={[styles.photoMetaText, { color: COLORS.primary }]}>{photo.lat}, {photo.lng}</Text>
                </View>
              </View>
            ))}
            {photos.length < 8 && (
              <TouchableOpacity style={styles.addPhotoBtn} onPress={addPhoto}>
                <Camera color={COLORS.primary} size={28} />
                <Plus color={COLORS.primary} size={16} style={{ marginTop: 4 }} />
              </TouchableOpacity>
            )}
          </ScrollView>

          {/* ── Seção: Classificação ──────────────────────────── */}
          <Text style={styles.sectionTitle}>Classificação</Text>

          <Selector
            label="Categoria *"
            value={categoria}
            options={CATEGORIAS}
            onSelect={handleCategoriaChange}
            error={errors.categoria}
          />
          <Selector
            label="Subcategoria *"
            value={subcategoria}
            options={subcategorias}
            onSelect={handleSubcategoriaChange}
            error={errors.subcategoria}
            disabled={!categoria}
          />
          {categoria === 'Ferramentas' && subcategoria === 'Perfuração' && (
            <Selector
              label="Perfil / Uso (Perfuração) *"
              value={perfilUso}
              options={['Leve', 'Médio', 'Pesado', 'Demolição']}
              onSelect={(val) => { setPerfilUso(val); setErrors((e) => ({ ...e, perfilUso: null })); }}
              error={errors.perfilUso}
            />
          )}
          <Selector
            label="Tipo de Equipamento *"
            value={tipo}
            options={tipos}
            onSelect={(val) => { setTipo(val); setErrors((e) => ({ ...e, tipo: null })); }}
            error={errors.tipo}
            disabled={!subcategoria}
          />

          {/* ── Seção: Descrição ──────────────────────────────── */}
          <Text style={styles.sectionTitle}>Informações do Anúncio</Text>

          <Field
            label="Título do Anúncio *"
            value={titulo}
            onChangeText={(v) => { setTitulo(v); setErrors((e) => ({ ...e, titulo: null })); }}
            placeholder="Ex: Martelete Perfurador Profissional 5kg"
            maxLength={80}
            error={errors.titulo}
          />
          <Field
            label="Marca / Modelo *"
            value={marcaModelo}
            onChangeText={(v) => { setMarcaModelo(v); setErrors((e) => ({ ...e, marcaModelo: null })); }}
            placeholder="Ex: Bosch GBH 2-26"
            error={errors.marcaModelo}
          />
          <Field
            label="Descrição Técnica *"
            value={descricao}
            onChangeText={(v) => { setDescricao(v); setErrors((e) => ({ ...e, descricao: null })); }}
            placeholder="Descreva potência, voltagem, estado de conservação e acessórios incluídos..."
            multiline
            error={errors.descricao}
          />

          {/* ── Seção: Preços ─────────────────────────────────── */}
          <Text style={styles.sectionTitle}>Valores</Text>
          <View style={styles.row}>
            <View style={{ flex: 1, marginRight: 10 }}>
              <Field
                label="Preço por Dia (R$) *"
                value={precoDia}
                onChangeText={(v) => { setPrecoDia(v); setErrors((e) => ({ ...e, precoDia: null })); }}
                placeholder="0,00"
                keyboardType="decimal-pad"
                error={errors.precoDia}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Field
                label="Preço por Semana (R$) *"
                value={precoSemana}
                onChangeText={(v) => { setPrecoSemana(v); setErrors((e) => ({ ...e, precoSemana: null })); }}
                placeholder="0,00"
                keyboardType="decimal-pad"
                error={errors.precoSemana}
              />
            </View>
          </View>
          <View style={styles.hintBox}>
            <Info color={COLORS.primary} size={14} />
            <Text style={styles.hintText}>Preço semanal sugerido = 6x a diária com desconto. Você pode editar.</Text>
          </View>

          {/* ── Seção: Horários ───────────────────────────────── */}
          <Text style={styles.sectionTitle}>Horários de Operação</Text>
          <View style={styles.row}>
            <View style={{ flex: 1, marginRight: 10 }}>
              <Selector
                label="Horário de Retirada *"
                value={retirada}
                options={HORARIOS}
                onSelect={(v) => { setRetirada(v); setErrors((e) => ({ ...e, retirada: null })); }}
                error={errors.retirada}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Selector
                label="Horário de Devolução *"
                value={devolucao}
                options={HORARIOS}
                onSelect={(v) => { setDevolucao(v); setErrors((e) => ({ ...e, devolucao: null })); }}
                error={errors.devolucao}
              />
            </View>
          </View>

          {/* ── Toggle Parceiro ───────────────────────────────── */}
          <View style={styles.partnerCard}>
            <View style={styles.partnerInfo}>
              <Text style={styles.partnerTitle}>Sou um Parceiro LocaBuild</Text>
              <Text style={styles.partnerDesc}>
                Ativa prioridade de logística e transporte para este equipamento.
              </Text>
            </View>
            <Switch
              value={isParceiro}
              onValueChange={setIsParceiro}
              trackColor={{ false: 'rgba(255,255,255,0.1)', true: COLORS.primary }}
              thumbColor={isParceiro ? '#FFFFFF' : COLORS.textSecondary}
            />
          </View>

          {/* ── Botão Publicar ────────────────────────────────── */}
          <TouchableOpacity
            style={[styles.publishBtn, loading && { opacity: 0.7 }]}
            onPress={handlePublish}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.publishBtnText}>Publicar Equipamento</Text>
            )}
          </TouchableOpacity>

          {/* ── Link Suporte ──────────────────────────────────── */}
          <TouchableOpacity style={styles.supportRow}>
            <HelpCircle color={COLORS.textSecondary} size={16} />
            <Text style={styles.supportText}>Fale conosco</Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 16,
    backgroundColor: COLORS.card,
    borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  headerTitle: { color: '#FFFFFF', fontSize: 17, fontWeight: 'bold' },
  headerLogo: { width: 140, height: 40 },
  scroll: { padding: 20, paddingBottom: 60 },
  sectionTitle: {
    color: '#FFFFFF', fontSize: 16, fontWeight: 'bold',
    marginTop: 20, marginBottom: 12,
  },
  sectionHint: { color: COLORS.textSecondary, fontSize: 13, marginBottom: 10, marginTop: -8 },
  row: { flexDirection: 'row' },
  errorText: { color: '#FF4444', fontSize: 12, marginBottom: 8 },
  progressWrapper: { height: 4, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 2, marginBottom: 20 },
  progressLine: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 2 },


  // ── Fotos
  photoRow: { flexDirection: 'row', marginBottom: 4 },
  photoThumb: {
    width: 86, height: 86, borderRadius: 10,
    backgroundColor: COLORS.card, marginRight: 10,
    justifyContent: 'center', alignItems: 'center', overflow: 'hidden',
  },
  thumbImage: { width: '100%', height: '100%' },
  photoContainer: {
    marginRight: 12,
    alignItems: 'center',
  },
  photoMeta: {
    marginTop: 6,
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 6,
    padding: 4,
    width: 86,
  },
  photoMetaText: {
    color: '#FFF',
    fontSize: 8,
    fontWeight: 'bold',
  },
  capaBadge: {
    position: 'absolute', top: 0, left: 0, right: 0,
    backgroundColor: COLORS.primary, paddingVertical: 2, zIndex: 2,
    alignItems: 'center',
  },
  capaText: { color: '#FFFFFF', fontSize: 9, fontWeight: 'bold' },
  removePhoto: {
    position: 'absolute', top: 4, right: 4,
    backgroundColor: 'rgba(0,0,0,0.6)', borderRadius: 10, padding: 2, zIndex: 3,
  },
  addPhotoBtn: {
    width: 86, height: 86, borderRadius: 10,
    borderStyle: 'dashed', borderWidth: 1.5, borderColor: COLORS.primary,
    justifyContent: 'center', alignItems: 'center',
    backgroundColor: 'rgba(255,107,0,0.06)',
  },

  // ── Hint box
  hintBox: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(255,107,0,0.08)', borderRadius: 8,
    padding: 10, marginTop: -4, marginBottom: 14,
  },
  hintText: { color: COLORS.textSecondary, fontSize: 12, marginLeft: 8, flex: 1 },

  // ── Parceiro Toggle
  partnerCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: COLORS.card, borderRadius: SIZES.radius,
    padding: 18, marginTop: 10, marginBottom: 24,
  },
  partnerInfo: { flex: 1 },
  partnerTitle: { color: '#FFFFFF', fontSize: 15, fontWeight: 'bold' },
  partnerDesc: { color: COLORS.textSecondary, fontSize: 12, marginTop: 4 },

  // ── Botão
  publishBtn: {
    backgroundColor: COLORS.primary, height: 60, borderRadius: SIZES.radius,
    alignItems: 'center', justifyContent: 'center',
    elevation: 5,
    shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35, shadowRadius: 12,
  },
  publishBtnText: { color: '#FFFFFF', fontSize: 17, fontWeight: 'bold' },

  // ── Suporte
  supportRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 20 },
  supportText: { color: COLORS.textSecondary, fontSize: 14, marginLeft: 6, textDecorationLine: 'underline' },
});
