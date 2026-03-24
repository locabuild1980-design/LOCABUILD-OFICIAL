/**
 * AuthorizedPersonScreen.js
 *
 * Fluxo da PESSOA AUTORIZADA — após QR válido:
 *   Passo 1: Dados pessoais (Nome, CPF, RG, Telefone)
 *   Passo 2: Documentação fotográfica (rosto + doc + veículo opcional)
 *   Passo 3: Revisão e confirmação → POST /authorization/confirm-person
 *            → Redireciona para CheckIn ou CheckOut conforme tipo_operacao
 */
import React, { useState } from 'react';
import {
  StyleSheet, Text, View, ScrollView, TouchableOpacity,
  SafeAreaView, TextInput, Alert
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import {
  ArrowLeft, ArrowRight, User, FileText, Phone,
  Camera, Car, CheckCircle, ShieldCheck, AlertCircle,
  FileCheck
} from 'lucide-react-native';

const TOTAL_STEPS = 3;

// ─── Validação de CPF (algoritmo oficial) ────────────────────────────────────
function validarCPF(cpf) {
  const n = cpf.replace(/\D/g, '');
  if (n.length !== 11 || /^(\d)\1+$/.test(n)) return false;
  let soma = 0;
  for (let i = 0; i < 9; i++) soma += parseInt(n[i]) * (10 - i);
  let r = (soma * 10) % 11;
  if (r === 10 || r === 11) r = 0;
  if (r !== parseInt(n[9])) return false;
  soma = 0;
  for (let i = 0; i < 10; i++) soma += parseInt(n[i]) * (11 - i);
  r = (soma * 10) % 11;
  if (r === 10 || r === 11) r = 0;
  return r === parseInt(n[10]);
}

// ─── Máscara CPF ─────────────────────────────────────────────────────────────
function maskCPF(v) {
  return v.replace(/\D/g, '')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2')
    .substring(0, 14);
}

// ─── Máscara Telefone ─────────────────────────────────────────────────────────
function maskPhone(v) {
  return v.replace(/\D/g, '')
    .replace(/(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d{1,4})$/, '$1-$2')
    .substring(0, 15);
}

// ─── Campo de Formulário ──────────────────────────────────────────────────────
function Campo({ label, Icon, placeholder, value, onChangeText, keyboard, mask, erro, obrigatorio }) {
  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={sty.label}>{label}{obrigatorio ? ' *' : ''}</Text>
      <View style={[sty.inputBox, erro && sty.inputBoxError]}>
        {Icon && <Icon color={erro ? '#FF4444' : COLORS.textSecondary} size={18} />}
        <TextInput
          style={sty.input}
          placeholder={placeholder}
          placeholderTextColor={COLORS.textSecondary}
          value={value}
          onChangeText={mask ? v => onChangeText(mask(v)) : onChangeText}
          keyboardType={keyboard || 'default'}
        />
        {value && !erro && <CheckCircle color="#4CAF50" size={16} />}
      </View>
      {erro && <Text style={sty.inputErroText}>{erro}</Text>}
    </View>
  );
}

// ─── Botão de Foto Simulado ───────────────────────────────────────────────────
function FotoBtn({ label, tirado, onPress, obrigatorio }) {
  return (
    <TouchableOpacity style={[sty.fotoBtn, tirado && sty.fotoBtnOk]} onPress={onPress} activeOpacity={0.8}>
      {tirado
        ? <CheckCircle color="#4CAF50" size={28} />
        : <Camera color={COLORS.primary} size={28} />
      }
      <Text style={[sty.fotoBtnLabel, tirado && { color: '#4CAF50' }]}>
        {tirado ? '✓ ' : ''}{label}{obrigatorio && !tirado ? ' *' : ''}
      </Text>
    </TouchableOpacity>
  );
}

