import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, FlatList } from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { ArrowLeft, Package, Truck, Clock, CheckCircle, ChevronRight, Filter } from 'lucide-react-native';

const ActivityFilter = ({ title, active, onPress }) => (
  <TouchableOpacity 
    style={[styles.filterBtn, active && styles.activeFilterBtn]}
    onPress={onPress}
  >
    <Text style={[styles.filterText, active && styles.activeFilterText]}>{title}</Text>
  </TouchableOpacity>
);

const ActivityItem = ({ title, sub, status, type, onPress }) => (
  <TouchableOpacity style={styles.itemCard} onPress={onPress}>
    <View style={[styles.iconBox, { backgroundColor: type === 'logística' ? 'rgba(59,130,246,0.1)' : 'rgba(255,255,255,0.05)' }]}>
       {type === 'logística' ? <Truck color={COLORS.primary} size={20} /> : <Package color="#FFF" size={20} />}
    </View>
    <View style={styles.info}>
       <Text style={styles.itemTitle}>{title}</Text>
       <Text style={styles.itemSub}>{sub}</Text>
    </View>
    <View style={styles.statusBox}>
       <Text style={[styles.statusText, { color: status === 'Em andamento' ? COLORS.primary : '#00C853' }]}>{status}</Text>
       <ChevronRight color="rgba(255,255,255,0.1)" size={16} />
    </View>
  </TouchableOpacity>
);

export default function ActivitiesScreen({ navigation }) {
  const [filter, setFilter] = useState('all');

  const activities = [
    { id: '1', title: 'Betoneira 120L', sub: 'Pedido #LB-1045 • Devolução Sex', status: 'Em andamento', type: 'aluguel' },
    { id: '2', title: 'Rota Salvador-Lauro', sub: 'Pool #P-88 • 3 paradas pendentes', status: 'Em andamento', type: 'logística' },
    { id: '3', title: 'Compactador Sapo', sub: 'Pedido #LB-1042 • Concluído Ontem', status: 'Finalizado', type: 'aluguel' },
  ];

  const filteredData = filter === 'all' ? activities : activities.filter(a => a.type === filter);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Minhas Atividades</Text>
        <TouchableOpacity>
           <Filter color="#FFF" size={20} />
        </TouchableOpacity>
      </View>

      <View style={styles.filterBar}>
         <ActivityFilter title="Tudo" active={filter === 'all'} onPress={() => setFilter('all')} />
         <ActivityFilter title="Locações" active={filter === 'aluguel'} onPress={() => setFilter('aluguel')} />
         <ActivityFilter title="Logística" active={filter === 'logística'} onPress={() => setFilter('logística')} />
      </View>

      <FlatList 
        data={filteredData}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <ActivityItem {...item} />}
        ListEmptyComponent={<Text style={styles.empty}>Nenhuma atividade encontrada.</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', 
    padding: 20, backgroundColor: COLORS.card 
  },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  filterBar: { flexDirection: 'row', paddingHorizontal: 20, marginVertical: 15 },
  filterBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginRight: 10, backgroundColor: COLORS.card },
  activeFilterBtn: { backgroundColor: COLORS.primary },
  filterText: { color: COLORS.textSecondary, fontSize: 12, fontWeight: 'bold' },
  activeFilterText: { color: '#FFF' },
  list: { padding: 20 },
  itemCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, padding: 15, borderRadius: 15, marginBottom: 15 },
  iconBox: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  info: { flex: 1 },
  itemTitle: { color: '#FFF', fontSize: 15, fontWeight: 'bold' },
  itemSub: { color: COLORS.textSecondary, fontSize: 11, marginTop: 4 },
  statusBox: { flexDirection: 'row', alignItems: 'center' },
  statusText: { fontSize: 10, fontWeight: 'bold', marginRight: 5 },
  empty: { color: COLORS.textSecondary, textAlign: 'center', marginTop: 100 }
});
