import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, ScrollView, Alert } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { ArrowLeft, Package, Clock, Truck, Map } from 'lucide-react-native';

const TABS = [
  { key: 'requests', label: 'Solicitações', icon: Clock },
  { key: 'rentals', label: 'Locação', icon: Package },
  { key: 'deliveries', label: 'Entrega', icon: Truck },
  { key: 'trips', label: 'Viagens', icon: Map },
];

const STATUS_COLORS = {
  'Aguardando aprovação': '#FFC107',
  'Locação em andamento': '#4CAF50',
  'Entrega marcada': '#2196F3',
  'Devolução pendente': '#FF9800',
  'Locação finalizada': COLORS.textSecondary,
  'Solicitação enviada': '#9C27B0',
  'Rejeitada': '#FF4444',
};

const MOCK = {
  requests: [
    { id: '1', item: 'Betoneira 400L', city: 'São Paulo, SP', date: '15 a 20 Mar', total: 'R$ 350,00', status: 'Aguardando aprovação', party: 'Carlos M.' },
    { id: '2', item: 'Andaime Fachadeiro', city: 'Guarulhos, SP', date: '10 a 12 Mar', total: 'R$ 180,00', status: 'Solicitação enviada', party: 'Ana P.' },
  ],
  rentals: [
    { id: '3', item: 'Martelete Bosch', city: 'São Paulo, SP', date: '01 a 05 Mar', total: 'R$ 250,00', status: 'Locação finalizada', party: 'Roberto S.' },
    { id: '4', item: 'Gerador 4kVA', city: 'Osasco, SP', date: '18 a 22 Mar', total: 'R$ 400,00', status: 'Locação em andamento', party: 'Josias A.' },
  ],
  deliveries: [
    { id: '5', item: 'Betoneira 400L', city: 'São Paulo → Guarulhos', date: '15 Mar', total: 'R$ 80,00', status: 'Entrega marcada', party: 'Carlos M.' },
  ],
  trips: [
    { id: '6', item: 'Viagem de entrega', city: 'São Paulo, SP', date: '16 Mar', total: 'R$ 120,00', status: 'Devolução pendente', party: 'Ana P.' },
  ],
};

export default function ActivitiesScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('requests');
  const items = MOCK[activeTab] || [];

  return (
    <SafeAreaView style={sty.container}>
      <View style={sty.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><ArrowLeft color="#FFF" size={26} /></TouchableOpacity>
        <Text style={sty.headerTitle}>Minhas Atividades</Text>
        <View style={{ width: 26 }} />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={sty.tabsRow} contentContainerStyle={sty.tabsContent}>
        {TABS.map(t => {
          const Icon = t.icon;
          const active = activeTab === t.key;
          return (
            <TouchableOpacity key={t.key} style={[sty.tab, active && sty.tabActive]} onPress={() => setActiveTab(t.key)}>
              <Icon color={active ? '#FFF' : COLORS.textSecondary} size={14} />
              <Text style={[sty.tabLabel, active && { color: '#FFF' }]}>{t.label}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <ScrollView contentContainerStyle={sty.scroll}>
        {items.length === 0 ? (
          <View style={sty.empty}><Text style={sty.emptyText}>Nenhuma atividade encontrada.</Text></View>
        ) : items.map(item => (
          <View key={item.id} style={sty.card}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
              <Text style={sty.cardItem}>{item.item}</Text>
              <View style={[sty.statusDot, { backgroundColor: STATUS_COLORS[item.status] || '#888' }]} />
            </View>
            <Text style={sty.cardSub}>{item.city} • {item.date}</Text>
            <Text style={sty.cardSub}>Contraparte: {item.party}</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
              <Text style={[sty.cardStatus, { color: STATUS_COLORS[item.status] || '#888' }]}>{item.status}</Text>
              <Text style={sty.cardTotal}>{item.total}</Text>
            </View>
            <TouchableOpacity style={sty.detailBtn}>
              <Text style={sty.detailBtnText}>Ver detalhes</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const sty = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 16, backgroundColor: COLORS.card, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.06)' },
  headerTitle: { color: '#FFF', fontSize: 17, fontWeight: 'bold' },
  tabsRow: { backgroundColor: COLORS.card, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.06)' },
  tabsContent: { paddingHorizontal: 16, paddingVertical: 10 },
  tab: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.06)', marginRight: 8 },
  tabActive: { backgroundColor: COLORS.primary },
  tabLabel: { color: COLORS.textSecondary, fontSize: 13, marginLeft: 6, fontWeight: 'bold' },
  scroll: { padding: 16, paddingBottom: 40 },
  card: { backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, marginBottom: 12 },
  cardItem: { color: '#FFF', fontSize: 15, fontWeight: 'bold', flex: 1 },
  cardSub: { color: COLORS.textSecondary, fontSize: 13, marginBottom: 2 },
  cardStatus: { fontSize: 12, fontWeight: 'bold' },
  cardTotal: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  statusDot: { width: 10, height: 10, borderRadius: 5, marginTop: 4 },
  detailBtn: { marginTop: 10, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.06)', paddingTop: 10, alignItems: 'center' },
  detailBtnText: { color: COLORS.primary, fontSize: 13, fontWeight: 'bold' },
  empty: { alignItems: 'center', marginTop: 60 },
  emptyText: { color: COLORS.textSecondary, fontSize: 15 },
});
