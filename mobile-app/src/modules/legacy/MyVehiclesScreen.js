import React from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { ArrowLeft, Plus, Car, Clock } from 'lucide-react-native';

const INITIAL_VEHICLES = [
  { id: '1', brandModel: 'Ford Cargo 2018', plate: 'BRA2E19', status: 'active' },
  { id: '2', brandModel: 'VW Delivery 9.170', plate: 'ABC1234', status: 'pending_review' },
];

export default function MyVehiclesScreen({ navigation }) {
  const renderItem = ({ item }) => (
    <View style={styles.vehicleCard}>
      <View style={styles.vehicleInfo}>
        <Car color={COLORS.primary} size={24} />
        <View style={styles.textContainer}>
          <Text style={styles.brandText}>{item.brandModel}</Text>
          <Text style={styles.plateText}>{item.plate}</Text>
        </View>
      </View>
      <View style={[styles.statusBadge, { backgroundColor: item.status === 'active' ? 'rgba(76, 175, 80, 0.1)' : 'rgba(255, 193, 7, 0.1)' }]}>
        {item.status === 'pending_review' && <Clock color="#FFC107" size={12} style={{ marginRight: 4 }} />}
        <Text style={[styles.statusText, { color: item.status === 'active' ? '#4CAF50' : '#FFC107' }]}>
          {item.status === 'active' ? 'Ativo' : 'Em análise'}
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFFFFF" size={28} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Meus Veículos</Text>
        <View style={{ width: 28 }} />
      </View>

      <FlatList 
        data={INITIAL_VEHICLES}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Car color={COLORS.textSecondary} size={64} />
            <Text style={styles.emptyText}>Você ainda não possui veículos cadastrados.</Text>
          </View>
        }
      />

      <TouchableOpacity 
        style={styles.fab}
        onPress={() => navigation.navigate('VehicleRegistration')}
      >
        <Plus color="#FFFFFF" size={32} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  listContent: {
    padding: 20,
  },
  vehicleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
    padding: 20,
    marginBottom: 15,
  },
  vehicleInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  textContainer: {
    marginLeft: 15,
  },
  brandText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  plateText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 100,
  },
  emptyText: {
    color: COLORS.textSecondary,
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
    paddingHorizontal: 40,
  },
  fab: {
    position: 'absolute',
    right: 30,
    bottom: 30,
    backgroundColor: COLORS.primary,
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
});
