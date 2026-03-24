import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, FlatList, Image } from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { ArrowLeft, User, Truck, ShieldCheck, ShieldAlert, Search, Filter, MoreVertical } from 'lucide-react-native';

const TabButton = ({ title, active, onPress }) => (
  <TouchableOpacity 
    style={[styles.tab, active && styles.activeTab]} 
    onPress={onPress}
  >
    <Text style={[styles.tabText, active && styles.activeTabText]}>{title}</Text>
  </TouchableOpacity>
);

const UserItem = ({ name, role, status, orders }) => (
  <View style={styles.itemCard}>
    <View style={styles.itemAvatar}>
       <User color={COLORS.textSecondary} size={20} />
    </View>
    <View style={styles.itemInfo}>
       <Text style={styles.itemName}>{name}</Text>
       <Text style={styles.itemSub}>{role} • Score: A+</Text>
    </View>
    <View style={[styles.statusBadge, { backgroundColor: status === 'Ativo' ? 'rgba(0,200,83,0.1)' : 'rgba(255,193,7,0.1)' }]}>
       <Text style={[styles.statusText, { color: status === 'Ativo' ? '#00C853' : '#FFC107' }]}>{status}</Text>
    </View>
    <TouchableOpacity style={styles.moreBtn}>
       <MoreVertical color={COLORS.textSecondary} size={18} />
    </TouchableOpacity>
  </View>
);

const VehicleItem = ({ model, plate, owner, status }) => (
  <View style={styles.itemCard}>
    <View style={[styles.itemAvatar, { backgroundColor: 'rgba(59,130,246,0.1)' }]}>
       <Truck color={COLORS.primary} size={20} />
    </View>
    <View style={styles.itemInfo}>
       <Text style={styles.itemName}>{model}</Text>
       <Text style={styles.itemSub}>{plate} • {owner}</Text>
    </View>
    <View style={[styles.statusBadge, { backgroundColor: status === 'Aprovado' ? 'rgba(0,200,83,0.1)' : 'rgba(59,130,246,0.1)' }]}>
       <Text style={[styles.statusText, { color: status === 'Aprovado' ? '#00C853' : COLORS.primary }]}>{status}</Text>
    </View>
    <TouchableOpacity style={styles.moreBtn}>
       <MoreVertical color={COLORS.textSecondary} size={18} />
    </TouchableOpacity>
  </View>
);

export default function AdminUserManagementScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('users');

  const users = [
    { id: '1', name: 'Ricardo Santos', role: 'Locador', status: 'Ativo', orders: 12 },
    { id: '2', name: 'Construtora Vale', role: 'Locatário', status: 'Ativo', orders: 45 },
    { id: '3', name: 'Marcos Log', role: 'Parceiro', status: 'Pendente', orders: 0 },
  ];

  const vehicles = [
     { id: '1', model: 'Fiat Fiorino 2022', plate: 'ABC-1234', owner: 'Marcos Log', status: 'Aprovado' },
     { id: '2', model: 'VW Delivery 9.170', plate: 'LOC-4050', owner: 'Logix S.A', status: 'Pendente' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <ArrowLeft color="#FFF" size={24} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Gestão de Ativos</Text>
          <TouchableOpacity>
             <Search color="#FFF" size={20} />
          </TouchableOpacity>
        </View>

        <View style={styles.tabContainer}>
           <TabButton 
             title="Usuários" 
             active={activeTab === 'users'} 
             onPress={() => setActiveTab('users')} 
           />
           <TabButton 
             title="Veículos" 
             active={activeTab === 'vehicles'} 
             onPress={() => setActiveTab('vehicles')} 
           />
        </View>
      </View>

      <FlatList 
        data={activeTab === 'users' ? users : vehicles}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => activeTab === 'users' ? <UserItem {...item} /> : <VehicleItem {...item} />}
        ListEmptyComponent={<Text style={styles.empty}>Nenhum registro encontrado.</Text>}
      />

      <View style={styles.footer}>
         <View style={styles.statsCard}>
            <ShieldCheck color="#00C853" size={20} />
            <Text style={styles.statsText}>98% dos ativos validados</Text>
         </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { backgroundColor: COLORS.card, paddingBottom: 10 },
  headerTop: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', 
    padding: 20 
  },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  tabContainer: { flexDirection: 'row', paddingHorizontal: 20, marginTop: 10 },
  tab: { marginRight: 25, paddingBottom: 12, borderBottomWidth: 2, borderBottomColor: 'transparent' },
  activeTab: { borderBottomColor: COLORS.primary },
  tabText: { color: COLORS.textSecondary, fontSize: 14, fontWeight: 'bold' },
  activeTabText: { color: COLORS.primary },
  list: { padding: 20 },
  itemCard: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, 
    padding: 15, borderRadius: 12, marginBottom: 12 
  },
  itemAvatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.05)', alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  itemInfo: { flex: 1 },
  itemName: { color: '#FFF', fontSize: 15, fontWeight: 'bold' },
  itemSub: { color: COLORS.textSecondary, fontSize: 12, marginTop: 2 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, marginRight: 10 },
  statusText: { fontSize: 10, fontWeight: 'bold' },
  moreBtn: { padding: 5 },
  empty: { color: COLORS.textSecondary, textAlign: 'center', marginTop: 100, fontSize: 14 },
  footer: { padding: 20, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)' },
  statsCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  statsText: { color: COLORS.textSecondary, fontSize: 12, marginLeft: 10, fontWeight: 'bold' }
});
