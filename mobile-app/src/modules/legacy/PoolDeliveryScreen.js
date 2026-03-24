/**
 * PoolDeliveryScreen.js — Locatário
 *
 * Wizard de 3 etapas:
 *   Step 1 — Escolha de modalidade (Direta vs Compartilhada vs Agendada)
 *   Step 2 — Resumo do pedido com info de pool e janela de coleta
 *   Step 3 — Aguardando montagem do pool / confirmação do parceiro
 *
 * APIs:
 *   POST /orders           → cria pedido
 *   POST /orders/:id/evaluate-pool → avalia elegibilidade
 *   GET  /orders/:id       → polling de status
 */
import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet, Text, View, ScrollView, TouchableOpacity,
  SafeAreaView, Animated, Alert
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import {
  ArrowLeft, ArrowRight, Truck, Package, Clock, DollarSign,
  CheckCircle, Zap, Users, CalendarClock, MapPin, Info,
  AlertCircle, RefreshCw, ChevronRight
} from 'lucide-react-native';

// ─── Dados do pedido recebidos via params ──────────────────────────────────────
const MOCK_EQUIPAMENTO = {
  nome: 'Compactador de Solo',
  peso: 85,
  categoria: 'Compactação',
  origem: 'Lauro de Freitas, BA',
  destino: 'Camaçari, BA',
  pedidoId: 'ORD-2026-0001',
};

const MODALIDADES = [
  {
    key: 'direct',
    Icon: Zap,
    cor: '#FF4444',
    titulo: 'Entrega Direta',
    subtitulo: 'Veículo exclusivo para seu equipamento',
    prazo: '≈ 45 min',
    valor: 78.00,
    desconto: null,
    tag: 'Mais rápida',
    tagCor: '#FF4444',
    desc: 'Sem agrupamento. Parceiro vai direto ao destino.',
  },
  {
    key: 'shared_allowed',
    Icon: Users,
    cor: '#4CAF50',
    titulo: 'Entrega Compartilhada',
    subtitulo: 'Rota com outras entregas compatíveis',
    prazo: 'até 1h40',
    valor: 52.00,
    desconto: 33,
    tag: 'Recomendada',
    tagCor: '#4CAF50',
    desc: 'Seu equipamento poderá acompanhar coletas e entregas compatíveis.',
  },
  {
    key: 'scheduled_shared',
    Icon: CalendarClock,
    cor: '#2196F3',
    titulo: 'Agendada Compartilhada',
    subtitulo: 'Consolidada por faixa horária e região',
    prazo: 'até 3h',
    valor: 38.00,
    desconto: 51,
    tag: 'Mais econômica',
    tagCor: '#2196F3',
    desc: 'Ideal para pedidos não urgentes. O sistema organiza a melhor janela.',
  },
];

const STATUS_POOL = [
  { key: 'awaiting_pool_evaluation', label: 'Avaliando elegibilidade...' },
  { key: 'awaiting_pool_match', label: 'Agrupando pedidos compatíveis...' },
  { key: 'awaiting_locador_confirmation', label: 'Aguardando confirmação do locador...' },
  { key: 'awaiting_partner_assignment', label: 'Buscando parceiro para a rota...' },
  { key: 'partner_assigned', label: 'Parceiro designado! ✓' },
];

