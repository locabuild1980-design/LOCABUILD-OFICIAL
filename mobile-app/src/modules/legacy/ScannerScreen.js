/**
 * ScannerScreen.js
 *
 * Fluxo da PESSOA AUTORIZADA:
 *   1. Câmera / digitação manual do token
 *   2. POST /qr/validate → validações de segurança
 *   3. QR válido → navegar para AuthorizedPersonScreen (cadastro)
 *   4. QR inválido → mensagem de erro específica por motivo
 */
import React, { useState } from 'react';
import {
  StyleSheet, Text, View, TouchableOpacity, SafeAreaView,
  Alert, ActivityIndicator, TextInput, Animated
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import {
  ArrowLeft, Camera, QrCode, ShieldCheck, ShieldAlert,
  RefreshCw, Package, User, Clock, X
} from 'lucide-react-native';

// ─── Motivos de bloqueio do QR ─────────────────────────────────────────────────
const ERROS_QR = {
  expirado:   { titulo: 'QR Code Expirado',       msg: 'Este código já passou das 24 horas de validade. Solicite um novo QR ao locatário.',        cor: '#FF9800' },
  cancelado:  { titulo: 'Autorização Cancelada',  msg: 'O locatário cancelou esta autorização. Entre em contato com ele para confirmar.',           cor: '#FF4444' },
  usado:      { titulo: 'Código Já Utilizado',    msg: 'Este token já foi usado em uma operação anterior. Cada QR é de uso único.',                 cor: '#FF4444' },
  invalido:   { titulo: 'Código Inválido',        msg: 'Token não reconhecido pelo sistema. Verifique se digitou corretamente ou escaneie novamente.', cor: '#FF4444' },
  pedido_cancelado: { titulo: 'Pedido Cancelado', msg: 'O pedido associado foi cancelado. Nenhuma operação pode ser realizada.',                    cor: '#FF4444' },
};

// ─── Simulação de validação ──────────────────────────────────────────────────
const validarToken = async (token) => {
  await new Promise(r => setTimeout(r, 1000));
  // Simula token válido para tokens que começam com "LB-AUTH-"
  if (token.startsWith('LB-AUTH-') && token.length >= 12) {
    return {
      valido: true,
      authorization_id: 'AUTH-9921',
      pedido_id: '17648',
      tipo_operacao: 'retirada', // ou 'devolucao'
      equipamento: { nome: 'Martelete Bosch GBH 2-26', locador: 'João Silva' },
      locatario: { nome: 'Carlos Mendes', telefone: '(11) 99999-1234' },
      nome_autorizado: token.replace('LB-AUTH-', 'Pessoa '),
      expira_em: '24h',
    };
  }
  // Simulações de erro
  if (token === 'EXPIRADO') return { valido: false, motivo: 'expirado' };
  if (token === 'USADO')    return { valido: false, motivo: 'usado' };
  return { valido: false, motivo: 'invalido' };
};

export default function ScannerScreen({ navigation }) {
  const [token, setToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [resultado, setResultado] = useState(null);  // { valido, ... } | null
  const [erro, setErro] = useState(null);            // chave de ERROS_QR | null

  const handleValidar = async (tkn) => {
    const t = (tkn || token).trim().toUpperCase();
    if (!t) return;
    setLoading(true);
    setErro(null);
    setResultado(null);
    try {
      const res = await validarToken(t);
      if (res.valido) {
        setResultado(res);
      } else {
        setErro(res.motivo || 'invalido');
      }
    } catch {
      setErro('invalido');
    } finally {
      setLoading(false);
    }
  };

  const handleProsseguir = () => {
    navigation.navigate('AuthorizedPerson', {
      authorizationId: resultado.authorization_id,
      pedidoId: resultado.pedido_id,
      tipoOperacao: resultado.tipo_operacao,
      equipamento: resultado.equipamento,
      locatario: resultado.locatario,
    });
  };

  const resetar = () => {
    setToken('');
    setResultado(null);
    setErro(null);
  };

  // ── Vista: QR Válido ──────────────────────────────────────────────────────
  if (resultado) {
    return (
      <SafeAreaView style={sty.container}>
        <View style={sty.header}>
          <TouchableOpacity onPress={resetar}><ArrowLeft color="#FFF" size={26} /></TouchableOpacity>
          <Text style={sty.headerTitle}>Autorização Validada</Text>
          <View style={{ width: 26 }} />
        </View>

        <View style={sty.scroll}>
          {/* Ícone de sucesso */}
          <View style={sty.successIconWrap}>
            <ShieldCheck color="#4CAF50" size={64} />
          </View>
          <Text style={sty.successTitle}>QR Code válido!</Text>
          <Text style={sty.successSub}>
            Você foi autorizado a realizar a <Text style={{ color: COLORS.primary, fontWeight: 'bold' }}>{resultado.tipo_operacao === 'retirada' ? 'RETIRADA' : 'DEVOLUÇÃO'}</Text> do equipamento.
          </Text>

          {/* Detalhes */}
          <View style={sty.detailCard}>
            <View style={sty.detailRow}>
              <Package color={COLORS.primary} size={16} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={sty.detailLabel}>Equipamento</Text>
                <Text style={sty.detailValue}>{resultado.equipamento.nome}</Text>
              </View>
            </View>
            <View style={sty.divider} />
            <View style={sty.detailRow}>
              <User color={COLORS.primary} size={16} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={sty.detailLabel}>Autorizado por (Locatário)</Text>
                <Text style={sty.detailValue}>{resultado.locatario.nome}</Text>
              </View>
            </View>
            <View style={sty.divider} />
            <View style={sty.detailRow}>
              <Clock color={COLORS.primary} size={16} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={sty.detailLabel}>Operação</Text>
                <Text style={sty.detailValue}>{resultado.tipo_operacao === 'retirada' ? '📦 Retirada do equipamento' : '↩️ Devolução do equipamento'}</Text>
              </View>
            </View>
          </View>

          <View style={styles.warningBox}>
            <AlertCircle color="#FF9800" size={16} />
            <Text style={styles.warningText}>O próximo passo é cadastrar seus dados (CPF, RG, foto) para validação de identidade.</Text>
          </View>

          <TouchableOpacity style={styles.proceedBtn} onPress={handleProsseguir}>
            <Text style={styles.proceedBtnText}>Continuar — Cadastrar meus dados</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.resetBtn} onPress={resetar}>
            <Text style={styles.resetBtnText}>Escanear outro código</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // ── Vista: QR Inválido ────────────────────────────────────────────────────
  if (erro) {
    const e = ERROS_QR[erro] || ERROS_QR.invalido;
    return (
      <SafeAreaView style={sty.container}>
        <View style={sty.header}>
          <TouchableOpacity onPress={resetar}><ArrowLeft color="#FFF" size={26} /></TouchableOpacity>
          <Text style={sty.headerTitle}>Validação de QR Code</Text>
          <View style={{ width: 26 }} />
        </View>
        <View style={sty.scroll}>
          <View style={[sty.errorIconWrap, { backgroundColor: `${e.cor}15` }]}>
            <ShieldAlert color={e.cor} size={64} />
          </View>
          <Text style={[sty.errorTitle, { color: e.cor }]}>{e.titulo}</Text>
          <Text style={sty.errorMsg}>{e.msg}</Text>

          <View style={sty.errorActionsBox}>
            <Text style={sty.errorActionsTitle}>O que fazer?</Text>
            <Text style={sty.errorActionsText}>
              1. Entre em contato com o locatário{'\n'}
              2. Peça um novo QR Code{'\n'}
              3. Tente escanear novamente
            </Text>
          </View>

          <TouchableOpacity style={sty.proceedBtn} onPress={resetar}>
            <RefreshCw color="#FFF" size={18} />
            <Text style={[sty.proceedBtnText, { marginLeft: 8 }]}>Tentar novamente</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // ── Vista: Scanner ────────────────────────────────────────────────────────
  return (
    <SafeAreaView style={sty.container}>
      <View style={sty.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><ArrowLeft color="#FFF" size={26} /></TouchableOpacity>
        <Text style={sty.headerTitle}>Escanear QR Code</Text>
        <View style={{ width: 26 }} />
      </View>

      {/* Área de câmera simulada */}
      <View style={sty.cameraArea}>
        <Camera color="rgba(255,255,255,0.2)" size={60} />
        {/* Moldura de scan */}
        <View style={sty.scanFrame}>
          <View style={[sty.corner, sty.cornerTL]} />
          <View style={[sty.corner, sty.cornerTR]} />
          <View style={[sty.corner, sty.cornerBL]} />
          <View style={[sty.corner, sty.cornerBR]} />
          <QrCode color="rgba(255,107,0,0.4)" size={90} />
        </View>
        <Text style={sty.scanHint}>Posicione o QR Code dentro da moldura</Text>
        <Text style={sty.scanHintSub}>Em produção: integrar expo-camera + expo-barcode-scanner</Text>
      </View>

      {/* Entrada manual */}
      <View style={sty.manualPanel}>
        <Text style={sty.manualTitle}>Ou digite o código manualmente</Text>
        <Text style={sty.manualSub}>Formato: LB-AUTH-XXXXX</Text>
        <View style={sty.inputRow}>
          <TextInput
            style={sty.tokenInput}
            placeholder="LB-AUTH-XXXXX"
            placeholderTextColor={COLORS.textSecondary}
            value={token}
            onChangeText={v => setToken(v.toUpperCase())}
            autoCapitalize="characters"
            maxLength={14}
          />
          <TouchableOpacity
            style={[sty.validateBtn, (!token || loading) && { opacity: 0.5 }]}
            onPress={() => handleValidar()}
            disabled={!token || loading}
          >
            {loading
              ? <ActivityIndicator color="#FFF" size="small" />
              : <Text style={sty.validateBtnText}>Validar</Text>
            }
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={sty.simulateBtn} onPress={() => handleValidar('LB-AUTH-DEMO1')}>
          <Text style={sty.simulateBtnText}>🧪 Simular QR válido (demo)</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const sty = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.card, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.06)' },
  headerTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  scroll: { flex: 1, padding: 24, alignItems: 'center', justifyContent: 'center' },

  // Scanner
  cameraArea: { flex: 1, backgroundColor: '#0d0d1a', alignItems: 'center', justifyContent: 'center' },
  scanFrame: { width: 220, height: 220, alignItems: 'center', justifyContent: 'center', position: 'relative', margin: 20 },
  corner: { position: 'absolute', width: 28, height: 28, borderColor: COLORS.primary, borderWidth: 3 },
  cornerTL: { top: 0, left: 0, borderRightWidth: 0, borderBottomWidth: 0, borderTopLeftRadius: 6 },
  cornerTR: { top: 0, right: 0, borderLeftWidth: 0, borderBottomWidth: 0, borderTopRightRadius: 6 },
  cornerBL: { bottom: 0, left: 0, borderRightWidth: 0, borderTopWidth: 0, borderBottomLeftRadius: 6 },
  cornerBR: { bottom: 0, right: 0, borderLeftWidth: 0, borderTopWidth: 0, borderBottomRightRadius: 6 },
  scanHint: { color: '#FFF', fontSize: 14, textAlign: 'center' },
  scanHintSub: { color: 'rgba(255,107,0,0.5)', fontSize: 10, marginTop: 4, textAlign: 'center' },

  // Manual panel
  manualPanel: { backgroundColor: COLORS.card, borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 24, paddingBottom: 36 },
  manualTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  manualSub: { color: COLORS.textSecondary, fontSize: 12, marginBottom: 16 },
  inputRow: { flexDirection: 'row', /* gap removed for RN Web compat */ marginBottom: 14 },
  tokenInput: { flex: 1, backgroundColor: COLORS.background, borderRadius: 12, height: 50, color: '#FFF', paddingHorizontal: 14, fontSize: 15, fontWeight: 'bold', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', letterSpacing: 1 },
  validateBtn: { backgroundColor: COLORS.primary, height: 50, borderRadius: 12, paddingHorizontal: 20, justifyContent: 'center' },
  validateBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 14 },
  simulateBtn: { alignItems: 'center', paddingVertical: 10 },
  simulateBtnText: { color: COLORS.textSecondary, fontSize: 12 },

  // Sucesso
  successIconWrap: { backgroundColor: 'rgba(76,175,80,0.12)', borderRadius: 50, width: 110, height: 110, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  successTitle: { color: '#4CAF50', fontSize: 22, fontWeight: 'bold', marginBottom: 8 },
  successSub: { color: COLORS.textSecondary, fontSize: 14, textAlign: 'center', lineHeight: 20, marginBottom: 20 },
  detailCard: { backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, width: '100%', marginBottom: 16 },
  detailRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6 },
  detailLabel: { color: COLORS.textSecondary, fontSize: 11, textTransform: 'uppercase' },
  detailValue: { color: '#FFF', fontSize: 14, fontWeight: 'bold', marginTop: 2 },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.06)', marginVertical: 6 },
  warningBox: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: 'rgba(76,175,80,0.08)', borderRadius: 8, padding: 12, marginBottom: 20, width: '100%', borderWidth: 1, borderColor: 'rgba(76,175,80,0.2)' },
  warningText: { color: COLORS.textSecondary, fontSize: 12, marginLeft: 8, flex: 1, lineHeight: 17 },

  // Erro
  errorIconWrap: { borderRadius: 50, width: 110, height: 110, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  errorTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  errorMsg: { color: COLORS.textSecondary, fontSize: 14, textAlign: 'center', lineHeight: 20, marginBottom: 20 },
  errorActionsBox: { backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, width: '100%', marginBottom: 24 },
  errorActionsTitle: { color: '#FFF', fontWeight: 'bold', marginBottom: 8 },
  errorActionsText: { color: COLORS.textSecondary, fontSize: 13, lineHeight: 22 },

  // Botões
  proceedBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.primary, borderRadius: SIZES.radius, paddingVertical: 16, width: '100%', marginBottom: 12 },
  proceedBtnText: { color: '#FFF', fontSize: 15, fontWeight: 'bold' },
  resetBtn: { alignItems: 'center', paddingVertical: 12 },
  resetBtnText: { color: COLORS.textSecondary, fontSize: 13 },
});
