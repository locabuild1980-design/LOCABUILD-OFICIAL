import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, ScrollView, Alert } from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { ArrowLeft, Package, Plus, Edit2, PauseCircle, PlayCircle, Construction, MapPin } from 'lucide-react-native';

const STATUS_META = {
  available:      { label: 'Disponível',      color: '#4CAF50' },
  rented:         { label: 'Em locação',      color: '#2196F3' },
  paused:         { label: 'Pausado',         color: '#FF9800' },
  pending_review: { label: 'Em análise',      color: '#FFC107' },
};

const MOCK_EQUIPS = [
  { id: '1', name: 'Betoneira 400L Menegotti', city: 'São Paulo, SP', status: 'available', priceDay: 70 },
  { id: '2', name: 'Martelete Bosch GBH 2-26', city: 'São Paulo, SP', status: 'rented', priceDay: 50 },
  { id: '3', name: 'Andaime Tubular 4m',        city: 'Guarulhos, SP', status: 'paused', priceDay: 30 },
];

const TABS = ['Todos', 'Disponíveis', 'Em locação', 'Pausados'];
const TAB_FILTER = { 'Todos': null, 'Disponíveis': 'available', 'Em locação': 'rented', 'Pausados': 'paused' };

export default function MyEquipmentsScreen({ navigation }) {
  const [active, setActive] = useState('Todos');
  const [equips, setEquips] = useState(MOCK_EQUIPS);

  const filtered = active === 'Todos' ? equips : equips.filter(e => e.status === TAB_FILTER[active]);

  const toggleStatus = (id) => {
    setEquips(prev => prev.map(e => {
      if (e.id !== id) return e;
      return { ...e, status: e.status === 'paused' ? 'available' : 'paused' };
    }));
  };

  return (
    <SafeAreaView style={sty.container}>
      <View style={sty.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><ArrowLeft color="#FFF" size={26} /></TouchableOpacity>
        <Text style={sty.headerTitle}>Meus Equipamentos</Text>
        <TouchableOpacity onPress={() => navigation.navigate('RegisterEquipment')}>
          <Plus color={COLORS.primary} size={26} />
        </TouchableOpacity>
      </View>

      {/* Resumo */}
      <View style={sty.summary}>
        <View style={sty.summaryItem}><Text style={sty.summaryNum}>{equips.length}</Text><Text style={sty.summaryLabel}>Total</Text></View>
        <View style={sty.summaryItem}><Text style={sty.summaryNum}>{equips.filter(e => e.status === 'rented').length}</Text><Text style={sty.summaryLabel}>Alugados</Text></View>
        <View style={sty.summaryItem}><Text style={sty.summaryNum}>4.7★</Text><Text style={sty.summaryLabel}>Avaliação</Text></View>
      </View>

      {/* Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={sty.tabsRow} contentContainerStyle={sty.tabsContent}>
        {TABS.map(t => (
          <TouchableOpacity key={t} style={[sty.tab, active === t && sty.tabActive]} onPress={() => setActive(t)}>
            <Text style={[sty.tabLabel, active === t && { color: '#FFF' }]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView contentContainerStyle={sty.scroll}>
        {filtered.map(eq => {
          const meta = STATUS_META[eq.status] || { label: eq.status, color: '#888' };
          const isPaused = eq.status === 'paused';
          const isRented = eq.status === 'rented';
          return (
            <View key={eq.id} style={sty.card}>
              <View style={sty.cardImagePlaceholder}>
                <Construction color={COLORS.primary} size={32} />
              </View>
              <View style={{ flex: 1, marginLeft: 14 }}>
                <Text style={sty.cardName}>{eq.name}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 3 }}>
                  <MapPin color={COLORS.textSecondary} size={12} />
                  <Text style={sty.cardCity}>{eq.city}</Text>
                </View>
                <Text style={sty.cardPrice}>R$ {eq.priceDay}/dia</Text>
                <View style={[sty.statusBadge, { backgroundColor: `${meta.color}18` }]}>
                  <Text style={[sty.statusText, { color: meta.color }]}>{meta.label}</Text>
                </View>
              </View>
              <View style={sty.cardActions}>
                <TouchableOpacity style={sty.actionBtn} onPress={() => Alert.alert('Editar', `Editando: ${eq.name}`)}>
                  <Edit2 color={COLORS.textSecondary} size={18} />
                </TouchableOpacity>
                {!isRented && (
                  <TouchableOpacity style={sty.actionBtn} onPress={() => toggleStatus(eq.id)}>
                    {isPaused
                      ? <PlayCircle color="#4CAF50" size={18} />
                      : <PauseCircle color="#FF9800" size={18} />
                    }
                  </TouchableOpacity>
                )}
              </View>
            </View>
          );
        })}

        {filtered.length === 0 && (
          <View style={sty.empty}>
            <Package color={COLORS.textSecondary} size={48} />
            <Text style={sty.emptyText}>Nenhum equipamento nesta categoria.</Text>
          </View>
        )}

        <TouchableOpacity style={sty.addBtn} onPress={() => navigation.navigate('RegisterEquipment')}>
          <Plus color="#FFF" size={20} />
          <Text style={sty.addBtnText}>Cadastrar novo equipamento</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const sty = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 16, backgroundColor: COLORS.card, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.06)' },
  headerTitle: { color: '#FFF', fontSize: 17, fontWeight: 'bold' },
  summary: { flexDirection: 'row', backgroundColor: COLORS.card, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.06)' },
  summaryItem: { flex: 1, alignItems: 'center', paddingVertical: 14, borderRightWidth: 1, borderRightColor: 'rgba(255,255,255,0.06)' },
  summaryNum: { color: COLORS.primary, fontSize: 20, fontWeight: 'bold' },
  summaryLabel: { color: COLORS.textSecondary, fontSize: 11 },
  tabsRow: { backgroundColor: COLORS.card },
  tabsContent: { paddingHorizontal: 16, paddingVertical: 10 },
  tab: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.06)', marginRight: 8 },
  tabActive: { backgroundColor: COLORS.primary },
  tabLabel: { color: COLORS.textSecondary, fontSize: 13, fontWeight: 'bold' },
  scroll: { padding: 16, paddingBottom: 40 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 14, marginBottom: 12 },
  cardImagePlaceholder: { width: 64, height: 64, borderRadius: 10, backgroundColor: COLORS.background, alignItems: 'center', justifyContent: 'center' },
  cardName: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },
  cardCity: { color: COLORS.textSecondary, fontSize: 12, marginLeft: 4 },
  cardPrice: { color: COLORS.primary, fontSize: 14, fontWeight: 'bold', marginTop: 4 },
  statusBadge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10, marginTop: 6 },
  statusText: { fontSize: 11, fontWeight: 'bold' },
  cardActions: { justifyContent: 'space-around', height: '100%', paddingLeft: 8 },
  actionBtn: { padding: 6 },
  empty: { alignItems: 'center', marginTop: 50, marginBottom: 20 },
  emptyText: { color: COLORS.textSecondary, fontSize: 14, marginTop: 12 },
  addBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.primary, borderRadius: SIZES.radius, padding: 16, marginTop: 8 },
  addBtnText: { color: '#FFF', fontSize: 15, fontWeight: 'bold', marginLeft: 8 },
});
