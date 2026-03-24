/**
 * PoolRouteScreen.js — Parceiro Logístico
 *
 * Dois modos:
 *  1. OFERTA   → ver detalhes da rota pool, aceitar ou recusar
 *  2. OPERAÇÃO → lista de paradas com status, checklist por parada,
 *                navegação sequencial obrigatória
 *
 * APIs:
 *   POST /pool-routes/:id/assign-partner  (aceitar)
 *   POST /pool-routes/:id/start
 *   POST /route-stops/:id/arrive
 *   POST /route-stops/:id/complete-pickup
 *   POST /route-stops/:id/complete-dropoff
 */
import React, { useState } from 'react';
import {
  StyleSheet, Text, View, ScrollView, TouchableOpacity,
  SafeAreaView, Alert, Modal
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import {
  ArrowLeft, Truck, Package, MapPin, Clock, DollarSign,
  CheckCircle, X, Navigation, Phone, Camera, FileCheck,
  ChevronRight, ChevronDown, Users, Weight, Zap, Star,
  AlertTriangle, Play, Flag
} from 'lucide-react-native';

// ─── Dados mock da rota compartilhada ─────────────────────────────────────────
const MOCK_POOL = {
  id: 'POOL-2026-0041',
  status: 'awaiting_partner_acceptance',
  vehicle_class: 'pickup',
  total_coletas: 3,
  total_entregas: 3,
  distancia_km: 22,
  duracao_min: 95,
  ganho_total: 128.00,
  route_score: 87,
  stops: [
    { id: 'S1', sequence: 1, type: 'pickup', order_id: 'ORD-001', status: 'pending', equipamento: 'Compactador de Solo', peso: '85 kg', contact: { nome: 'João Silva (Locador A)', tel: '(71) 9999-0001' }, address: 'Av. Principal, S/N — Lauro de Freitas', eta: '14:00 – 14:30' },
    { id: 'S2', sequence: 2, type: 'pickup', order_id: 'ORD-002', status: 'pending', equipamento: 'Betoneira 400L', peso: '120 kg', contact: { nome: 'Maria Souza (Locador B)', tel: '(71) 9999-0002' }, address: 'Rua do Porto, 45 — Itinga', eta: '14:30 – 15:00' },
    { id: 'S3', sequence: 3, type: 'dropoff', order_id: 'ORD-001', status: 'pending', equipamento: 'Compactador de Solo', peso: '85 kg', contact: { nome: 'Pedro Alves (Locatário A)', tel: '(71) 9999-1001' }, address: 'Rua das Obras, 200 — Camaçari', eta: '15:10 – 15:40' },
    { id: 'S4', sequence: 4, type: 'pickup', order_id: 'ORD-003', status: 'pending', equipamento: 'Martelete Bosch', peso: '3,5 kg', contact: { nome: 'Ana Lima (Locador C)', tel: '(71) 9999-0003' }, address: 'Alameda Verde, 10 — Abrantes', eta: '15:40 – 16:00' },
    { id: 'S5', sequence: 5, type: 'dropoff', order_id: 'ORD-002', status: 'pending', equipamento: 'Betoneira 400L', peso: '120 kg', contact: { nome: 'Carlos Tech (Locatário B)', tel: '(71) 9999-1002' }, address: 'Rua do Canteiro, 55 — Catu de Abrantes', eta: '16:00 – 16:30' },
    { id: 'S6', sequence: 6, type: 'dropoff', order_id: 'ORD-003', status: 'pending', equipamento: 'Martelete Bosch', peso: '3,5 kg', contact: { nome: 'Rafael Moura (Locatário C)', tel: '(71) 9999-1003' }, address: 'Condomínio Sol, Bl A — Camaçari', eta: '16:30 – 17:00' },
  ],
};

const STOP_STATUS_META = {
  pending:              { cor: '#888',       label: 'Pendente' },
  announced:            { cor: '#2196F3',    label: 'Notificado' },
  en_route:             { cor: COLORS.primary, label: 'A caminho' },
  arrived:              { cor: '#FF9800',    label: 'No local' },
  checklist_in_progress:{ cor: '#9C27B0',    label: 'Checklist' },
  completed:            { cor: '#4CAF50',    label: 'Concluído' },
  failed:               { cor: '#FF4444',    label: 'Falhou' },
  skipped:              { cor: '#607D8B',    label: 'Pulada' },
};

// ─── Componente: Card de Parada ────────────────────────────────────────────────
function StopCard({ stop, index, isActive, onAction, expanded, onExpand }) {
  const meta = STOP_STATUS_META[stop.status] || { cor: '#888', label: stop.status };
  const isPickup = stop.type === 'pickup';
  const typeColor = isPickup ? COLORS.primary : '#4CAF50';
  const typeLabel = isPickup ? '📦 Coleta' : '🏠 Entrega';

  const getNextAction = () => {
    if (!isActive) return null;
    switch (stop.status) {
      case 'pending':    return { label: 'Iniciar deslocamento', key: 'en_route' };
      case 'en_route':   return { label: 'Cheguei ao local', key: 'arrived' };
      case 'arrived':    return { label: `Iniciar ${isPickup ? 'check-in de coleta' : 'check-out de entrega'}`, key: 'checklist_in_progress' };
      case 'checklist_in_progress': return { label: `Confirmar ${isPickup ? 'coleta' : 'entrega'}`, key: 'completed' };
      default: return null;
    }
  };

  const action = getNextAction();

  return (
    <View style={[sty.stopCard, isActive && { borderLeftColor: typeColor, borderLeftWidth: 3 }, stop.status === 'completed' && { opacity: 0.7 }]}>
      <TouchableOpacity style={sty.stopHeader} onPress={onExpand} activeOpacity={0.8}>
        {/* Número da sequência */}
        <View style={[sty.stopSeq, { backgroundColor: stop.status === 'completed' ? '#4CAF5030' : `${typeColor}20`, borderColor: stop.status === 'completed' ? '#4CAF50' : typeColor }]}>
          {stop.status === 'completed'
            ? <CheckCircle color="#4CAF50" size={18} />
            : <Text style={[sty.stopSeqNum, { color: typeColor }]}>{index + 1}</Text>
          }
        </View>

        <View style={{ flex: 1, marginLeft: 12 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 2 }}>
            <Text style={[sty.stopType, { color: typeColor }]}>{typeLabel}</Text>
            <View style={[sty.stopStatusBadge, { backgroundColor: `${meta.cor}18` }]}>
              <Text style={[sty.stopStatusText, { color: meta.cor }]}>{meta.label}</Text>
            </View>
          </View>
          <Text style={sty.stopEquip}>{stop.equipamento}</Text>
          <Text style={sty.stopAddr} numberOfLines={1}>{stop.address}</Text>
        </View>

        <View style={{ alignItems: 'flex-end' }}>
          <Text style={sty.stopEta}>{stop.eta}</Text>
          {expanded ? <ChevronDown color={COLORS.textSecondary} size={16} /> : <ChevronRight color={COLORS.textSecondary} size={16} />}
        </View>
      </TouchableOpacity>

      {/* Detalhes expandidos */}
      {expanded && (
        <View style={sty.stopDetails}>
          <View style={sty.stopDetailRow}>
            <Weight color={COLORS.textSecondary} size={13} />
            <Text style={sty.stopDetailText}>{stop.peso}</Text>
          </View>
          <View style={sty.stopDetailRow}>
            <Phone color={COLORS.textSecondary} size={13} />
            <Text style={sty.stopDetailText}>{stop.contact.nome}  •  {stop.contact.tel}</Text>
          </View>
          <View style={sty.stopDetailRow}>
            <MapPin color={COLORS.textSecondary} size={13} />
            <Text style={sty.stopDetailText}>{stop.address}</Text>
          </View>

          {isActive && action && (
            <TouchableOpacity
              style={[sty.stopActionBtn, { backgroundColor: stop.status === 'checklist_in_progress' ? '#4CAF50' : typeColor }]}
              onPress={() => onAction(stop.id, action.key)}
            >
              <Text style={sty.stopActionText}>{action.label}</Text>
            </TouchableOpacity>
          )}

          {isActive && stop.status === 'checklist_in_progress' && (
            <View style={sty.checklistPreview}>
              <Text style={sty.checklistTitle}>Checklist obrigatório:</Text>
              {isPickup
                ? ['📸 Fotos do equipamento', '🔢 Número de série', '📋 Estado do item', '🎒 Acessórios presentes', '✍️ Confirmação do responsável'].map((c, i) => (
                    <Text key={i} style={sty.checklistItem}>{c}</Text>
                  ))
                : ['📸 Fotos da entrega', '👤 Nome de quem recebeu', '✍️ Assinatura digital', '⏰ Horário registrado automaticamente'].map((c, i) => (
                    <Text key={i} style={sty.checklistItem}>{c}</Text>
                  ))
              }
            </View>
          )}
        </View>
      )}
    </View>
  );
}

// ─── TELA PRINCIPAL ────────────────────────────────────────────────────────────
export default function PoolRouteScreen({ navigation, route }) {
  const { pool = MOCK_POOL } = route.params || {};
  const [status, setStatus] = useState(pool.status); // awaiting_partner_acceptance | in_progress | completed
  const [stops, setStops] = useState(pool.stops);
  const [expandedStop, setExpandedStop] = useState(null);
  const [loading, setLoading] = useState(false);

  const activeStopIndex = stops.findIndex(s => s.status !== 'completed' && s.status !== 'failed' && s.status !== 'skipped');
  const completedCount = stops.filter(s => s.status === 'completed').length;
  const progress = completedCount / stops.length;

  const handleAceitar = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    // POST /pool-routes/:id/assign-partner
    setStatus('partner_assigned');
    setLoading(false);
    Alert.alert('Rota aceita! ✅', 'Inicie a rota quando estiver pronto.', [
      { text: 'OK', onPress: () => setStatus('in_progress') }
    ]);
  };

  const handleRecusar = () => {
    Alert.alert('Recusar rota', 'A rota será ofertada para outro parceiro.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Recusar', style: 'destructive', onPress: () => navigation.goBack() }
    ]);
  };

  const handleStopAction = async (stopId, nextStatus) => {
    if (nextStatus === 'checklist_in_progress') {
      // Mantém o expand e mostra checklist
      setStops(ss => ss.map(s => s.id === stopId ? { ...s, status: nextStatus } : s));
      return;
    }
    if (nextStatus === 'completed') {
      const st = stops.find(s => s.id === stopId);
      const navigateTo = st.type === 'pickup' ? 'CheckIn' : 'CheckOut';
      navigation.navigate(navigateTo, { pedidoId: st.order_id, equipmentName: st.equipamento, fromPool: true, poolStopId: stopId });
      // Em produção: ouvir retorno e atualizar status
      setTimeout(() => {
        setStops(ss => ss.map(s => s.id === stopId ? { ...s, status: 'completed' } : s));
        setExpandedStop(null);
      }, 500);
      return;
    }
    setStops(ss => ss.map(s => s.id === stopId ? { ...s, status: nextStatus } : s));
  };

  // Vista: Oferta de rota
  if (status === 'awaiting_partner_acceptance') {
    return (
      <SafeAreaView style={sty.container}>
        <View style={sty.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}><ArrowLeft color="#FFF" size={26} /></TouchableOpacity>
          <Text style={sty.headerTitle}>Nova Rota Disponível</Text>
          <View style={{ width: 26 }} />
        </View>

        <ScrollView contentContainerStyle={sty.scroll}>
          {/* Hero da oferta */}
          <View style={sty.ofertaHero}>
            <View style={sty.ofertaHeroLeft}>
              <Text style={sty.ofertaTag}>POOL LOGÍSTICO</Text>
              <Text style={sty.ofertaGanho}>R$ {pool.ganho_total.toFixed(2)}</Text>
              <Text style={sty.ofertaGanhoLabel}>ganho total estimado</Text>
            </View>
            <View style={sty.ofertaScore}>
              <Star color="#FFC107" fill="#FFC107" size={14} />
              <Text style={sty.ofertaScoreNum}>{pool.route_score}</Text>
              <Text style={sty.ofertaScoreLabel}>score da rota</Text>
            </View>
          </View>

          {/* Métricas */}
          <View style={sty.metricsRow}>
            <View style={sty.metricCard}>
              <Users color={COLORS.primary} size={22} />
              <Text style={sty.metricNum}>{pool.total_coletas}</Text>
              <Text style={sty.metricLabel}>Coletas</Text>
            </View>
            <View style={sty.metricCard}>
              <Package color="#4CAF50" size={22} />
              <Text style={sty.metricNum}>{pool.total_entregas}</Text>
              <Text style={sty.metricLabel}>Entregas</Text>
            </View>
            <View style={sty.metricCard}>
              <MapPin color="#2196F3" size={22} />
              <Text style={sty.metricNum}>{pool.distancia_km} km</Text>
              <Text style={sty.metricLabel}>Distância</Text>
            </View>
            <View style={sty.metricCard}>
              <Clock color="#FF9800" size={22} />
              <Text style={sty.metricNum}>{Math.floor(pool.duracao_min / 60)}h{(pool.duracao_min % 60).toString().padStart(2,'0')}</Text>
              <Text style={sty.metricLabel}>Duração</Text>
            </View>
          </View>

          {/* Veículo */}
          <View style={sty.veiculoBox}>
            <Truck color={COLORS.primary} size={18} />
            <Text style={sty.veiculoText}>Veículo indicado: <Text style={{ color: '#FFF', fontWeight: 'bold' }}>Pickup / Utilitário leve</Text></Text>
          </View>

          {/* Sequência de paradas */}
          <Text style={sty.sectionTitle}>Sequência operacional</Text>
          <View style={sty.stopsPreview}>
            {pool.stops.map((s, i) => (
              <View key={s.id} style={sty.stopPreviewRow}>
                <View style={[sty.stopPreviewDot, s.type === 'pickup' ? { backgroundColor: COLORS.primary } : { backgroundColor: '#4CAF50' }]} />
                <Text style={sty.stopPreviewText}>
                  {i + 1}. {s.type === 'pickup' ? 'Coleta' : 'Entrega'} — {s.address.split('—')[1]?.trim() || s.address}
                </Text>
              </View>
            ))}
          </View>

          {/* CTAs */}
          <TouchableOpacity style={[sty.aceitarBtn, loading && { opacity: 0.7 }]} onPress={handleAceitar} disabled={loading}>
            <CheckCircle color="#FFF" size={20} />
            <Text style={sty.aceitarBtnText}>{loading ? 'Processando...' : 'Aceitar Rota'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={sty.recusarBtn} onPress={handleRecusar}>
            <X color="#FF4444" size={16} />
            <Text style={sty.recusarBtnText}>Recusar</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // Vista: Operação em andamento
  const allDone = completedCount === stops.length;

  return (
    <SafeAreaView style={sty.container}>
      <View style={sty.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><ArrowLeft color="#FFF" size={26} /></TouchableOpacity>
        <View>
          <Text style={sty.headerTitle}>Rota {pool.id}</Text>
          <Text style={sty.headerSub}>{completedCount}/{stops.length} paradas concluídas</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Support')}>
          <Phone color={COLORS.primary} size={22} />
        </TouchableOpacity>
      </View>

      {/* Barra de progresso da rota */}
      <View style={sty.routeProgressBar}>
        <View style={[sty.routeProgressFill, { width: `${progress * 100}%` }]} />
      </View>

      <ScrollView contentContainerStyle={[sty.scroll, { paddingBottom: 100 }]} showsVerticalScrollIndicator={false}>
        {/* Status geral */}
        {allDone ? (
          <View style={sty.completedBanner}>
            <Flag color="#4CAF50" size={24} />
            <Text style={sty.completedBannerText}>Rota concluída! R$ {pool.ganho_total.toFixed(2)} será creditado na sua carteira.</Text>
          </View>
        ) : (
          <View style={sty.activeBanner}>
            <Text style={sty.activeBannerText}>
              Próxima parada: {activeStopIndex + 1}/{stops.length} — {stops[activeStopIndex]?.type === 'pickup' ? '📦 Coleta' : '🏠 Entrega'}
            </Text>
          </View>
        )}

        {/* Lista de paradas */}
        <Text style={sty.sectionTitle}>Sequência da rota</Text>
        {stops.map((stop, i) => (
          <StopCard
            key={stop.id}
            stop={stop}
            index={i}
            isActive={i === activeStopIndex}
            onAction={handleStopAction}
            expanded={expandedStop === stop.id}
            onExpand={() => setExpandedStop(expandedStop === stop.id ? null : stop.id)}
          />
        ))}

        {/* Aviso importante */}
        <View style={sty.aviso}>
          <AlertTriangle color="#FF9800" size={14} />
          <Text style={sty.avisoText}>Cada parada precisa de evidências mínimas ({'{'}foto, checklist, confirmação{'}'}) antes de ser marcada como concluída.</Text>
        </View>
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
  scroll: { padding: 16, paddingBottom: 40 },
  sectionTitle: { color: '#FFF', fontSize: 14, fontWeight: 'bold', marginBottom: 12, marginTop: 4 },

  // Oferta hero
  ofertaHero: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: COLORS.primary, borderRadius: SIZES.radius * 1.2, padding: 20, marginBottom: 16 },
  ofertaHeroLeft: {},
  ofertaTag: { color: 'rgba(255,255,255,0.8)', fontSize: 10, fontWeight: 'bold', letterSpacing: 1 },
  ofertaGanho: { color: '#FFF', fontSize: 36, fontWeight: 'bold' },
  ofertaGanhoLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 12 },
  ofertaScore: { alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 12, padding: 14 },
  ofertaScoreNum: { color: '#FFF', fontSize: 20, fontWeight: 'bold', marginTop: 4 },
  ofertaScoreLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 9 },

  metricsRow: { flexDirection: 'row', marginBottom: 14, /* gap removed for RN Web compat */ },
  metricCard: { flex: 1, backgroundColor: COLORS.card, borderRadius: 12, alignItems: 'center', paddingVertical: 12 },
  metricNum: { color: '#FFF', fontSize: 13, fontWeight: 'bold', marginTop: 4 },
  metricLabel: { color: COLORS.textSecondary, fontSize: 10, marginTop: 2 },

  veiculoBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,107,0,0.08)', borderRadius: 8, padding: 12, marginBottom: 16, borderWidth: 1, borderColor: 'rgba(255,107,0,0.15)' },
  veiculoText: { color: COLORS.textSecondary, fontSize: 13, marginLeft: 8 },

  stopsPreview: { backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, marginBottom: 20 },
  stopPreviewRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  stopPreviewDot: { width: 8, height: 8, borderRadius: 4, marginRight: 10, flexShrink: 0, marginTop: 3 },
  stopPreviewText: { color: COLORS.textSecondary, fontSize: 13 },

  aceitarBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF50', borderRadius: SIZES.radius, paddingVertical: 16, marginBottom: 10, /* gap removed for RN Web compat */ },
  aceitarBtnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  recusarBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,68,68,0.1)', borderRadius: SIZES.radius, paddingVertical: 14, borderWidth: 1, borderColor: '#FF4444', /* gap removed for RN Web compat */ },
  recusarBtnText: { color: '#FF4444', fontWeight: 'bold' },

  // Operação
  routeProgressBar: { height: 5, backgroundColor: 'rgba(255,255,255,0.08)' },
  routeProgressFill: { height: '100%', backgroundColor: '#4CAF50', borderRadius: 2 },
  activeBanner: { backgroundColor: 'rgba(255,107,0,0.1)', borderRadius: 8, padding: 12, marginBottom: 14, borderWidth: 1, borderColor: 'rgba(255,107,0,0.2)' },
  activeBannerText: { color: COLORS.primary, fontSize: 13, fontWeight: 'bold', textAlign: 'center' },
  completedBanner: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(76,175,80,0.1)', borderRadius: 8, padding: 16, marginBottom: 14, borderWidth: 1, borderColor: 'rgba(76,175,80,0.3)' },
  completedBannerText: { color: '#4CAF50', fontSize: 13, fontWeight: 'bold', marginLeft: 10, flex: 1 },

  // Stop card
  stopCard: { backgroundColor: COLORS.card, borderRadius: SIZES.radius, marginBottom: 10, overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)' },
  stopHeader: { flexDirection: 'row', alignItems: 'center', padding: 14 },
  stopSeq: { width: 36, height: 36, borderRadius: 10, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  stopSeqNum: { fontSize: 14, fontWeight: 'bold' },
  stopType: { fontSize: 11, fontWeight: 'bold', marginRight: 6 },
  stopStatusBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  stopStatusText: { fontSize: 9, fontWeight: 'bold' },
  stopEquip: { color: '#FFF', fontSize: 13, fontWeight: 'bold', marginTop: 2 },
  stopAddr: { color: COLORS.textSecondary, fontSize: 11, marginTop: 2 },
  stopEta: { color: COLORS.textSecondary, fontSize: 10, marginBottom: 4 },

  stopDetails: { borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.06)', padding: 14, paddingTop: 10 },
  stopDetailRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  stopDetailText: { color: COLORS.textSecondary, fontSize: 12, marginLeft: 8, flex: 1 },
  stopActionBtn: { borderRadius: 10, paddingVertical: 12, alignItems: 'center', marginTop: 10 },
  stopActionText: { color: '#FFF', fontSize: 13, fontWeight: 'bold' },

  checklistPreview: { backgroundColor: 'rgba(255,255,255,0.04)', borderRadius: 8, padding: 12, marginTop: 8 },
  checklistTitle: { color: '#FFF', fontSize: 12, fontWeight: 'bold', marginBottom: 6 },
  checklistItem: { color: COLORS.textSecondary, fontSize: 12, lineHeight: 22 },

  aviso: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: 'rgba(255,152,0,0.08)', borderRadius: 8, padding: 12, marginTop: 4, borderWidth: 1, borderColor: 'rgba(255,152,0,0.2)' },
  avisoText: { color: COLORS.textSecondary, fontSize: 12, marginLeft: 8, flex: 1, lineHeight: 17 },
});
