import React, { useEffect, useState } from 'react';
import { 
  StyleSheet, Text, View, FlatList, TouchableOpacity, 
  SafeAreaView, ActivityIndicator, StatusBar 
} from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { 
  ArrowLeft, Search, Filter, Briefcase, 
  ChevronRight, Calendar, MapPin, CheckCircle2 
} from 'lucide-react-native';
import { adminService } from '../../core/api/api';

export default function AdminRentalsScreen({ navigation }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    try {
      const response = await adminService.getRentals();
      setData(response.data);
    } catch (e) {
      setData([
        { id: 17648, equipment: 'Betoneira 400L', total: 320.00, status: 'Em Uso', date: '13 Abr 2026', customer: 'Carlos Souza' },
        { id: 17649, equipment: 'Andaimes Tubulares', total: 150.00, status: 'Aguardando Retirada', date: '14 Abr 2026', customer: 'Marcos Lima' },
        { id: 17650, equipment: 'Martelete Bosch', total: 85.00, status: 'Finalizado', date: '12 Abr 2026', customer: 'Ana Clara' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Em Uso': return '#3B82F6';
      case 'Finalizado': return '#4CAF50';
      case 'Aguardando Retirada': return COLORS.primary;
      default: return COLORS.textSecondary;
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.orderId}># {item.id}</Text>
        <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(item.status)}15` }]}>
          <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>{item.status}</Text>
        </View>
      </View>
      
      <Text style={styles.equipName}>{item.equipment}</Text>
      
      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <Calendar color={COLORS.textSecondary} size={14} />
          <Text style={styles.metaText}>{item.date}</Text>
        </View>
        <View style={styles.metaItem}>
          <Text style={[styles.metaText, { fontWeight: 'bold', color: '#FFF' }]}>
            R$ {item.total.toFixed(2)}
          </Text>
        </View>
      </View>

      <View style={styles.divider} />
      
      <View style={styles.customerRow}>
         <View style={styles.customerAvatar} />
         <Text style={styles.customerName}>Cliente: {item.customer}</Text>
         <ChevronRight color={COLORS.textSecondary} size={16} />
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Lista de Aluguéis</Text>
        <TouchableOpacity>
          <Search color="#FFF" size={20} />
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={<Text style={styles.empty}>Nenhum pedido encontrado.</Text>}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 15, backgroundColor: COLORS.card,
  },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  list: { padding: 20 },
  
  card: { backgroundColor: COLORS.card, borderRadius: 20, padding: 18, marginBottom: 15, borderWidth: 1, borderColor: 'rgba(255,255,255,0.04)' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  orderId: { color: COLORS.textSecondary, fontSize: 11, fontWeight: 'bold' },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  statusText: { fontSize: 10, fontWeight: 'bold' },
  
  equipName: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 12 },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  metaItem: { flexDirection: 'row', alignItems: 'center' },
  metaText: { color: COLORS.textSecondary, fontSize: 12, marginLeft: 6 },
  
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.06)', marginVertical: 15 },
  customerRow: { flexDirection: 'row', alignItems: 'center' },
  customerAvatar: { width: 24, height: 24, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.1)', marginRight: 10 },
  customerName: { color: COLORS.textSecondary, fontSize: 13, flex: 1 },
  empty: { color: COLORS.textSecondary, textAlign: 'center', marginTop: 100 }
});