// ─── STEP 1: Escolha de Modalidade ────────────────────────────────────────────
function StepModalidade({ equipamento, selecionada, setSelecionada, onNext }) {
  return (
    <View>
      <View style={sty.equipCard}>
        <Package color={COLORS.primary} size={22} />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={sty.equipNome}>{equipamento.nome}</Text>
          <Text style={sty.equipMeta}>{equipamento.peso} kg  •  {equipamento.categoria}</Text>
        </View>
      </View>

      <View style={sty.routeCard}>
        <View style={sty.routeRow}><View style={[sty.routeDot, { backgroundColor: COLORS.primary }]} /><Text style={sty.routeText}>{equipamento.origem}</Text></View>
        <View style={sty.routeLine} />
        <View style={sty.routeRow}><View style={[sty.routeDot, { backgroundColor: '#4CAF50' }]} /><Text style={sty.routeText}>{equipamento.destino}</Text></View>
      </View>

      <Text style={sty.sectionTitle}>Modalidade de entrega</Text>

      {MODALIDADES.map(m => {
        const ativa = selecionada === m.key;
        return (
          <TouchableOpacity
            key={m.key}
            style={[sty.modalCard, ativa && { borderColor: m.cor, borderWidth: 2 }]}
            onPress={() => setSelecionada(m.key)}
            activeOpacity={0.8}
          >
            <View style={[sty.modalIconBox, { backgroundColor: `${m.cor}15` }]}>
              <m.Icon color={m.cor} size={24} />
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 2 }}>
                <Text style={sty.modalTitulo}>{m.titulo}</Text>
                <View style={[sty.modalTag, { backgroundColor: `${m.tagCor}18` }]}>
                  <Text style={[sty.modalTagText, { color: m.tagCor }]}>{m.tag}</Text>
                </View>
              </View>
              <Text style={sty.modalSub}>{m.subtitulo}</Text>
              <View style={sty.modalMeta}>
                <Clock color={COLORS.textSecondary} size={12} />
                <Text style={sty.modalMetaText}>{m.prazo}</Text>
                <DollarSign color={m.cor} size={12} style={{ marginLeft: 10 }} />
                <Text style={[sty.modalMetaText, { color: m.cor, fontWeight: 'bold' }]}>R$ {m.valor.toFixed(2)}</Text>
                {m.desconto && <Text style={sty.modalDesconto}>  -{m.desconto}%</Text>}
              </View>
            </View>
            <View style={[sty.radio, ativa && { borderColor: m.cor }]}>
              {ativa && <View style={[sty.radioFill, { backgroundColor: m.cor }]} />}
            </View>
          </TouchableOpacity>
        );
      })}

      {selecionada && selecionada !== 'direct' && (
        <View style={sty.infoBox}>
          <Info color={COLORS.primary} size={14} />
          <Text style={sty.infoText}>Seu equipamento poderá ser transportado junto com outras coletas e entregas compatíveis. Isso reduz o custo do frete, mas pode aumentar o tempo total da operação.</Text>
        </View>
      )}

      <TouchableOpacity style={[sty.nextBtn, !selecionada && { opacity: 0.4 }]} onPress={() => selecionada && onNext()} disabled={!selecionada}>
        <Text style={sty.nextBtnText}>Continuar</Text>
        <ArrowRight color="#FFF" size={20} />
      </TouchableOpacity>
    </View>
  );
}

// ─── STEP 2: Resumo do Pedido ─────────────────────────────────────────────────
function StepResumo({ equipamento, modalidade, onNext, onBack }) {
  const m = MODALIDADES.find(x => x.key === modalidade);
  const janela = modalidade === 'direct' ? '14:00 – 14:45' : modalidade === 'shared_allowed' ? '14:00 – 15:20' : '14:00 – 17:00';
  const entrega = modalidade === 'direct' ? '≈ 14:45' : modalidade === 'shared_allowed' ? 'Até 16:30' : 'Até 17:30';

  return (
    <View>
      <Text style={sty.sectionTitle}>Resumo do transporte</Text>

      <View style={sty.resumoCard}>
        <View style={sty.resumoRow}><Package color={COLORS.primary} size={16} /><Text style={sty.resumoLabel}>Equipamento</Text><Text style={sty.resumoValue}>{equipamento.nome}</Text></View>
        <View style={sty.divider} />
        <View style={sty.resumoRow}><MapPin color={COLORS.primary} size={16} /><Text style={sty.resumoLabel}>Origem</Text><Text style={sty.resumoValue}>{equipamento.origem}</Text></View>
        <View style={sty.resumoRow}><MapPin color="#4CAF50" size={16} /><Text style={sty.resumoLabel}>Destino</Text><Text style={sty.resumoValue}>{equipamento.destino}</Text></View>
        <View style={sty.divider} />
        <View style={sty.resumoRow}><m.Icon color={m.cor} size={16} /><Text style={sty.resumoLabel}>Modalidade</Text><Text style={[sty.resumoValue, { color: m.cor }]}>{m.titulo.toUpperCase()}</Text></View>
        <View style={sty.resumoRow}><Clock color={COLORS.textSecondary} size={16} /><Text style={sty.resumoLabel}>Janela de coleta</Text><Text style={sty.resumoValue}>{janela}</Text></View>
        <View style={sty.resumoRow}><Truck color={COLORS.textSecondary} size={16} /><Text style={sty.resumoLabel}>Entrega prevista</Text><Text style={sty.resumoValue}>{entrega}</Text></View>
        <View style={sty.divider} />
        <View style={sty.resumoRow}><DollarSign color="#4CAF50" size={16} /><Text style={sty.resumoLabel}>Valor do transporte</Text><Text style={[sty.resumoValue, { color: '#4CAF50', fontWeight: 'bold', fontSize: 18 }]}>R$ {m.valor.toFixed(2)}</Text></View>
      </View>

      {modalidade !== 'direct' && (
        <View style={[sty.infoBox, { borderColor: `${m.cor}40` }]}>
          <AlertCircle color={m.cor} size={14} />
          <Text style={[sty.infoText, { color: m.cor }]}>
            O equipamento poderá seguir em rota com outros pedidos compatíveis. Isso pode aumentar o tempo de operação mas reduz o custo.
          </Text>
        </View>
      )}

      <TouchableOpacity style={[sty.nextBtn, { backgroundColor: '#4CAF50' }]} onPress={onNext}>
        <CheckCircle color="#FFF" size={20} />
        <Text style={sty.nextBtnText}>Confirmar Transporte</Text>
      </TouchableOpacity>
      <TouchableOpacity style={sty.backBtn} onPress={onBack}>
        <Text style={sty.backBtnText}>← Alterar modalidade</Text>
      </TouchableOpacity>
    </View>
  );
}

