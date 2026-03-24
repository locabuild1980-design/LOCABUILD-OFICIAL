import React, { useState, useMemo } from 'react';
import {
  StyleSheet, Text, View, TextInput, TouchableOpacity,
  ScrollView, Alert, ActivityIndicator,
  KeyboardAvoidingView, Platform, Switch
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SIZES } from '../constants/theme';
import {
  ArrowLeft, Car, FileText, HelpCircle, Camera,
  CheckCircle, ChevronDown, AlertCircle, Truck
} from 'lucide-react-native';

// ─── Catálogos ─────────────────────────────────────────────────────────────────
const CORES = [
  'Branco', 'Prata', 'Cinza', 'Preto', 'Vermelho',
  'Azul', 'Verde', 'Amarelo', 'Laranja', 'Marrom', 'Outro',
];

const COMBUSTIVEIS = ['Gasolina', 'Diesel', 'Flex', 'Elétrico', 'GNV'];

const ANOS = (() => {
  const atual = new Date().getFullYear();
  const lista = [];
  for (let a = atual + 1; a >= 1980; a--) lista.push(String(a));
  return lista;
})();

// ─── Helpers de Validação ──────────────────────────────────────────────────────
/**
 * Valida placa no padrão antigo (AAA9999) ou Mercosul (AAA9A99).
 */
function validarPlaca(placa) {
  const normalizada = placa.toUpperCase().replace(/[\s-]/g, '');
  const antigoRegex = /^[A-Z]{3}[0-9]{4}$/;
  const mercosulRegex = /^[A-Z]{3}[0-9][A-Z][0-9]{2}$/;
  return antigoRegex.test(normalizada) || mercosulRegex.test(normalizada);
}

function normalizarPlaca(placa) {
  return placa.toUpperCase().replace(/[\s-]/g, '');
}

function validarRenavam(r) {
  return /^[0-9]{11}$/.test(r);
}

