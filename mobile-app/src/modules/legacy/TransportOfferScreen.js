import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet, Text, View, ScrollView, TouchableOpacity,
  SafeAreaView, Alert, Animated
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import {
  ArrowLeft, Truck, MapPin, Package, DollarSign, Clock,
  CheckCircle, X, MessageCircle, Navigation, Weight,
  Zap, ChevronRight, AlertCircle, FileCheck, User
} from 'lucide-react-native';

// ─── Oferta simulada (GET /transport-offers/{offer_id}) ───────────────────────
const MOCK_OFFER = {
  offer_id: 'OFR-2631',
  pedido_id: '17648',
  valor_oferta: 95.00,
  distancia_total_km: 8.4,
  tempo_estimado_min: 22,
  expira_em_seg: 20,
  equipamento: {
    nome: 'Martelete Bosch GBH 2-26',
    categoria: 'Ferramentas',
    peso_kg: 3.5,
    potencia: '800W',
    voltagem: '220V',
  },
  periodo: '20/03 a 25/03/2026',
  origem: { label: 'Locador – Av. das Indústrias, 900, São Paulo', lat: -23.55, lng: -46.63 },
  destino: { label: 'Locatário – Rua Beta, 222, Osasco', lat: -23.53, lng: -46.79 },
  instrucoes_coleta: 'Solicite ao porteiro o formulário de saída. Acesso pelo portão lateral.',
  instrucoes_entrega: 'Ligar para o locatário ao chegar. Aguardar confirmação de identidade.',
};

const OPERACAO_STEPS = [
  { key: 'aceito',               label: 'Oferta aceita',              color: COLORS.primary },
  { key: 'em_rota_para_coleta',  label: 'Em rota para coleta',         color: '#2196F3' },
  { key: 'aguardando_checkin',   label: 'Aguardando check-in retirada', color: '#FF9800' },
  { key: 'coleta_realizada',     label: 'Coleta realizada',             color: '#9C27B0' },
  { key: 'em_rota_para_entrega', label: 'Em rota para entrega',         color: '#2196F3' },
  { key: 'aguardando_checkout',  label: 'Aguardando check-out entrega', color: '#FF9800' },
  { key: 'concluido',            label: 'Transporte concluído',         color: '#4CAF50' },
];

function CountdownTimer({ seconds, onExpire }) {
  const [remaining, setRemaining] = useState(seconds);
  useEffect(() => {
    if (remaining <= 0) { onExpire(); return; }
    const t = setTimeout(() => setRemaining(r => r - 1), 1000);
    return () => clearTimeout(t);
  }, [remaining]);
  const pct = (remaining / seconds) * 100;
  return (
    <View style={sty.timerWrap}>
      <View style={sty.timerBg}><View style={[sty.timerFill, { width: `${pct}%`, backgroundColor: remaining <= 5 ? '#FF4444' : COLORS.primary }]} /></View>
      <Text style={[sty.timerText, remaining <= 5 && { color: '#FF4444' }]}>{remaining}s para expirar</Text>
    </View>
  );
}