// ─── TELA PRINCIPAL ───────────────────────────────────────────────────────────
export default function AuthorizedPersonScreen({ navigation, route }) {
  const {
    authorizationId = 'AUTH-9921',
    pedidoId = '17648',
    tipoOperacao = 'retirada',
    equipamento = { nome: 'Martelete Bosch GBH 2-26' },
    locatario = { nome: 'Carlos Mendes' },
  } = route.params || {};

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Step 1 — Dados pessoais
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [rg, setRg] = useState('');
  const [telefone, setTelefone] = useState('');
  const [erros, setErros] = useState({});

  // Step 2 — Fotos
  const [fotoRosto, setFotoRosto] = useState(false);
  const [fotoDoc, setFotoDoc] = useState(false);
  const [tipoVeiculo, setTipoVeiculo] = useState('');
  const [placa, setPlaca] = useState('');

  // ── Validação step 1 ─────────────────────────────────────────────────────
  const validarStep1 = () => {
    const e = {};
    if (nome.length < 5) e.nome = 'Nome completo obrigatório (mín. 5 caracteres)';
    if (!validarCPF(cpf)) e.cpf = 'CPF inválido';
    if (rg.replace(/\D/g, '').length < 7) e.rg = 'RG inválido';
    if (telefone.replace(/\D/g, '').length < 10) e.telefone = 'Telefone inválido';
    setErros(e);
    return Object.keys(e).length === 0;
  };

  // ── Validação step 2 ─────────────────────────────────────────────────────
  const validarStep2 = () => fotoRosto && fotoDoc;

  // ── Submissão final ───────────────────────────────────────────────────────
  const handleConfirmar = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));

    /* POST /authorization/confirm-person {
        authorization_id, pedido_id,
        nome, cpf, rg, telefone,
        foto_rosto: "url_s3",
        foto_documento: "url_s3",
        tipo_veiculo, placa
       } → { liberado: true } */

    setLoading(false);

    Alert.alert(
      'Identidade confirmada! ✅',
      `Seus dados foram registrados. Você está autorizado a realizar a ${tipoOperacao === 'retirada' ? 'RETIRADA' : 'DEVOLUÇÃO'} do equipamento.`,
      [{
        text: `Ir para Check-${tipoOperacao === 'retirada' ? 'In' : 'Out'}`,
        onPress: () => {
          const params = { pedidoId, equipmentName: equipamento.nome };
          navigation.replace(tipoOperacao === 'retirada' ? 'CheckIn' : 'CheckOut', params);
        }
      }]
    );
  };

  const simularFoto = (setter, nome) => {
    Alert.alert('Câmera', `Capturando: ${nome}`, [
      { text: 'Simular captura ✓', onPress: () => setter(true) },
      { text: 'Cancelar', style: 'cancel' }
    ]);
  };

  return (
    <SafeAreaView style={sty.container}>
      {/* Header */}
      <View style={sty.header}>
        <TouchableOpacity onPress={() => step > 1 ? setStep(s => s - 1) : navigation.goBack()}>
          <ArrowLeft color="#FFF" size={26} />
        </TouchableOpacity>
        <View>
          <Text style={sty.headerTitle}>Cadastro — Pessoa Autorizada</Text>
          <Text style={sty.headerSub}>Etapa {step} de {TOTAL_STEPS}</Text>
        </View>
        <View style={{ width: 26 }} />
      </View>

      {/* Progresso */}
      <View style={sty.progressBar}>
        <View style={[sty.progressFill, { width: `${(step / TOTAL_STEPS) * 100}%` }]} />
      </View>

      {/* Aviso de operação */}
      <View style={[sty.operacaoBanner, { backgroundColor: tipoOperacao === 'retirada' ? 'rgba(255,107,0,0.1)' : 'rgba(76,175,80,0.1)' }]}>
        <FileCheck color={tipoOperacao === 'retirada' ? COLORS.primary : '#4CAF50'} size={14} />
        <Text style={sty.operacaoText}>
          Operação: <Text style={{ fontWeight: 'bold', color: tipoOperacao === 'retirada' ? COLORS.primary : '#4CAF50' }}>
            {tipoOperacao === 'retirada' ? 'RETIRADA' : 'DEVOLUÇÃO'}
          </Text>
          {' '}de {equipamento.nome}  •  Pedido #{pedidoId}
        </Text>
      </View>

      <ScrollView contentContainerStyle={sty.scroll} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">

        {/* ── STEP 1: Dados Pessoais ── */}
        {step === 1 && (
          <View>
            <Text style={sty.stepTitle}>Seus dados pessoais</Text>
            <Text style={sty.stepDesc}>Esses dados são registrados no sistema como prova de identidade da operação.</Text>

            <Campo label="Nome completo" Icon={User} placeholder="Seu nome completo" value={nome} onChangeText={setNome} obrigatorio erro={erros.nome} />
            <Campo label="CPF" Icon={FileText} placeholder="000.000.000-00" value={cpf} onChangeText={v => setCpf(maskCPF(v))} keyboard="numeric" mask={maskCPF} obrigatorio erro={erros.cpf} />
            <Campo label="RG" Icon={FileText} placeholder="00.000.000-0" value={rg} onChangeText={setRg} keyboard="numeric" obrigatorio erro={erros.rg} />
            <Campo label="Telefone" Icon={Phone} placeholder="(00) 00000-0000" value={telefone} onChangeText={v => setTelefone(maskPhone(v))} keyboard="phone-pad" mask={maskPhone} obrigatorio erro={erros.telefone} />

            <View style={sty.tipBox}>
              <AlertCircle color={COLORS.primary} size={14} />
              <Text style={sty.tipText}>CPF é validado algoritmicamente. RG e foto serão cruzados para verificação de identidade em tempo real no futuro.</Text>
            </View>

            <TouchableOpacity
              style={sty.nextBtn}
              onPress={() => { if (validarStep1()) setStep(2); }}
            >
              <Text style={sty.nextBtnText}>Próximo — Documentação</Text>
              <ArrowRight color="#FFF" size={20} />
            </TouchableOpacity>
          </View>
        )}

        {/* ── STEP 2: Fotos ── */}
        {step === 2 && (
          <View>
            <Text style={sty.stepTitle}>Documentação fotográfica</Text>
            <Text style={sty.stepDesc}>As fotos garantem sua identidade. São armazenadas com segurança e só acessadas em caso de disputa.</Text>

            <Text style={sty.subLabel}>Fotos obrigatórias</Text>
            <View style={sty.fotoGrid}>
              <FotoBtn label="Foto do rosto" tirado={fotoRosto} onPress={() => simularFoto(setFotoRosto, 'Foto do rosto')} obrigatorio />
              <FotoBtn label="Foto do documento" tirado={fotoDoc} onPress={() => simularFoto(setFotoDoc, 'Frente do documento')} obrigatorio />
            </View>

            <Text style={[sty.subLabel, { marginTop: 16 }]}>Veículo (opcional)</Text>
            <Campo label="Tipo de veículo" Icon={Car} placeholder="Ex: Moto, Fiorino, Caminhonete" value={tipoVeiculo} onChangeText={setTipoVeiculo} />
            <Campo label="Placa" placeholder="ABC-1D23" value={placa} onChangeText={v => setPlaca(v.toUpperCase())} />

            {!validarStep2() && (
              <View style={sty.tipBox}>
                <AlertCircle color="#FF9800" size={14} />
                <Text style={[sty.tipText, { color: '#FF9800' }]}>As 2 fotos obrigatórias ainda não foram capturadas.</Text>
              </View>
            )}

            <TouchableOpacity
              style={[sty.nextBtn, !validarStep2() && { opacity: 0.4 }]}
              onPress={() => validarStep2() && setStep(3)}
              disabled={!validarStep2()}
            >
              <Text style={sty.nextBtnText}>Próximo — Revisão</Text>
              <ArrowRight color="#FFF" size={20} />
            </TouchableOpacity>
          </View>
        )}

        {/* ── STEP 3: Revisão + Confirmação ── */}
        {step === 3 && (
          <View>
            <Text style={sty.stepTitle}>Revisão final</Text>
            <Text style={sty.stepDesc}>Confira seus dados antes de confirmar. Após a confirmação, a operação será registrada.</Text>

            <View style={sty.reviewCard}>
              <Text style={sty.reviewSectionLabel}>👤 Dados pessoais</Text>
              <Text style={sty.reviewField}>Nome: <Text style={sty.reviewValue}>{nome}</Text></Text>
              <Text style={sty.reviewField}>CPF: <Text style={sty.reviewValue}>{cpf}</Text></Text>
              <Text style={sty.reviewField}>RG: <Text style={sty.reviewValue}>{rg}</Text></Text>
              <Text style={sty.reviewField}>Telefone: <Text style={sty.reviewValue}>{telefone}</Text></Text>
            </View>

            <View style={sty.reviewCard}>
              <Text style={sty.reviewSectionLabel}>📸 Documentação</Text>
              <Text style={sty.reviewField}>Foto rosto: <Text style={{ color: '#4CAF50' }}>{fotoRosto ? '✓ Capturada' : '✗ Pendente'}</Text></Text>
              <Text style={sty.reviewField}>Foto documento: <Text style={{ color: '#4CAF50' }}>{fotoDoc ? '✓ Capturada' : '✗ Pendente'}</Text></Text>
              {tipoVeiculo && <Text style={sty.reviewField}>Veículo: <Text style={sty.reviewValue}>{tipoVeiculo}{placa ? ` – ${placa}` : ''}</Text></Text>}
            </View>

            <View style={sty.reviewCard}>
              <Text style={sty.reviewSectionLabel}>🔐 Operação autorizada</Text>
              <Text style={sty.reviewField}>Tipo: <Text style={sty.reviewValue}>{tipoOperacao === 'retirada' ? 'Retirada' : 'Devolução'}</Text></Text>
              <Text style={sty.reviewField}>Equipamento: <Text style={sty.reviewValue}>{equipamento.nome}</Text></Text>
              <Text style={sty.reviewField}>Autorizado por: <Text style={sty.reviewValue}>{locatario.nome}</Text></Text>
              <Text style={sty.reviewField}>Pedido: <Text style={sty.reviewValue}>#{pedidoId}</Text></Text>
            </View>

            <View style={sty.securityBox}>
              <ShieldCheck color="#4CAF50" size={14} />
              <Text style={sty.securityBoxText}>Ao confirmar, seus dados são registrados com GPS, data/hora e vinculados a esta autorização. Dados fictícios geram responsabilidade civil.</Text>
            </View>

            <TouchableOpacity
              style={[sty.confirmBtn, loading && { opacity: 0.7 }]}
              onPress={handleConfirmar}
              disabled={loading}
            >
              <FileCheck color="#FFF" size={20} />
              <Text style={sty.confirmBtnText}>{loading ? 'Validando identidade...' : `Confirmar e ir para Check-${tipoOperacao === 'retirada' ? 'In' : 'Out'}`}</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const sty = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.card, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.06)' },
  headerTitle: { color: '#FFF', fontSize: 14, fontWeight: 'bold', textAlign: 'center' },
  headerSub: { color: COLORS.textSecondary, fontSize: 11, textAlign: 'center' },
  progressBar: { height: 4, backgroundColor: 'rgba(255,255,255,0.08)' },
  progressFill: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 2 },
  operacaoBanner: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.04)' },
  operacaoText: { color: COLORS.textSecondary, fontSize: 12, marginLeft: 8, flex: 1 },
  scroll: { padding: 20, paddingBottom: 50 },

  stepTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 6 },
  stepDesc: { color: COLORS.textSecondary, fontSize: 13, lineHeight: 19, marginBottom: 20 },
  subLabel: { color: COLORS.textSecondary, fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase', marginBottom: 12 },

  label: { color: COLORS.textSecondary, fontSize: 12, fontWeight: 'bold', marginBottom: 8, textTransform: 'uppercase' },
  inputBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
  inputBoxError: { borderColor: '#FF4444' },
  input: { flex: 1, color: '#FFF', fontSize: 15, marginLeft: 10 },
  inputErroText: { color: '#FF4444', fontSize: 11, marginTop: 4, marginLeft: 4 },

  fotoGrid: { flexDirection: 'row', /* gap removed for RN Web compat */ },
  fotoBtn: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.card, borderRadius: SIZES.radius, paddingVertical: 24, borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.08)', borderStyle: 'dashed' },
  fotoBtnOk: { borderColor: '#4CAF50', borderStyle: 'solid' },
  fotoBtnLabel: { color: COLORS.textSecondary, fontSize: 12, marginTop: 8, textAlign: 'center' },

  tipBox: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: 'rgba(255,107,0,0.08)', borderRadius: 8, padding: 12, marginBottom: 20, borderWidth: 1, borderColor: 'rgba(255,107,0,0.15)' },
  tipText: { color: COLORS.textSecondary, fontSize: 12, marginLeft: 8, flex: 1, lineHeight: 17 },

  nextBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.primary, borderRadius: SIZES.radius, paddingVertical: 16, marginTop: 4 },
  nextBtnText: { color: '#FFF', fontSize: 15, fontWeight: 'bold', marginRight: 8 },

  // Review
  reviewCard: { backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, marginBottom: 12 },
  reviewSectionLabel: { color: '#FFF', fontSize: 14, fontWeight: 'bold', marginBottom: 10 },
  reviewField: { color: COLORS.textSecondary, fontSize: 13, marginBottom: 6, lineHeight: 19 },
  reviewValue: { color: '#FFF', fontWeight: 'bold' },

  securityBox: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: 'rgba(76,175,80,0.08)', borderRadius: 8, padding: 12, marginBottom: 20, borderWidth: 1, borderColor: 'rgba(76,175,80,0.2)' },
  securityBoxText: { color: COLORS.textSecondary, fontSize: 12, marginLeft: 8, flex: 1, lineHeight: 17 },

  confirmBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: SIZES.radius, paddingVertical: 16 },
  confirmBtnText: { color: '#FFF', fontSize: 15, fontWeight: 'bold', marginLeft: 10 },
});
