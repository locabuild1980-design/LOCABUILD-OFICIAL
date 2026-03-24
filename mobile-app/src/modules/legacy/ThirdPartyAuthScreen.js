/**
 * ThirdPartyAuthScreen.js
 *
 * Fluxo do LOCATÁRIO — 3 etapas:
 *   Step 1 → Escolha do modo de retirada (presencial / parceiro / terceiro)
 *   Step 2 → Alerta de segurança + formulário + checkbox de responsabilidade
 *   Step 3 → QR Code gerado com opções de compartilhamento e cancelamento
 */
import React, { useState } from 'react';
import {
  StyleSheet, Text, View, ScrollView, TouchableOpacity,
  SafeAreaView, TextInput, Alert, Share, Linking
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import {
  ArrowLeft, ArrowRight, MapPin, Truck, UserCheck,
  ShieldAlert, QrCode, CheckCircle, Square, Clock,
  User, Phone, X, Share2, MessageCircle, Mail, Link2,
  TriangleAlert, CheckSquare
} from 'lucide-react-native';

const TOTAL_STEPS = 3;

// ─── Gera token simulado ───────────────────────────────────────────────────────
const gerarToken = () => {
  const partes = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `LB-AUTH-${partes}`;
};

// ──────────────────────────────────────────────────────────────────────────────
// STEP 1 — Modo de Retirada
// ─────────────────────────────────────────────────────────────────────────────
function StepModoRetirada({ modo, setModo, equipamento, onNext }) {
  const opcoes = [
    {
      key: 'presencial',
      icon: UserCheck,
      color: '#4CAF50',
      titulo: 'Retirar no local',
      desc: 'Você mesmo vai buscar o equipamento no endereço do locador.',
    },
    {
      key: 'parceiro_logistico',
      icon: Truck,
      color: '#2196F3',
      titulo: 'Solicitar parceiro LocaBuild',
      desc: 'Um parceiro certificado coleta e entrega. Mais seguro e rastreável.',
      badge: 'Recomendado',
    },
    {
      key: 'terceiro_autorizado',
      icon: User,
      color: COLORS.primary,
      titulo: 'Autorizar retirada por terceiro',
      desc: 'Funcionário, motoboy ou transportadora. Geração de QR Code com prazo de 24h.',
    },
  ];

  return (
    <View>
      {/* Card do equipamento */}
      <View style={sty.equipCard}>
        <Text style={sty.equipLabel}>Equipamento selecionado</Text>
        <Text style={sty.equipName}>{equipamento?.nome || 'Martelete Bosch GBH 2-26'}</Text>
        <Text style={sty.equipSub}>
          R$ {equipamento?.preco || '80'}/dia  •  {equipamento?.peso || '3,5'} kg
        </Text>
      </View>

      <Text style={sty.sectionTitle}>Como será a retirada?</Text>

      {opcoes.map(op => (
        <TouchableOpacity
          key={op.key}
          style={[sty.modoCard, modo === op.key && { borderColor: op.color }]}
          onPress={() => setModo(op.key)}
          activeOpacity={0.8}
        >
          <View style={[sty.modoIcon, { backgroundColor: `${op.color}18` }]}>
            <op.icon color={op.color} size={26} />
          </View>
          <View style={{ flex: 1, marginLeft: 14 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={sty.modoTitle}>{op.titulo}</Text>
              {op.badge && (
                <View style={sty.badge}><Text style={sty.badgeText}>{op.badge}</Text></View>
              )}
            </View>
            <Text style={sty.modoDesc}>{op.desc}</Text>
          </View>
          <View style={[sty.radioOuter, modo === op.key && { borderColor: op.color }]}>
            {modo === op.key && <View style={[sty.radioInner, { backgroundColor: op.color }]} />}
          </View>
        </TouchableOpacity>
      ))}

      {modo === 'terceiro_autorizado' && (
        <View style={sty.warningBox}>
          <TriangleAlert color="#FF9800" size={14} />
          <Text style={sty.warningText}>Um QR Code temporário será gerado para a pessoa autorizada escanear no local.</Text>
        </View>
      )}

      <TouchableOpacity
        style={[sty.nextBtn, !modo && { opacity: 0.4 }]}
        onPress={() => modo && onNext()}
        disabled={!modo}
      >
        <Text style={sty.nextBtnText}>
          {modo === 'terceiro_autorizado' ? 'Prosseguir para Autorização' : 'Confirmar Modo de Retirada'}
        </Text>
        <ArrowRight color="#FFF" size={20} />
      </TouchableOpacity>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STEP 2 — Alerta de Segurança + Formulário
// ─────────────────────────────────────────────────────────────────────────────
function StepAlertaSeguranca({ form, setForm, aceito, setAceito, onNext, onBack }) {
  const valido = form.nome.length >= 3 && aceito;

  return (
    <View>
      {/* Alerta */}
      <View style={sty.securityAlert}>
        <ShieldAlert color="#FF4444" size={28} />
        <Text style={sty.securityAlertTitle}>Entrega fora do sistema LocaBuild</Text>
        <Text style={sty.securityAlertText}>
          Ao autorizar um terceiro, você assume total responsabilidade pelo equipamento durante o transporte. A LocaBuild não rastreia nem garante o transporte realizado por pessoa não-parceira.
        </Text>
      </View>

      <View style={sty.securityList}>
        {[
          'Transporte fora do fluxo seguro da plataforma',
          'Responsabilidade é inteiramente do locatário',
          'QR Code tem validade de apenas 24 horas',
          'Uso único — token expira após escaneamento',
        ].map((item, i) => (
          <View key={i} style={sty.securityItem}>
            <View style={sty.securityBullet} />
            <Text style={sty.securityItemText}>{item}</Text>
          </View>
        ))}
      </View>

      {/* Recomendação */}
      <View style={sty.recBox}>
        <Truck color="#2196F3" size={16} />
        <Text style={sty.recText}>Recomendamos o uso de <Text style={{ color: '#2196F3', fontWeight: 'bold' }}>Parceiro LocaBuild</Text> para maior segurança e rastreabilidade.</Text>
      </View>

      {/* Formulário */}
      <Text style={sty.sectionTitle}>Dados do Terceiro</Text>

      <Text style={sty.label}>Nome completo *</Text>
      <View style={sty.inputBox}>
        <User color={COLORS.textSecondary} size={18} />
        <TextInput
          style={sty.input}
          placeholder="Nome da pessoa autorizada"
          placeholderTextColor={COLORS.textSecondary}
          value={form.nome}
          onChangeText={v => setForm(f => ({ ...f, nome: v }))}
        />
      </View>

      <Text style={sty.label}>Telefone (opcional)</Text>
      <View style={sty.inputBox}>
        <Phone color={COLORS.textSecondary} size={18} />
        <TextInput
          style={sty.input}
          placeholder="(00) 00000-0000"
          placeholderTextColor={COLORS.textSecondary}
          value={form.telefone}
          onChangeText={v => setForm(f => ({ ...f, telefone: v }))}
          keyboardType="phone-pad"
        />
      </View>

      <Text style={sty.label}>Horário estimado de retirada (opcional)</Text>
      <View style={sty.inputBox}>
        <Clock color={COLORS.textSecondary} size={18} />
        <TextInput
          style={sty.input}
          placeholder="Ex: 14:00"
          placeholderTextColor={COLORS.textSecondary}
          value={form.horario}
          onChangeText={v => setForm(f => ({ ...f, horario: v }))}
        />
      </View>

      {/* Checkbox responsabilidade */}
      <TouchableOpacity style={sty.checkRow} onPress={() => setAceito(!aceito)}>
        <View style={[sty.checkBox, aceito && sty.checkBoxActive]}>
          {aceito && <CheckCircle color="#FFF" size={16} />}
        </View>
        <Text style={sty.checkText}>
          Declaro que <Text style={{ color: '#FFF', fontWeight: 'bold' }}>assumo total responsabilidade</Text> pelo equipamento durante o transporte realizado pelo terceiro autorizado.
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[sty.nextBtn, !valido && { opacity: 0.4 }]}
        onPress={() => valido && onNext()}
        disabled={!valido}
      >
        <QrCode color="#FFF" size={20} />
        <Text style={sty.nextBtnText}>Gerar QR Code de Autorização</Text>
      </TouchableOpacity>

      <TouchableOpacity style={sty.backLink} onPress={onBack}>
        <Text style={sty.backLinkText}>← Escolher outro método de retirada</Text>
      </TouchableOpacity>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STEP 3 — QR Code Gerado
// ─────────────────────────────────────────────────────────────────────────────
function StepQRCode({ token, form, pedidoId, onCancel, onDone }) {
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&color=FF6B00&bgcolor=1a1a2e&data=${token}`;

  const compartilhar = async (canal) => {
    const msg = `🔐 Autorização LocaBuild\n\nToken: ${token}\n\nÉ você, ${form.nome}! Use este código para retirar o equipamento.\n\nAbra o app LocaBuild → Escanear QR Code → Digite: ${token}\n\nVálido por 24 horas.`;
    if (canal === 'geral') {
      await Share.share({ message: msg, title: 'Autorização LocaBuild' });
    } else if (canal === 'whatsapp') {
      const url = `whatsapp://send?text=${encodeURIComponent(msg)}`;
      Linking.openURL(url).catch(() => Alert.alert('WhatsApp não encontrado'));
    }
  };

  const cancelarAutorizacao = () => {
    Alert.alert('Cancelar Autorização', 'O QR Code ficará inativo e a pessoa autorizada não poderá mais usá-lo.', [
      { text: 'Não cancelar', style: 'cancel' },
      { text: 'Cancelar autorização', style: 'destructive', onPress: onCancel }
    ]);
  };

  return (
    <View style={{ alignItems: 'center' }}>
      {/* Header de sucesso */}
      <View style={sty.qrSuccessHeader}>
        <CheckCircle color="#4CAF50" size={32} />
        <Text style={sty.qrSuccessTitle}>Autorização gerada!</Text>
        <Text style={sty.qrSuccessSub}>Compartilhe o QR Code ou o token com a pessoa autorizada.</Text>
      </View>

      {/* QR Code */}
      <View style={sty.qrFrame}>
        {/* QR Code via serviço externo — em produção gerar no backend */}
        <View style={sty.qrPlaceholder}>
          <QrCode color={COLORS.primary} size={120} />
        </View>
      </View>

      {/* Token */}
      <View style={sty.tokenBox}>
        <Text style={sty.tokenLabel}>Código de acesso</Text>
        <Text style={sty.tokenValue}>{token}</Text>
      </View>

      {/* Info */}
      <View style={sty.qrInfoCard}>
        <View style={sty.qrInfoRow}><User color={COLORS.primary} size={14} /><Text style={sty.qrInfoText}>Autorizado: <Text style={{ color: '#FFF', fontWeight: 'bold' }}>{form.nome}</Text></Text></View>
        {form.telefone ? <View style={sty.qrInfoRow}><Phone color={COLORS.primary} size={14} /><Text style={sty.qrInfoText}>{form.telefone}</Text></View> : null}
        {form.horario ? <View style={sty.qrInfoRow}><Clock color={COLORS.primary} size={14} /><Text style={sty.qrInfoText}>Retirada prevista: {form.horario}</Text></View> : null}
        <View style={sty.qrInfoRow}><ShieldAlert color="#FF9800" size={14} /><Text style={sty.qrInfoText}>Válido por <Text style={{ color: '#FF9800', fontWeight: 'bold' }}>24 horas</Text> • Uso único</Text></View>
        <View style={sty.qrInfoRow}><Link2 color={COLORS.textSecondary} size={14} /><Text style={sty.qrInfoText}>Pedido #{pedidoId}</Text></View>
      </View>

      {/* Compartilhar */}
      <Text style={sty.shareLabel}>Compartilhar via</Text>
      <View style={sty.shareRow}>
        {[
          { key: 'whatsapp', label: 'WhatsApp', color: '#25D366', Icon: MessageCircle },
          { key: 'geral', label: 'Outros', color: COLORS.primary, Icon: Share2 },
        ].map(s => (
          <TouchableOpacity key={s.key} style={[sty.shareBtn, { borderColor: s.color }]} onPress={() => compartilhar(s.key)}>
            <s.Icon color={s.color} size={20} />
            <Text style={[sty.shareBtnText, { color: s.color }]}>{s.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Botão voltar ao pedido */}
      <TouchableOpacity style={sty.doneBtn} onPress={onDone}>
        <Text style={sty.doneBtnText}>Voltar ao pedido</Text>
      </TouchableOpacity>

      {/* Cancelar */}
      <TouchableOpacity style={sty.cancelAuthBtn} onPress={cancelarAutorizacao}>
        <X color="#FF4444" size={16} />
        <Text style={sty.cancelAuthText}>Cancelar esta autorização</Text>
      </TouchableOpacity>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// TELA PRINCIPAL — Controller de Steps
// ─────────────────────────────────────────────────────────────────────────────
export default function ThirdPartyAuthScreen({ navigation, route }) {
  const { pedidoId = '17648', equipamento } = route.params || {};
  const [step, setStep] = useState(1);
  const [modo, setModo] = useState('');
  const [form, setForm] = useState({ nome: '', telefone: '', horario: '' });
  const [aceito, setAceito] = useState(false);
  const [token, setToken] = useState('');

  const handleConfirmarModo = () => {
    if (modo !== 'terceiro_autorizado') {
      // Para os outros modos, apenas volta com o escolhido
      Alert.alert('Modo selecionado', modo === 'presencial' ? 'Você retirará o equipamento pessoalmente.' : 'Parceiro LocaBuild será acionado.', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } else {
      setStep(2);
    }
  };

  const handleGerarQR = async () => {
    // POST /authorization/create → retorna { authorization_id, qr_token }
    const novoToken = gerarToken();
    setToken(novoToken);
    setStep(3);
  };

  const handleCancelar = async () => {
    // POST /authorization/cancel { authorization_id }
    setToken('');
    setStep(1);
    setModo('');
    setForm({ nome: '', telefone: '', horario: '' });
    setAceito(false);
  };

  return (
    <SafeAreaView style={sty.container}>
      {/* Header */}
      <View style={sty.header}>
        <TouchableOpacity onPress={() => step > 1 ? setStep(s => s - 1) : navigation.goBack()}>
          <ArrowLeft color="#FFF" size={26} />
        </TouchableOpacity>
        <View>
          <Text style={sty.headerTitle}>
            {step === 1 ? 'Modo de Retirada' : step === 2 ? 'Alerta de Segurança' : 'QR Code de Autorização'}
          </Text>
          <Text style={sty.headerSub}>Etapa {step} de {TOTAL_STEPS}</Text>
        </View>
        <View style={{ width: 26 }} />
      </View>

      {/* Barra de progresso */}
      <View style={sty.progressBar}>
        <View style={[sty.progressFill, { width: `${(step / TOTAL_STEPS) * 100}%` }]} />
      </View>

      <ScrollView contentContainerStyle={sty.scroll} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        {step === 1 && (
          <StepModoRetirada modo={modo} setModo={setModo} equipamento={equipamento} onNext={handleConfirmarModo} />
        )}
        {step === 2 && (
          <StepAlertaSeguranca form={form} setForm={setForm} aceito={aceito} setAceito={setAceito} onNext={handleGerarQR} onBack={() => setStep(1)} />
        )}
        {step === 3 && (
          <StepQRCode token={token} form={form} pedidoId={pedidoId} onCancel={handleCancelar} onDone={() => navigation.goBack()} />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Estilos ──────────────────────────────────────────────────────────────────
const sty = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.card, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.06)' },
  headerTitle: { color: '#FFF', fontSize: 15, fontWeight: 'bold', textAlign: 'center' },
  headerSub: { color: COLORS.textSecondary, fontSize: 11, textAlign: 'center' },
  progressBar: { height: 4, backgroundColor: 'rgba(255,255,255,0.08)' },
  progressFill: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 2 },
  scroll: { padding: 20, paddingBottom: 50 },
  sectionTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 14, marginTop: 4 },

  // Equipamento
  equipCard: { backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, marginBottom: 24 },
  equipLabel: { color: COLORS.textSecondary, fontSize: 11, textTransform: 'uppercase', marginBottom: 4 },
  equipName: { color: '#FFF', fontSize: 17, fontWeight: 'bold' },
  equipSub: { color: COLORS.primary, fontSize: 13, marginTop: 4 },

  // Modo cards
  modoCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, marginBottom: 12, borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.08)' },
  modoIcon: { width: 52, height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  modoTitle: { color: '#FFF', fontSize: 14, fontWeight: 'bold', marginBottom: 3 },
  modoDesc: { color: COLORS.textSecondary, fontSize: 12, lineHeight: 17 },
  badge: { backgroundColor: '#4CAF5020', borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2, marginLeft: 8 },
  badgeText: { color: '#4CAF50', fontSize: 10, fontWeight: 'bold' },
  radioOuter: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  radioInner: { width: 10, height: 10, borderRadius: 5 },
  warningBox: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: 'rgba(255,152,0,0.1)', borderRadius: 8, padding: 12, marginBottom: 16, borderWidth: 1, borderColor: '#FF980030' },
  warningText: { color: '#FF9800', fontSize: 12, marginLeft: 8, flex: 1, lineHeight: 17 },

  // Segurança
  securityAlert: { backgroundColor: 'rgba(255,68,68,0.08)', borderRadius: SIZES.radius, padding: 20, alignItems: 'center', marginBottom: 16, borderWidth: 1, borderColor: 'rgba(255,68,68,0.2)' },
  securityAlertTitle: { color: '#FF4444', fontSize: 16, fontWeight: 'bold', marginTop: 10, marginBottom: 8, textAlign: 'center' },
  securityAlertText: { color: COLORS.textSecondary, fontSize: 13, lineHeight: 19, textAlign: 'center' },
  securityList: { backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, marginBottom: 14 },
  securityItem: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
  securityBullet: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#FF4444', marginTop: 6, marginRight: 10, flexShrink: 0 },
  securityItemText: { color: COLORS.textSecondary, fontSize: 13, flex: 1, lineHeight: 19 },
  recBox: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: 'rgba(33,150,243,0.08)', borderRadius: 8, padding: 12, marginBottom: 20, borderWidth: 1, borderColor: 'rgba(33,150,243,0.2)' },
  recText: { color: COLORS.textSecondary, fontSize: 12, marginLeft: 8, flex: 1, lineHeight: 17 },

  // Formulário
  label: { color: COLORS.textSecondary, fontSize: 12, fontWeight: 'bold', marginBottom: 8, textTransform: 'uppercase' },
  inputBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 14, marginBottom: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
  input: { flex: 1, color: '#FFF', fontSize: 15, marginLeft: 10 },

  // Checkbox
  checkRow: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: 'rgba(255,255,255,0.04)', borderRadius: 10, padding: 14, marginBottom: 20 },
  checkBox: { width: 24, height: 24, borderRadius: 6, borderWidth: 2, borderColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  checkBoxActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  checkText: { color: COLORS.textSecondary, fontSize: 13, marginLeft: 12, flex: 1, lineHeight: 19 },

  // Botões
  nextBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.primary, borderRadius: SIZES.radius, paddingVertical: 16, marginBottom: 12 },
  nextBtnText: { color: '#FFF', fontSize: 15, fontWeight: 'bold', marginRight: 8 },
  backLink: { alignItems: 'center', paddingVertical: 12 },
  backLinkText: { color: COLORS.textSecondary, fontSize: 13 },

  // QR Code
  qrSuccessHeader: { alignItems: 'center', marginBottom: 20 },
  qrSuccessTitle: { color: '#4CAF50', fontSize: 20, fontWeight: 'bold', marginTop: 10 },
  qrSuccessSub: { color: COLORS.textSecondary, fontSize: 13, textAlign: 'center', marginTop: 6, lineHeight: 18 },
  qrFrame: { backgroundColor: '#FFF', borderRadius: 20, padding: 18, marginBottom: 16, alignItems: 'center', shadowColor: COLORS.primary, shadowOpacity: 0.3, shadowRadius: 20, elevation: 10 },
  qrPlaceholder: { width: 180, height: 180, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,107,0,0.06)', borderRadius: 10 },
  tokenBox: { backgroundColor: COLORS.card, borderRadius: 12, paddingHorizontal: 20, paddingVertical: 12, alignItems: 'center', marginBottom: 16, width: '100%' },
  tokenLabel: { color: COLORS.textSecondary, fontSize: 11, textTransform: 'uppercase', marginBottom: 6 },
  tokenValue: { color: COLORS.primary, fontSize: 24, fontWeight: 'bold', letterSpacing: 2 },
  qrInfoCard: { backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, marginBottom: 20, width: '100%' },
  qrInfoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  qrInfoText: { color: COLORS.textSecondary, fontSize: 13, marginLeft: 8 },
  shareLabel: { color: COLORS.textSecondary, fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase', marginBottom: 12, alignSelf: 'flex-start' },
  shareRow: { flexDirection: 'row', width: '100%', marginBottom: 20, /* gap removed for RN Web compat */ },
  shareBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderRadius: 12, paddingVertical: 14, borderWidth: 1.5, /* gap removed for RN Web compat */ },
  shareBtnText: { fontSize: 13, fontWeight: 'bold' },
  doneBtn: { backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: SIZES.radius, paddingVertical: 14, paddingHorizontal: 30, marginBottom: 14, width: '100%', alignItems: 'center' },
  doneBtnText: { color: '#FFF', fontSize: 15, fontWeight: 'bold' },
  cancelAuthBtn: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  cancelAuthText: { color: '#FF4444', fontSize: 13, marginLeft: 6 },
});