export default function TransportOfferScreen({ navigation, route }) {
  const { offer = MOCK_OFFER } = route.params || {};
  const [offerStatus, setOfferStatus] = useState('enviada'); // enviada | aceita | recusada | expirada
  const [operacaoStep, setOperacaoStep] = useState('aceito');
  const [loading, setLoading] = useState(false);
  const stepIndex = OPERACAO_STEPS.findIndex(s => s.key === operacaoStep);

  const handleExpire = () => {
    setOfferStatus('expirada');
    Alert.alert('Oferta expirada', 'O tempo para aceitar esta oferta terminou. Uma nova oferta pode surgir em breve.');
  };

  const handleAceitar = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    // POST /transport-offers/{offer_id}/response { acao: "aceitar" }
    setOfferStatus('aceita');
    setLoading(false);
  };

  const handleRecusar = () => {
    Alert.alert('Recusar oferta', 'Tem certeza? A oferta será enviada para outro parceiro.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Recusar', style: 'destructive',
        onPress: async () => {
          // POST /transport-offers/{offer_id}/response { acao: "recusar" }
          setOfferStatus('recusada');
          navigation.goBack();
        }
      }
    ]);
  };

  const avancarStep = async (nextKey, apiCall) => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 700));
    // Aqui: chamar apiCall (ex: POST /transportes/{pedido_id}/iniciar-rota)
    setOperacaoStep(nextKey);
    setLoading(false);
  };

  // ── Vista: Oferta Recebida ─────────────────────────────────────────────────
  if (offerStatus === 'enviada' || offerStatus === 'expirada') {
    return (
      <SafeAreaView style={sty.container}>
        <View style={sty.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}><ArrowLeft color="#FFF" size={26} /></TouchableOpacity>
          <Text style={sty.headerTitle}>Nova Coleta Disponível</Text>
          <View style={{ width: 26 }} />
        </View>

        <ScrollView contentContainerStyle={sty.scroll}>
          {offerStatus === 'enviada' && (
            <CountdownTimer seconds={offer.expira_em_seg} onExpire={handleExpire} />
          )}

          {/* Valor e rota */}
          <View style={sty.offerHero}>
            <View style={{ flex: 1 }}>
              <Text style={sty.offerValorLabel}>Valor do transporte</Text>
              <Text style={sty.offerValor}>R$ {offer.valor_oferta.toFixed(2)}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={sty.offerDistLabel}>{offer.distancia_total_km} km</Text>
              <Text style={sty.offerEta}>≈ {offer.tempo_estimado_min} min</Text>
            </View>
          </View>

          {/* Equipamento */}
          <Text style={sty.sectionTitle}>Equipamento</Text>
          <View style={sty.equipCard}>
            <Package color={COLORS.primary} size={24} />
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Text style={sty.equipName}>{offer.equipamento.nome}</Text>
              <Text style={sty.equipCat}>{offer.equipamento.categoria}</Text>
            </View>
          </View>
          <View style={sty.specRow}>
            <View style={sty.specItem}><Weight color={COLORS.textSecondary} size={14} /><Text style={sty.specText}>{offer.equipamento.peso_kg} kg</Text></View>
            <View style={sty.specItem}><Zap color={COLORS.textSecondary} size={14} /><Text style={sty.specText}>{offer.equipamento.potencia}</Text></View>
            <View style={sty.specItem}><AlertCircle color={COLORS.textSecondary} size={14} /><Text style={sty.specText}>{offer.equipamento.voltagem}</Text></View>
          </View>

          {/* Rota */}
          <Text style={sty.sectionTitle}>Rota</Text>
          <View style={sty.routeCard}>
            <View style={sty.routePoint}>
              <View style={[sty.routeDot, { backgroundColor: COLORS.primary }]} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={sty.routeLabel}>Coleta (Locador)</Text>
                <Text style={sty.routeAddr}>{offer.origem.label}</Text>
              </View>
            </View>
            <View style={sty.routeLine} />
            <View style={sty.routePoint}>
              <View style={[sty.routeDot, { backgroundColor: '#4CAF50' }]} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={sty.routeLabel}>Entrega (Locatário)</Text>
                <Text style={sty.routeAddr}>{offer.destino.label}</Text>
              </View>
            </View>
          </View>

          {/* Instruções */}
          <Text style={sty.sectionTitle}>Instruções</Text>
          <View style={sty.instrCard}>
            <Text style={sty.instrLabel}>📦 Coleta:</Text>
            <Text style={sty.instrText}>{offer.instrucoes_coleta}</Text>
            <Text style={[sty.instrLabel, { marginTop: 10 }]}>🏠 Entrega:</Text>
            <Text style={sty.instrText}>{offer.instrucoes_entrega}</Text>
          </View>

          <Text style={sty.periodo}>📅 Período da locação: {offer.periodo}  •  Pedido #{offer.pedido_id}</Text>
        </ScrollView>

        {/* Footer CTA */}
        <View style={sty.footer}>
          <TouchableOpacity style={sty.recusarBtn} onPress={handleRecusar}>
            <X color="#FF4444" size={20} />
            <Text style={sty.recusarText}>Recusar</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[sty.aceitarBtn, loading && { opacity: 0.7 }]}
            onPress={handleAceitar}
            disabled={loading}
          >
            <CheckCircle color="#FFF" size={20} />
            <Text style={sty.aceitarText}>{loading ? 'Processando...' : 'Aceitar Coleta'}</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // ── Vista: Operação em Andamento ───────────────────────────────────────────
  const currentStep = OPERACAO_STEPS[stepIndex];
  const nextStep = OPERACAO_STEPS[stepIndex + 1];

  return (
    <SafeAreaView style={sty.container}>
      <View style={sty.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><ArrowLeft color="#FFF" size={26} /></TouchableOpacity>
        <Text style={sty.headerTitle}>Operação em Andamento</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Support')}>
          <MessageCircle color={COLORS.primary} size={22} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={sty.scroll}>
        {/* Timeline de status */}
        <View style={sty.timelineCard}>
          {OPERACAO_STEPS.map((s, i) => {
            const done = i < stepIndex;
            const current = i === stepIndex;
            return (
              <View key={s.key} style={sty.timelineRow}>
                <View style={sty.timelineLeft}>
                  <View style={[sty.timelineDot, done && { backgroundColor: '#4CAF50' }, current && { backgroundColor: s.color, borderWidth: 3, borderColor: `${s.color}44` }]}>
                    {done ? <CheckCircle color="#FFF" size={12} /> : <Text style={sty.timelineDotNum}>{i + 1}</Text>}
                  </View>
                  {i < OPERACAO_STEPS.length - 1 && <View style={[sty.timelineConnector, done && { backgroundColor: '#4CAF50' }]} />}
                </View>
                <Text style={[sty.timelineLabel, current && { color: '#FFF', fontWeight: 'bold' }, done && { color: '#4CAF50' }]}>{s.label}</Text>
              </View>
            );
          })}
        </View>

        {/* Status atual */}
        <View style={[sty.currentStatus, { borderColor: currentStep.color }]}>
          <View style={[sty.currentDot, { backgroundColor: currentStep.color }]} />
          <Text style={[sty.currentStatusText, { color: currentStep.color }]}>{currentStep.label}</Text>
        </View>

        {/* Info do pedido */}
        <View style={sty.infoCard}>
          <Text style={sty.infoLabel}>Pedido #{offer.pedido_id}</Text>
          <Text style={sty.infoEquip}>{offer.equipamento.nome}</Text>
          <View style={sty.routePoint}>
            <MapPin color={COLORS.primary} size={14} />
            <Text style={sty.infoAddr}>{operacaoStep.includes('coleta') || stepIndex <= 2 ? offer.origem.label : offer.destino.label}</Text>
          </View>
        </View>

        {/* Ações dinâmicas por etapa */}
        {operacaoStep === 'aceito' && (
          <TouchableOpacity style={sty.mainBtn} onPress={() => avancarStep('em_rota_para_coleta')}>
            <Navigation color="#FFF" size={20} />
            <Text style={sty.mainBtnText}>Iniciar Rota para Coleta</Text>
          </TouchableOpacity>
        )}
        {operacaoStep === 'em_rota_para_coleta' && (
          <TouchableOpacity style={sty.mainBtn} onPress={() => avancarStep('aguardando_checkin')}>
            <MapPin color="#FFF" size={20} />
            <Text style={sty.mainBtnText}>Cheguei ao Local (Locador)</Text>
          </TouchableOpacity>
        )}
        {operacaoStep === 'aguardando_checkin' && (
          <TouchableOpacity
            style={[sty.mainBtn, { backgroundColor: '#FF9800' }]}
            onPress={() => navigation.navigate('CheckIn', { pedidoId: offer.pedido_id, equipmentName: offer.equipamento.nome })}
          >
            <FileCheck color="#FFF" size={20} />
            <Text style={sty.mainBtnText}>Fazer Check-In da Retirada</Text>
          </TouchableOpacity>
        )}
        {operacaoStep === 'coleta_realizada' && (
          <TouchableOpacity style={sty.mainBtn} onPress={() => avancarStep('em_rota_para_entrega')}>
            <Truck color="#FFF" size={20} />
            <Text style={sty.mainBtnText}>Iniciar Rota para Entrega</Text>
          </TouchableOpacity>
        )}
        {operacaoStep === 'em_rota_para_entrega' && (
          <TouchableOpacity style={sty.mainBtn} onPress={() => avancarStep('aguardando_checkout')}>
            <MapPin color="#FFF" size={20} />
            <Text style={sty.mainBtnText}>Cheguei ao Local (Locatário)</Text>
          </TouchableOpacity>
        )}
        {operacaoStep === 'aguardando_checkout' && (
          <TouchableOpacity
            style={[sty.mainBtn, { backgroundColor: '#4CAF50' }]}
            onPress={() => navigation.navigate('CheckOut', { pedidoId: offer.pedido_id, equipmentName: offer.equipamento.nome })}
          >
            <FileCheck color="#FFF" size={20} />
            <Text style={sty.mainBtnText}>Fazer Check-Out da Entrega</Text>
          </TouchableOpacity>
        )}
        {operacaoStep === 'concluido' && (
          <View style={sty.completedBox}>
            <CheckCircle color="#4CAF50" size={48} />
            <Text style={sty.completedTitle}>Transporte Concluído!</Text>
            <Text style={sty.completedSub}>R$ {offer.valor_oferta.toFixed(2)} será creditado na sua carteira.</Text>
          </View>
        )}

        {operacaoStep === 'aguardando_checkin' && (
          <TouchableOpacity style={sty.checklistBtn} onPress={() => Alert.alert('Checklist', '✅ Fotografe o equipamento\n✅ Grave vídeo de funcionamento\n✅ Confira os acessórios\n✅ Assine digitalmente')}>
            <Text style={sty.checklistBtnText}>📋 Ver checklist obrigatório</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={sty.chatBtn} onPress={() => navigation.navigate('Support')}>
          <MessageCircle color={COLORS.primary} size={18} />
          <Text style={sty.chatBtnText}>Chat com locador</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const sty = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.card, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.06)' },
  headerTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  scroll: { padding: 20, paddingBottom: 120 },

  // Timer
  timerWrap: { marginBottom: 16 },
  timerBg: { height: 6, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 3, overflow: 'hidden', marginBottom: 6 },
  timerFill: { height: '100%', borderRadius: 3 },
  timerText: { color: COLORS.textSecondary, fontSize: 12, textAlign: 'right', fontWeight: 'bold' },

  // Hero
  offerHero: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.primary, borderRadius: SIZES.radius * 1.2, padding: 20, marginBottom: 20 },
  offerValorLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 12 },
  offerValor: { color: '#FFF', fontSize: 32, fontWeight: 'bold' },
  offerDistLabel: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  offerEta: { color: 'rgba(255,255,255,0.7)', fontSize: 12 },

  sectionTitle: { color: '#FFF', fontSize: 14, fontWeight: 'bold', marginBottom: 10, marginTop: 4 },
  equipCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, marginBottom: 10 },
  equipName: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },
  equipCat: { color: COLORS.textSecondary, fontSize: 12 },
  specRow: { flexDirection: 'row', marginBottom: 16 },
  specItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 7, marginRight: 8 },
  specText: { color: COLORS.textSecondary, fontSize: 12, marginLeft: 5 },

  routeCard: { backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, marginBottom: 14 },
  routePoint: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 4 },
  routeDot: { width: 12, height: 12, borderRadius: 6, marginTop: 3, flexShrink: 0 },
  routeLine: { width: 2, height: 20, backgroundColor: 'rgba(255,255,255,0.15)', marginLeft: 5, marginVertical: 4 },
  routeLabel: { color: COLORS.textSecondary, fontSize: 11, textTransform: 'uppercase', fontWeight: 'bold' },
  routeAddr: { color: '#FFF', fontSize: 13, marginTop: 2 },

  instrCard: { backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, marginBottom: 12 },
  instrLabel: { color: '#FFF', fontSize: 13, fontWeight: 'bold', marginBottom: 4 },
  instrText: { color: COLORS.textSecondary, fontSize: 13, lineHeight: 19 },
  periodo: { color: COLORS.textSecondary, fontSize: 12, textAlign: 'center', marginBottom: 10 },

  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', padding: 16, paddingBottom: 28, backgroundColor: COLORS.card, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.06)', /* gap removed for RN Web compat */ },
  recusarBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,68,68,0.1)', borderRadius: SIZES.radius, paddingVertical: 15, borderWidth: 1, borderColor: '#FF4444' },
  recusarText: { color: '#FF4444', fontWeight: 'bold', marginLeft: 8 },
  aceitarBtn: { flex: 2, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: SIZES.radius, paddingVertical: 15 },
  aceitarText: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginLeft: 8 },

  // Operação
  timelineCard: { backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, marginBottom: 16 },
  timelineRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 0 },
  timelineLeft: { alignItems: 'center', width: 28, marginRight: 14 },
  timelineDot: { width: 26, height: 26, borderRadius: 13, backgroundColor: 'rgba(255,255,255,0.08)', alignItems: 'center', justifyContent: 'center' },
  timelineDotNum: { color: COLORS.textSecondary, fontSize: 11, fontWeight: 'bold' },
  timelineConnector: { width: 2, height: 20, backgroundColor: 'rgba(255,255,255,0.08)', marginVertical: 2 },
  timelineLabel: { color: COLORS.textSecondary, fontSize: 13, paddingVertical: 10 },

  currentStatus: { flexDirection: 'row', alignItems: 'center', borderRadius: SIZES.radius, borderWidth: 1, padding: 12, marginBottom: 16 },
  currentDot: { width: 10, height: 10, borderRadius: 5, marginRight: 10 },
  currentStatusText: { fontSize: 14, fontWeight: 'bold' },

  infoCard: { backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, marginBottom: 16 },
  infoLabel: { color: COLORS.primary, fontSize: 12, fontWeight: 'bold', marginBottom: 4 },
  infoEquip: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
  infoAddr: { color: COLORS.textSecondary, fontSize: 12, marginLeft: 6, flex: 1 },

  mainBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.primary, borderRadius: SIZES.radius, paddingVertical: 16, marginBottom: 12 },
  mainBtnText: { color: '#FFF', fontSize: 15, fontWeight: 'bold', marginLeft: 10 },

  checklistBtn: { alignItems: 'center', backgroundColor: 'rgba(255,107,0,0.1)', borderRadius: SIZES.radius, padding: 14, marginBottom: 12 },
  checklistBtnText: { color: COLORS.primary, fontSize: 14, fontWeight: 'bold' },

  chatBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 14 },
  chatBtnText: { color: COLORS.primary, fontSize: 14, fontWeight: 'bold', marginLeft: 8 },

  completedBox: { alignItems: 'center', backgroundColor: 'rgba(76,175,80,0.1)', borderRadius: SIZES.radius, padding: 30, marginBottom: 20 },
  completedTitle: { color: '#4CAF50', fontSize: 20, fontWeight: 'bold', marginTop: 12 },
  completedSub: { color: COLORS.textSecondary, fontSize: 14, marginTop: 6, textAlign: 'center' },
});