// ─── STEP 3: Aguardando Pool ──────────────────────────────────────────────────
function StepAguardando({ modalidade, pedidoId, onRastrear }) {
  const [statusIdx, setStatusIdx] = useState(0);
  const [concluido, setConcluido] = useState(false);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Simula progressão de estados do backend
    const t = setInterval(() => {
      setStatusIdx(i => {
        if (i >= STATUS_POOL.length - 1) { clearInterval(t); setConcluido(true); return i; }
        return i + 1;
      });
    }, 2200);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (!concluido) {
      Animated.loop(Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.15, duration: 800, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      ])).start();
    }
  }, [concluido]);

  const isDirect = modalidade === 'direct';

  return (
    <View style={{ alignItems: 'center' }}>
      <Animated.View style={[sty.poolStatusIcon, { transform: [{ scale: pulseAnim }], backgroundColor: concluido ? 'rgba(76,175,80,0.15)' : 'rgba(255,107,0,0.12)' }]}>
        {concluido ? <CheckCircle color="#4CAF50" size={56} /> : <RefreshCw color={COLORS.primary} size={56} />}
      </Animated.View>

      <Text style={sty.poolStatusTitle}>{concluido ? 'Parceiro encontrado!' : isDirect ? 'Buscando parceiro...' : 'Montando rota compartilhada...'}</Text>

      <Text style={sty.poolPedidoId}>Pedido #{pedidoId}</Text>

      {/* Progresso dos estados */}
      <View style={sty.statusList}>
        {STATUS_POOL.slice(0, isDirect ? 2 : undefined).map((s, i) => {
          const done = i <= statusIdx;
          const current = i === statusIdx && !concluido;
          return (
            <View key={s.key} style={sty.statusListRow}>
              <View style={[sty.statusDot, done && { backgroundColor: COLORS.primary }, concluido && i === STATUS_POOL.length - 1 && { backgroundColor: '#4CAF50' }]} />
              <Text style={[sty.statusListLabel, done && { color: '#FFF' }, current && { color: COLORS.primary, fontWeight: 'bold' }]}>{s.label}</Text>
              {done && <CheckCircle color={i === STATUS_POOL.length - 1 && concluido ? '#4CAF50' : COLORS.primary} size={14} />}
            </View>
          );
        })}
      </View>

      {concluido && (
        <>
          <View style={sty.parceiroBanner}>
            <Truck color="#4CAF50" size={20} />
            <View style={{ marginLeft: 12 }}>
              <Text style={sty.parceiroNome}>Carlos Souza — ★ 4.8</Text>
              <Text style={sty.parceiroVeiculo}>Fiat Strada Branca • ABC-1D23</Text>
            </View>
            <Text style={sty.parceiroEta}>22 min</Text>
          </View>

          <TouchableOpacity style={sty.rastrearBtn} onPress={onRastrear}>
            <MapPin color="#FFF" size={18} />
            <Text style={sty.rastrearBtnText}>Acompanhar entrega em tempo real</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

// ─── TELA PRINCIPAL ────────────────────────────────────────────────────────────
export default function PoolDeliveryScreen({ navigation, route }) {
  const { equipamento = MOCK_EQUIPAMENTO } = route.params || {};
  const [step, setStep] = useState(1);
  const [modalidade, setModalidade] = useState('');

  const TOTAL = 3;

  return (
    <SafeAreaView style={sty.container}>
      <View style={sty.header}>
        <TouchableOpacity onPress={() => step > 1 && step < 3 ? setStep(s => s - 1) : navigation.goBack()}>
          <ArrowLeft color="#FFF" size={26} />
        </TouchableOpacity>
        <View>
          <Text style={sty.headerTitle}>
            {step === 1 ? 'Solicitar Transporte' : step === 2 ? 'Resumo do Pedido' : 'Confirmação'}
          </Text>
          <Text style={sty.headerSub}>Etapa {step} de {TOTAL}</Text>
        </View>
        <View style={{ width: 26 }} />
      </View>

      <View style={sty.progressBar}>
        <View style={[sty.progressFill, { width: `${(step / TOTAL) * 100}%` }]} />
      </View>

      <ScrollView contentContainerStyle={sty.scroll} showsVerticalScrollIndicator={false}>
        {step === 1 && (
          <StepModalidade equipamento={equipamento} selecionada={modalidade} setSelecionada={setModalidade} onNext={() => setStep(2)} />
        )}
        {step === 2 && (
          <StepResumo equipamento={equipamento} modalidade={modalidade} onNext={() => setStep(3)} onBack={() => setStep(1)} />
        )}
        {step === 3 && (
          <StepAguardando
            modalidade={modalidade}
            pedidoId={equipamento.pedidoId}
            onRastrear={() => navigation.replace('Tracking', { orderId: equipamento.pedidoId })}
          />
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
  sectionTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 14 },

  // Equip e rota
  equipCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, marginBottom: 12 },
  equipNome: { color: '#FFF', fontSize: 15, fontWeight: 'bold' },
  equipMeta: { color: COLORS.textSecondary, fontSize: 12, marginTop: 2 },
  routeCard: { backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, marginBottom: 20 },
  routeRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 4 },
  routeDot: { width: 10, height: 10, borderRadius: 5, marginRight: 10, flexShrink: 0 },
  routeLine: { width: 2, height: 16, backgroundColor: 'rgba(255,255,255,0.1)', marginLeft: 4, marginVertical: 2 },
  routeText: { color: COLORS.textSecondary, fontSize: 13 },

  // Modal cards
  modalCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, marginBottom: 12, borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.07)' },
  modalIconBox: { width: 50, height: 50, borderRadius: 14, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  modalTitulo: { color: '#FFF', fontSize: 14, fontWeight: 'bold', marginRight: 6 },
  modalTag: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  modalTagText: { fontSize: 9, fontWeight: 'bold' },
  modalSub: { color: COLORS.textSecondary, fontSize: 12, marginBottom: 6 },
  modalMeta: { flexDirection: 'row', alignItems: 'center' },
  modalMetaText: { color: COLORS.textSecondary, fontSize: 12, marginLeft: 4 },
  modalDesconto: { color: '#4CAF50', fontSize: 11, fontWeight: 'bold' },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  radioFill: { width: 10, height: 10, borderRadius: 5 },

  // Info box
  infoBox: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: 'rgba(255,107,0,0.08)', borderRadius: 8, padding: 12, marginBottom: 16, borderWidth: 1, borderColor: 'rgba(255,107,0,0.2)' },
  infoText: { color: COLORS.textSecondary, fontSize: 12, marginLeft: 8, flex: 1, lineHeight: 17 },

  // Botões
  nextBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.primary, borderRadius: SIZES.radius, paddingVertical: 16, marginBottom: 12, /* gap removed for RN Web compat */ },
  nextBtnText: { color: '#FFF', fontSize: 15, fontWeight: 'bold' },
  backBtn: { alignItems: 'center', padding: 12 },
  backBtnText: { color: COLORS.textSecondary, fontSize: 13 },

  // Resumo
  resumoCard: { backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, marginBottom: 14 },
  resumoRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
  resumoLabel: { color: COLORS.textSecondary, fontSize: 12, width: 120, marginLeft: 8 },
  resumoValue: { color: '#FFF', fontSize: 13, fontWeight: 'bold', flex: 1, textAlign: 'right' },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.06)', marginVertical: 4 },

  // Aguardando
  poolStatusIcon: { width: 110, height: 110, borderRadius: 55, alignItems: 'center', justifyContent: 'center', marginBottom: 16, marginTop: 8 },
  poolStatusTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginBottom: 6 },
  poolPedidoId: { color: COLORS.primary, fontSize: 12, marginBottom: 20 },
  statusList: { backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, width: '100%', marginBottom: 20 },
  statusListRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.15)', marginRight: 12, flexShrink: 0 },
  statusListLabel: { color: COLORS.textSecondary, fontSize: 13, flex: 1 },
  parceiroBanner: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(76,175,80,0.1)', borderRadius: SIZES.radius, padding: 16, width: '100%', marginBottom: 16, borderWidth: 1, borderColor: 'rgba(76,175,80,0.25)' },
  parceiroNome: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },
  parceiroVeiculo: { color: COLORS.textSecondary, fontSize: 12, marginTop: 2 },
  parceiroEta: { color: '#4CAF50', fontSize: 22, fontWeight: 'bold', marginLeft: 'auto' },
  rastrearBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.primary, borderRadius: SIZES.radius, paddingVertical: 16, width: '100%', /* gap removed for RN Web compat */ },
  rastrearBtnText: { color: '#FFF', fontSize: 15, fontWeight: 'bold' },
});