// ─── Componente: Seletor Simples ───────────────────────────────────────────────
function Seletor({ label, value, options, onSelect, error, obrigatorio }) {
  const [aberto, setAberto] = useState(false);
  return (
    <View style={sty.fieldWrap}>
      <Text style={sty.label}>{label}{obrigatorio ? ' *' : ''}</Text>
      <TouchableOpacity
        style={[sty.selectBtn, error && sty.fieldError, aberto && sty.selectBtnOpen]}
        onPress={() => setAberto(!aberto)}
        activeOpacity={0.8}
      >
        <Text style={[sty.selectValue, !value && sty.placeholder]}>
          {value || `Selecionar ${label}`}
        </Text>
        <ChevronDown
          color={COLORS.textSecondary}
          size={18}
          style={{ transform: [{ rotate: aberto ? '180deg' : '0deg' }] }}
        />
      </TouchableOpacity>
      {error ? <Text style={sty.errorMsg}>{error}</Text> : null}
      {aberto && (
        <View style={sty.dropdown}>
          <ScrollView style={{ maxHeight: 220 }} nestedScrollEnabled>
            {options.map((op) => (
              <TouchableOpacity
                key={op}
                style={sty.dropOption}
                onPress={() => { onSelect(op); setAberto(false); }}
              >
                <Text style={[sty.dropOptionText, value === op && { color: COLORS.primary, fontWeight: 'bold' }]}>
                  {op}
                </Text>
                {value === op && <CheckCircle color={COLORS.primary} size={15} />}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
}

// ─── Componente: Campo de Texto ────────────────────────────────────────────────
function Campo({ label, value, onChange, placeholder, keyboard, maxLength, multiline, error, obrigatorio, autoCapitalize }) {
  return (
    <View style={sty.fieldWrap}>
      <Text style={sty.label}>{label}{obrigatorio ? ' *' : ''}</Text>
      <TextInput
        style={[sty.textInput, multiline && sty.textArea, error && sty.fieldError]}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={COLORS.textSecondary}
        keyboardType={keyboard || 'default'}
        maxLength={maxLength}
        multiline={!!multiline}
        numberOfLines={multiline ? 4 : 1}
        textAlignVertical={multiline ? 'top' : 'center'}
        autoCapitalize={autoCapitalize || 'sentences'}
      />
      {error ? <Text style={sty.errorMsg}>{error}</Text> : null}
    </View>
  );
}

// ─── Tela Principal ────────────────────────────────────────────────────────────
export default function VehicleRegistrationScreen({ navigation }) {
  const [brandModel, setBrandModel] = useState('');
  const [plate, setPlate]           = useState('');
  const [color, setColor]           = useState('');
  const [year, setYear]             = useState('');
  const [fuel, setFuel]             = useState('');
  const [renavam, setRenavam]       = useState('');
  const [ownerName, setOwnerName]   = useState('');
  const [accessories, setAccessories] = useState('');
  const [docAnexado, setDocAnexado] = useState(false);
  const [loading, setLoading]       = useState(false);
  const [errors, setErrors]         = useState({});

  // ─── Validação ───────────────────────────────────────────────────────────────
  const validate = () => {
    const e = {};
    if (!brandModel || brandModel.trim().length < 3)
      e.brandModel = 'Informe a marca/modelo (mínimo 3 caracteres).';
    if (!plate)
      e.plate = 'Campo placa obrigatório.';
    else if (!validarPlaca(plate))
      e.plate = 'Placa inválida. Verifique o formato (Ex: ABC1234 ou BRA2E19).';
    if (!color)
      e.color = 'Selecione a cor do veículo.';
    if (!year)
      e.year = 'Selecione o ano do veículo.';
    if (!fuel)
      e.fuel = 'Selecione o tipo de combustível.';
    if (!renavam)
      e.renavam = 'Campo RENAVAM obrigatório.';
    else if (!validarRenavam(renavam))
      e.renavam = 'RENAVAM deve conter exatamente 11 dígitos.';
    if (!ownerName || ownerName.trim().length < 5)
      e.ownerName = 'Informe o nome do proprietário (mínimo 5 caracteres).';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const clearError = (field) => setErrors((prev) => ({ ...prev, [field]: null }));

  // ─── Submissão ───────────────────────────────────────────────────────────────
  const handleCadastrar = async () => {
    if (!validate()) {
      Alert.alert('Campos inválidos', 'Corrija os campos destacados antes de continuar.');
      return;
    }
    setLoading(true);
    try {
      // Aqui seria a chamada real à API: vehicleService.create({...})
      await new Promise((r) => setTimeout(r, 1200)); // Simulação de latência
      Alert.alert(
        'Veículo cadastrado com sucesso! 🚛',
        'Seu veículo foi enviado para análise e em breve estará habilitado na operação.',
        [{ text: 'Ver Meus Veículos', onPress: () => navigation.navigate('MyVehicles') }]
      );
    } catch (err) {
      Alert.alert('Erro ao cadastrar', err?.message || 'Não foi possível cadastrar o veículo. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleAnexarDoc = () => {
    setDocAnexado(true);
    Alert.alert('Documento selecionado', 'CRLV simulado como anexado (PDF/JPG/PNG até 10MB).');
  };

  return (
    <SafeAreaView style={sty.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        {/* ── Header ── */}
        <View style={sty.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
            <ArrowLeft color="#FFFFFF" size={26} />
          </TouchableOpacity>
          <Text style={sty.headerTitle}>Cadastro de Veículo</Text>
          <View style={{ width: 26 }} />
        </View>

        <ScrollView contentContainerStyle={sty.scroll} showsVerticalScrollIndicator={false}>

          {/* ── Banner Hero ── */}
          <View style={sty.heroBanner}>
            <Truck color={COLORS.primary} size={44} />
            <View style={{ flex: 1, marginLeft: 16 }}>
              <Text style={sty.heroTitle}>Seja um Parceiro de Transporte</Text>
              <Text style={sty.heroSub}>Cadastre seu veículo e comece a receber solicitações de frete.</Text>
            </View>
          </View>

          {/* ── Card Formulário ── */}
          <View style={sty.card}>
            <Text style={sty.cardTitle}>Dados do Veículo</Text>

            {/* Marca / Modelo */}
            <Campo
              label="Marca / Modelo"
              obrigatorio
              value={brandModel}
              onChange={(v) => { setBrandModel(v); clearError('brandModel'); }}
              placeholder="Ex: Ford Cargo 2018"
              error={errors.brandModel}
            />

            {/* Placa */}
            <Campo
              label="Placa do Veículo"
              obrigatorio
              value={plate}
              onChange={(v) => { setPlate(normalizarPlaca(v)); clearError('plate'); }}
              placeholder="Ex: BRA2E19 ou ABC1234"
              autoCapitalize="characters"
              maxLength={7}
              error={errors.plate}
            />
            {!errors.plate && plate.length > 0 && validarPlaca(plate) && (
              <View style={sty.validBadge}>
                <CheckCircle color="#4CAF50" size={14} />
                <Text style={sty.validText}>Placa válida</Text>
              </View>
            )}

            {/* Cor e Ano — linha */}
            <View style={sty.row}>
              <View style={{ flex: 1, marginRight: 10 }}>
                <Seletor
                  label="Cor" obrigatorio value={color}
                  options={CORES}
                  onSelect={(v) => { setColor(v); clearError('color'); }}
                  error={errors.color}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Seletor
                  label="Ano" obrigatorio value={year}
                  options={ANOS}
                  onSelect={(v) => { setYear(v); clearError('year'); }}
                  error={errors.year}
                />
              </View>
            </View>

            {/* Combustível */}
            <Seletor
              label="Tipo de Combustível" obrigatorio value={fuel}
              options={COMBUSTIVEIS}
              onSelect={(v) => { setFuel(v); clearError('fuel'); }}
              error={errors.fuel}
            />

            {/* RENAVAM */}
            <Campo
              label="Número do RENAVAM"
              obrigatorio
              value={renavam}
              onChange={(v) => { setRenavam(v.replace(/\D/g, '')); clearError('renavam'); }}
              placeholder="11 dígitos numéricos"
              keyboard="numeric"
              maxLength={11}
              error={errors.renavam}
            />
            {!errors.renavam && renavam.length === 11 && (
              <View style={sty.validBadge}>
                <CheckCircle color="#4CAF50" size={14} />
                <Text style={sty.validText}>RENAVAM válido</Text>
              </View>
            )}

            {/* Nome do Proprietário */}
            <Campo
              label="Nome do Proprietário (conforme documento)"
              obrigatorio
              value={ownerName}
              onChange={(v) => { setOwnerName(v); clearError('ownerName'); }}
              placeholder="Nome completo"
              error={errors.ownerName}
            />

            {/* Acessórios — opcional */}
            <Campo
              label="Acessórios para Carga"
              value={accessories}
              onChange={setAccessories}
              placeholder="Ex: Cordas, mantas protetoras, cintas de travamento..."
              multiline
              maxLength={300}
            />
            <Text style={sty.charCount}>{accessories.length}/300</Text>
          </View>

          {/* ── Seção: Documento ── */}
          <View style={sty.card}>
            <Text style={sty.cardTitle}>Documentação do Veículo</Text>
            <Text style={sty.cardDesc}>
              Anexe o CRLV ou outro documento comprobatório. Aceito: PDF, JPG ou PNG (até 10MB).
            </Text>
            <TouchableOpacity
              style={[sty.uploadBtn, docAnexado && sty.uploadBtnDone]}
              onPress={handleAnexarDoc}
            >
              {docAnexado ? (
                <>
                  <CheckCircle color="#4CAF50" size={22} />
                  <Text style={[sty.uploadText, { color: '#4CAF50' }]}>Documento anexado</Text>
                </>
              ) : (
                <>
                  <Camera color={COLORS.primary} size={22} />
                  <Text style={sty.uploadText}>Selecionar Documento</Text>
                </>
              )}
            </TouchableOpacity>

            {/* Dica importante */}
            <View style={sty.infoBox}>
              <AlertCircle color={COLORS.primary} size={16} />
              <Text style={sty.infoText}>
                O documento do veículo é necessário para a ativação. Seu veículo pode ser cadastrado agora, mas a operação só inicia após a análise.
              </Text>
            </View>
          </View>

          {/* ── Botão Principal ── */}
          <TouchableOpacity
            style={[sty.submitBtn, loading && { opacity: 0.7 }]}
            onPress={handleCadastrar}
            disabled={loading}
            activeOpacity={0.85}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Car color="#FFFFFF" size={20} style={{ marginRight: 10 }} />
                <Text style={sty.submitText}>Cadastrar Veículo</Text>
              </>
            )}
          </TouchableOpacity>

          {/* ── Suporte ── */}
          <TouchableOpacity style={sty.supportRow}>
            <HelpCircle color={COLORS.textSecondary} size={15} />
            <Text style={sty.supportText}>Fale conosco</Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ─── Estilos ───────────────────────────────────────────────────────────────────
const sty = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },

  // Header
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 16,
    backgroundColor: COLORS.card,
    borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  headerTitle: { color: '#FFFFFF', fontSize: 17, fontWeight: 'bold' },

  scroll: { padding: 20, paddingBottom: 60 },

  // Hero Banner
  heroBanner: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(255,107,0,0.1)', borderRadius: SIZES.radius,
    padding: 18, marginBottom: 20,
    borderWidth: 1, borderColor: 'rgba(255,107,0,0.2)',
  },
  heroTitle: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  heroSub: { color: COLORS.textSecondary, fontSize: 13, lineHeight: 19 },

  // Card
  card: {
    backgroundColor: COLORS.card, borderRadius: SIZES.radius * 1.2,
    padding: 20, marginBottom: 18,
  },
  cardTitle: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  cardDesc: { color: COLORS.textSecondary, fontSize: 13, marginBottom: 14, lineHeight: 19 },

  row: { flexDirection: 'row' },

  // Campos
  fieldWrap: { marginBottom: 16, zIndex: 1 },
  label: { color: COLORS.textSecondary, fontSize: 12, marginBottom: 6 },
  textInput: {
    backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: SIZES.radius,
    paddingHorizontal: 15, height: 52, color: '#FFFFFF', fontSize: 15,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)',
  },
  textArea: { height: 88, paddingTop: 14, textAlignVertical: 'top' },
  fieldError: { borderColor: '#FF4444' },
  errorMsg: { color: '#FF4444', fontSize: 12, marginTop: 4 },

  // Select
  selectBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: SIZES.radius,
    paddingHorizontal: 15, height: 52,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)',
  },
  selectBtnOpen: { borderColor: COLORS.primary },
  selectValue: { color: '#FFFFFF', fontSize: 15 },
  placeholder: { color: COLORS.textSecondary },
  dropdown: {
    backgroundColor: '#1e1e40', borderRadius: SIZES.radius, marginTop: 4,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)',
    overflow: 'hidden', zIndex: 99,
    elevation: 6,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 8,
  },
  dropOption: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 15, paddingVertical: 13,
    borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  dropOptionText: { color: '#FFFFFF', fontSize: 15 },

  // Validação em tempo real
  validBadge: {
    flexDirection: 'row', alignItems: 'center',
    marginTop: -10, marginBottom: 14,
  },
  validText: { color: '#4CAF50', fontSize: 12, marginLeft: 5 },

  // Counter
  charCount: { color: COLORS.textSecondary, fontSize: 11, textAlign: 'right', marginTop: -10, marginBottom: 4 },

  // Upload
  uploadBtn: {
    flexDirection: 'row', alignItems: 'center',
    borderStyle: 'dashed', borderWidth: 1.5, borderColor: COLORS.primary,
    borderRadius: SIZES.radius, padding: 18,
    backgroundColor: 'rgba(255,107,0,0.06)', marginBottom: 14,
  },
  uploadBtnDone: {
    borderColor: '#4CAF50',
    backgroundColor: 'rgba(76,175,80,0.06)',
  },
  uploadText: { color: '#FFFFFF', fontSize: 14, marginLeft: 12 },

  // Info box
  infoBox: {
    flexDirection: 'row', alignItems: 'flex-start',
    backgroundColor: 'rgba(255,107,0,0.08)',
    borderRadius: 8, padding: 12,
  },
  infoText: { color: COLORS.textSecondary, fontSize: 12, marginLeft: 8, flex: 1, lineHeight: 18 },

  // Botão
  submitBtn: {
    backgroundColor: COLORS.primary, height: 60,
    borderRadius: SIZES.radius, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 16,
    elevation: 5,
    shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35, shadowRadius: 12,
  },
  submitText: { color: '#FFFFFF', fontSize: 17, fontWeight: 'bold' },

  // Suporte
  supportRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  supportText: { color: COLORS.textSecondary, fontSize: 14, marginLeft: 6, textDecorationLine: 'underline' },
});
