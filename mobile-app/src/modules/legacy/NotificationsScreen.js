import React, { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet, Text, View, ScrollView, TouchableOpacity,
  SafeAreaView, FlatList
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import {
  Bell, BellOff, Truck, Package, AlertCircle, CheckCircle,
  Clock, RotateCcw, Info, ChevronRight, Filter, Dot
} from 'lucide-react-native';

// ─── Dados simulados (substituir por GET /notifications?userId=) ───────────────
const MOCK_NOTIFICATIONS = [
  // Prioridade 1 — ações obrigatórias
  {
    id: '1', tipo: 'pickup_pending', categoria: 'retirada',
    titulo: 'Retirada aguardando check-in',
    mensagem: 'Seu equipamento está pronto para retirada. Chegue até às 16h.',
    status: 'pendente', pedido_id: '17648', equipamento: 'Martelete Bosch GBH',
    horario: '16:00', endereco: 'Av. das Indústrias, 900, São Paulo',
    prioridade: 1, lida: false,
    acao_primaria: { label: 'Fazer Check-in', target: 'CheckIn' },
    acao_secundaria: { label: 'Ver detalhes', target: 'Activities' },
  },
  {
    id: '2', tipo: 'checkout_pending', categoria: 'devolucao',
    titulo: 'Hora de devolver o equipamento',
    mensagem: 'A locação vence hoje. Realize o check-out para evitar cobranças extras.',
    status: 'pendente', pedido_id: '17640', equipamento: 'Betoneira 400L',
    horario: '18:00', endereco: 'Rua das Obras, 45, Guarulhos',
    prioridade: 1, lida: false,
    acao_primaria: { label: 'Iniciar Check-out', target: 'CheckOut' },
    acao_secundaria: { label: 'Ver regras', target: 'PlatformRules' },
  },
  // Prioridade 2 — eventos em andamento
  {
    id: '3', tipo: 'delivery_in_progress', categoria: 'entrega',
    titulo: 'Parceiro a caminho com seu equipamento',
    mensagem: 'Carlos Souza aceitou a coleta e está em deslocamento. ETA: 12 min.',
    status: 'em_andamento', pedido_id: '17655', equipamento: 'Andaime Tubular 4m',
    horario: '14:30', endereco: 'Rua Beta, 222, Osasco',
    prioridade: 2, lida: false,
    acao_primaria: { label: 'Acompanhar entrega', target: 'Tracking' },
    acao_secundaria: { label: 'Chat', target: 'Support' },
  },
  {
    id: '4', tipo: 'pickup_confirmed', categoria: 'retirada',
    titulo: 'Pedido aprovado pelo locador',
    mensagem: 'Seu pedido #17648 foi aprovado. Combinado: retirada amanhã às 08h.',
    status: 'em_andamento', pedido_id: '17648', equipamento: 'Martelete Bosch GBH',
    horario: '08:00', endereco: '',
    prioridade: 2, lida: true,
    acao_primaria: { label: 'Ver pedido', target: 'Activities' },
    acao_secundaria: null,
  },
  // Prioridade 3 — informativos
  {
    id: '5', tipo: 'completed', categoria: 'todas',
    titulo: 'Locação finalizada com sucesso',
    mensagem: 'Pedido #17630 finalizado. Que tal deixar uma avaliação?',
    status: 'concluido', pedido_id: '17630', equipamento: 'Gerador 4kVA',
    horario: '', endereco: '',
    prioridade: 3, lida: true,
    acao_primaria: { label: 'Avaliar', target: 'Reviews' },
    acao_secundaria: null,
  },
  {
    id: '6', tipo: 'return_today', categoria: 'devolucao',
    titulo: 'Lembrete: devolução programada',
    mensagem: 'O equipamento Esmerilhadeira deve ser devolvido em 2 dias.',
    status: 'em_andamento', pedido_id: '17660', equipamento: 'Esmerilhadeira Makita',
    horario: '', endereco: '',
    prioridade: 3, lida: true,
    acao_primaria: { label: 'Ver detalhes', target: 'Activities' },
    acao_secundaria: null,
  },
];

const TABS = [
  { key: 'todas',    label: 'Todas' },
  { key: 'pendentes', label: 'Pendentes' },
  { key: 'retirada', label: 'Retirada' },
  { key: 'entrega',  label: 'Entrega' },
  { key: 'devolucao', label: 'Devolução' },
];

const STATUS_META = {
  pendente:     { color: '#FF9800', label: 'Pendente' },
  em_andamento: { color: '#2196F3', label: 'Em andamento' },
  concluido:    { color: '#4CAF50', label: 'Concluído' },
  cancelado:    { color: '#FF4444', label: 'Cancelado' },
};

const TIPO_ICON = {
  pickup_pending:       { Icon: Package,     color: '#FF9800' },
  checkout_pending:     { Icon: RotateCcw,   color: '#FF4444' },
  delivery_in_progress: { Icon: Truck,       color: '#2196F3' },
  pickup_confirmed:     { Icon: CheckCircle, color: '#4CAF50' },
  completed:            { Icon: CheckCircle, color: '#4CAF50' },
  return_today:         { Icon: Clock,       color: '#FF9800' },
  partner_offer:        { Icon: Truck,       color: COLORS.primary },
  support:              { Icon: Info,        color: '#9C27B0' },
};

// ─── Card de Notificação ───────────────────────────────────────────────────────
function NotifCard({ notif, onAction, onMarkRead }) {
  const meta = STATUS_META[notif.status] || { color: '#888', label: notif.status };
  const { Icon, color } = TIPO_ICON[notif.tipo] || { Icon: Bell, color: COLORS.primary };
  const isActionable = notif.prioridade <= 2 && notif.status !== 'concluido';

  return (
    <View style={[sty.card, !notif.lida && sty.cardUnread, isActionable && sty.cardActionable]}>
      {/* Ponto de não-lida */}
      {!notif.lida && <View style={sty.unreadDot} />}

      <View style={sty.cardTop}>
        <View style={[sty.cardIcon, { backgroundColor: `${color}18` }]}>
          <Icon color={color} size={22} />
        </View>
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={sty.cardTitle}>{notif.titulo}</Text>
          <Text style={sty.cardMsg} numberOfLines={2}>{notif.mensagem}</Text>
        </View>
        <View style={[sty.statusBadge, { backgroundColor: `${meta.color}18` }]}>
          <Text style={[sty.statusText, { color: meta.color }]}>{meta.label}</Text>
        </View>
      </View>

      {/* Metadados */}
      {(notif.equipamento || notif.horario) && (
        <View style={sty.cardMeta}>
          {notif.equipamento ? <Text style={sty.cardMetaText}>📦 {notif.equipamento}  #{notif.pedido_id}</Text> : null}
          {notif.horario ? <Text style={sty.cardMetaText}>⏰ {notif.horario}{notif.endereco ? `  •  ${notif.endereco}` : ''}</Text> : null}
        </View>
      )}

      {/* Ações */}
      {notif.acao_primaria && (
        <View style={sty.cardActions}>
          <TouchableOpacity
            style={[sty.actionBtnPrimary, { backgroundColor: color }]}
            onPress={() => onAction(notif.acao_primaria.target, notif)}
          >
            <Text style={sty.actionBtnPrimaryText}>{notif.acao_primaria.label}</Text>
          </TouchableOpacity>
          {notif.acao_secundaria && (
            <TouchableOpacity style={sty.actionBtnSecondary} onPress={() => onAction(notif.acao_secundaria.target, notif)}>
              <Text style={sty.actionBtnSecondaryText}>{notif.acao_secundaria.label}</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </View>
  );
}

// ─── Tela Principal ────────────────────────────────────────────────────────────
export default function NotificationsScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('todas');
  const [apenasAcoes, setApenasAcoes] = useState(false);
  const [notifs, setNotifs] = useState(MOCK_NOTIFICATIONS);

  const markRead = (id) => setNotifs(n => n.map(x => x.id === id ? { ...x, lida: true } : x));
  const markAllRead = () => setNotifs(n => n.map(x => ({ ...x, lida: true })));

  const handleAction = (target, notif) => {
    markRead(notif.id);
    const params = { pedidoId: notif.pedido_id, equipmentName: notif.equipamento };
    if (['CheckIn', 'CheckOut'].includes(target)) {
      navigation.navigate(target, params);
    } else if (target === 'Tracking') {
      navigation.navigate('Tracking', { orderId: notif.pedido_id });
    } else {
      navigation.navigate(target);
    }
  };

  const filtered = notifs
    .filter(n => {
      if (activeTab === 'pendentes') return n.status === 'pendente';
      if (activeTab !== 'todas') return n.categoria === activeTab;
      return true;
    })
    .filter(n => !apenasAcoes || (n.acao_primaria && n.status !== 'concluido'))
    .sort((a, b) => a.prioridade - b.prioridade);

  const unreadCount = notifs.filter(n => !n.lida).length;
  const pendingCount = notifs.filter(n => n.status === 'pendente').length;

  return (
    <SafeAreaView style={sty.container}>
      {/* ── Header ── */}
      <View style={sty.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Bell color="#FFF" size={24} />
        </TouchableOpacity>
        <View>
          <Text style={sty.headerTitle}>Central de Notificações</Text>
          {unreadCount > 0 && <Text style={sty.headerSub}>{unreadCount} não lidas</Text>}
        </View>
        <TouchableOpacity onPress={markAllRead}>
          <Text style={sty.markAllText}>Marcar todas</Text>
        </TouchableOpacity>
      </View>

      {/* ── Resumo de ações pendentes ── */}
      {pendingCount > 0 && (
        <View style={sty.urgentBar}>
          <AlertCircle color="#FFF" size={16} />
          <Text style={sty.urgentText}>{pendingCount} ação{pendingCount > 1 ? 'ões' : ''} pendente{pendingCount > 1 ? 's' : ''} requer{pendingCount > 1 ? 'em' : ''} atenção</Text>
        </View>
      )}

      {/* ── Tabs ── */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={sty.tabsRow} contentContainerStyle={sty.tabsContent}>
        {TABS.map(t => {
          const count = notifs.filter(n => t.key === 'todas' ? true : t.key === 'pendentes' ? n.status === 'pendente' : n.categoria === t.key).length;
          return (
            <TouchableOpacity
              key={t.key}
              style={[sty.tab, activeTab === t.key && sty.tabActive]}
              onPress={() => setActiveTab(t.key)}
            >
              <Text style={[sty.tabLabel, activeTab === t.key && { color: '#FFF' }]}>{t.label}</Text>
              {count > 0 && <View style={[sty.tabCount, activeTab === t.key && { backgroundColor: 'rgba(255,255,255,0.3)' }]}><Text style={sty.tabCountText}>{count}</Text></View>}
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* ── Filtro somente ações ── */}
      <TouchableOpacity style={sty.filterRow} onPress={() => setApenasAcoes(!apenasAcoes)}>
        <Filter color={apenasAcoes ? COLORS.primary : COLORS.textSecondary} size={14} />
        <Text style={[sty.filterText, apenasAcoes && { color: COLORS.primary }]}>
          {apenasAcoes ? '● Exibindo somente ações necessárias' : 'Mostrar somente ações necessárias'}
        </Text>
      </TouchableOpacity>

      {/* ── Lista ── */}
      {filtered.length === 0 ? (
        <View style={sty.emptyWrap}>
          <BellOff color={COLORS.textSecondary} size={56} />
          <Text style={sty.emptyTitle}>Sem notificações</Text>
          <Text style={sty.emptyDesc}>Não há itens nesta categoria por enquanto.</Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={n => n.id}
          renderItem={({ item }) => (
            <NotifCard notif={item} onAction={handleAction} onMarkRead={markRead} />
          )}
          contentContainerStyle={sty.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const sty = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COLORS.card, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.06)' },
  headerTitle: { color: '#FFF', fontSize: 17, fontWeight: 'bold', textAlign: 'center' },
  headerSub: { color: COLORS.primary, fontSize: 11, textAlign: 'center' },
  markAllText: { color: COLORS.primary, fontSize: 12 },

  urgentBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FF4444', paddingHorizontal: 16, paddingVertical: 8 },
  urgentText: { color: '#FFF', fontSize: 13, fontWeight: 'bold', marginLeft: 8 },

  tabsRow: { backgroundColor: COLORS.card, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.06)' },
  tabsContent: { paddingHorizontal: 16, paddingVertical: 10 },
  tab: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.06)', marginRight: 8 },
  tabActive: { backgroundColor: COLORS.primary },
  tabLabel: { color: COLORS.textSecondary, fontSize: 13, fontWeight: 'bold' },
  tabCount: { backgroundColor: 'rgba(255,107,0,0.25)', borderRadius: 8, paddingHorizontal: 5, paddingVertical: 1, marginLeft: 5 },
  tabCountText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },

  filterRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  filterText: { color: COLORS.textSecondary, fontSize: 12, marginLeft: 8 },

  list: { padding: 16, paddingBottom: 40 },

  // Card
  card: { backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)', position: 'relative', overflow: 'hidden' },
  cardUnread: { borderLeftWidth: 3, borderLeftColor: COLORS.primary },
  cardActionable: { borderLeftWidth: 3, borderLeftColor: '#FF9800' },
  unreadDot: { position: 'absolute', top: 14, right: 14, width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.primary },
  cardTop: { flexDirection: 'row', alignItems: 'flex-start' },
  cardIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  cardTitle: { color: '#FFF', fontSize: 14, fontWeight: 'bold', marginBottom: 3, paddingRight: 60 },
  cardMsg: { color: COLORS.textSecondary, fontSize: 12, lineHeight: 17 },
  statusBadge: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: 8, position: 'absolute', top: 0, right: 0 },
  statusText: { fontSize: 10, fontWeight: 'bold' },
  cardMeta: { backgroundColor: 'rgba(255,255,255,0.04)', borderRadius: 8, padding: 10, marginTop: 10 },
  cardMetaText: { color: COLORS.textSecondary, fontSize: 12, lineHeight: 20 },
  cardActions: { flexDirection: 'row', marginTop: 12, /* gap removed for RN Web compat */ },
  actionBtnPrimary: { flex: 2, paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  actionBtnPrimaryText: { color: '#FFF', fontSize: 13, fontWeight: 'bold' },
  actionBtnSecondary: { flex: 1, paddingVertical: 10, borderRadius: 10, alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.07)' },
  actionBtnSecondaryText: { color: COLORS.textSecondary, fontSize: 12 },

  // Empty
  emptyWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { color: '#FFF', fontSize: 17, fontWeight: 'bold', marginTop: 16 },
  emptyDesc: { color: COLORS.textSecondary, fontSize: 14, marginTop: 8, textAlign: 'center' },
});
