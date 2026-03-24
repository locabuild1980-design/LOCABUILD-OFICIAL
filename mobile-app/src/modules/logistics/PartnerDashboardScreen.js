import React, { useState } from 'react';
import {
  StyleSheet, Text, View, ScrollView, TouchableOpacity,
  SafeAreaView, StatusBar, Dimensions
} from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { 
  Briefcase, TrendingUp, MapPin, Truck, 
  ChevronRight, Bell, DollarSign, Package,
  Clock, CheckCircle2
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

export default function PartnerDashboardScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('pool'); // pool, active

  const poolOffers = [
    { id: 'OFR_1', equipment: 'Betoneira 400L', distance: '3.2 km', payout: 25.00, route: 'Camaçari -> Lauro de Freitas' },
    { id: 'OFR_2', equipment: 'Andaime Tubular 4m', distance: '1.5 km', payout: 18.00, route: 'Simões Filho -> Camaçari' },
  ];

  const activeDeliveries = [
    { id: 'DEL_1', equipment: 'Martelete Bosch', status: 'Iniciando', eta: '10 min', customer: 'João Silva' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Olá, Raimundo</Text>
          <Text style={styles.subGreeting}>Você está Online e Disponível</Text>
        </View>
        <TouchableOpacity style={styles.notifyBtn}>
          <Bell color="#FFF" size={20} />
          <View style={styles.dot} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Earnings Card */}
        <View style={styles.earningsCard}>
          <View style={styles.earningsInfo}>
            <Text style={styles.earningsLabel}>Seu Saldo Disponível</Text>
            <Text style={styles.earningsValue}>R$ 1.240,50</Text>
            <View style={styles.trendingRow}>
              <TrendingUp color="#4CAF50" size={14} />
              <Text style={styles.trendingText}>+12% que ontem</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.withdrawBtn}>
            <Text style={styles.withdrawBtnText}>Sacar</Text>
          </TouchableOpacity>
        </View>

        {/* Tabs */}
        <View style={styles.tabs}>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'pool' && styles.activeTab]} 
            onPress={() => setActiveTab('pool')}
          >
            <Text style={[styles.tabText, activeTab === 'pool' && styles.activeTabText]}>Pool (Disponível)</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'active' && styles.activeTab]} 
            onPress={() => setActiveTab('active')}
          >
            <Text style={[styles.tabText, activeTab === 'active' && styles.activeTabText]}>Em Andamento</Text>
          </TouchableOpacity>
        </View>

        {/* List Content */}
        {activeTab === 'pool' ? (
          <View>
            <View style={styles.sectionHeader}>
               <Text style={styles.sectionTitle}>Ofertas de Pool Próximas</Text>
               <Package color={COLORS.primary} size={16} />
            </View>
            
            {poolOffers.map((offer) => (
              <TouchableOpacity 
                key={offer.id} 
                style={styles.offerCard}
                onPress={() => Alert.alert('Oferta de Pool', 'Deseja aceitar este frete?')}
              >
                <View style={styles.offerIconBox}>
                  <Truck color={COLORS.primary} size={24} />
                </View>
                <View style={{ flex: 1, marginLeft: 15 }}>
                  <Text style={styles.offerTitle}>{offer.equipment}</Text>
                  <Text style={styles.offerRoute}>{offer.route}</Text>
                  <View style={styles.metaRow}>
                    <MapPin color={COLORS.textSecondary} size={12} />
                    <Text style={styles.metaText}>{offer.distance}</Text>
                  </View>
                </View>
                <View style={styles.payoutBox}>
                  <Text style={styles.payoutLabel}>Ganha</Text>
                  <Text style={styles.payoutValue}>R$ {offer.payout.toFixed(2)}</Text>
                  <ChevronRight color={COLORS.textSecondary} size={16} />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View>
            <View style={styles.sectionHeader}>
               <Text style={styles.sectionTitle}>Suas Entregas Ativas</Text>
               <Clock color={COLORS.primary} size={16} />
            </View>
            
            {activeDeliveries.map((del) => (
              <TouchableOpacity 
                key={del.id} 
                style={styles.activeCard}
                onPress={() => navigation.navigate('Tracking', { orderId: del.id })}
              >
                <View style={styles.activeStatusRow}>
                  <Text style={styles.activeId}>{del.id}</Text>
                  <View style={styles.statusTag}>
                    <Text style={styles.statusTagText}>{del.status}</Text>
                  </View>
                </View>
                <Text style={styles.activeEquip}>{del.equipment}</Text>
                <View style={styles.activeMeta}>
                  <Text style={styles.activeCustomer}>Cliente: {del.customer}</Text>
                  <Text style={styles.activeEta}>ETA: {del.eta}</Text>
                </View>
                <View style={styles.activeBtn}>
                   <Navigation color="#FFF" size={16} />
                   <Text style={styles.activeBtnText}>Abrir Rota de Entrega</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
             <CheckCircle2 color="#4CAF50" size={20} />
             <Text style={styles.statNum}>142</Text>
             <Text style={styles.statLabel}>Entregas</Text>
          </View>
          <View style={styles.statBox}>
             <TrendingUp color={COLORS.primary} size={20} />
             <Text style={styles.statNum}>4.9</Text>
             <Text style={styles.statLabel}>Avaliação</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 20, backgroundColor: COLORS.card,
    borderBottomLeftRadius: 30, borderBottomRightRadius: 30,
  },
  greeting: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  subGreeting: { color: '#4CAF50', fontSize: 13, marginTop: 2, fontWeight: '500' },
  notifyBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.05)', justifyContent: 'center', alignItems: 'center' },
  dot: { position: 'absolute', top: 12, right: 12, width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.primary, borderWidth: 2, borderColor: COLORS.card },

  scroll: { padding: 20 },
  earningsCard: {
    backgroundColor: COLORS.card, borderRadius: 24, padding: 22,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    borderWidth: 1, borderColor: 'rgba(255,107,0,0.15)', marginBottom: 25,
  },
  earningsLabel: { color: COLORS.textSecondary, fontSize: 13 },
  earningsValue: { color: '#FFF', fontSize: 26, fontWeight: 'bold', marginVertical: 5 },
  trendingRow: { flexDirection: 'row', alignItems: 'center' },
  trendingText: { color: '#4CAF50', fontSize: 11, marginLeft: 5, fontWeight: '600' },
  withdrawBtn: { backgroundColor: COLORS.primary, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 12 },
  withdrawBtnText: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },

  tabs: { flexDirection: 'row', backgroundColor: COLORS.card, borderRadius: 16, padding: 6, marginBottom: 25 },
  tab: { flex: 1, paddingVertical: 12, alignItems: 'center', borderRadius: 12 },
  activeTab: { backgroundColor: 'rgba(255,107,0,0.1)' },
  tabText: { color: COLORS.textSecondary, fontWeight: 'bold', fontSize: 13 },
  activeTabText: { color: COLORS.primary },

  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15, paddingHorizontal: 5 },
  sectionTitle: { color: '#FFF', fontSize: 15, fontWeight: 'bold' },

  offerCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card,
    borderRadius: 20, padding: 18, marginBottom: 15,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)',
  },
  offerIconBox: { width: 50, height: 50, borderRadius: 15, backgroundColor: 'rgba(255,107,0,0.08)', justifyContent: 'center', alignItems: 'center' },
  offerTitle: { color: '#FFF', fontSize: 15, fontWeight: 'bold' },
  offerRoute: { color: COLORS.textSecondary, fontSize: 11, marginTop: 4 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  metaText: { color: COLORS.textSecondary, fontSize: 11, marginLeft: 5 },
  payoutBox: { alignItems: 'flex-end' },
  payoutLabel: { color: COLORS.textSecondary, fontSize: 10 },
  payoutValue: { color: COLORS.primary, fontSize: 16, fontWeight: '900', marginVertical: 2 },

  activeCard: {
    backgroundColor: COLORS.card, borderRadius: 20, padding: 20, marginBottom: 15,
    borderWidth: 1, borderColor: 'rgba(255,107,0,0.2)',
  },
  activeStatusRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  activeId: { color: COLORS.textSecondary, fontSize: 11, fontWeight: 'bold' },
  statusTag: { backgroundColor: 'rgba(255,107,0,0.15)', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  statusTagText: { color: COLORS.primary, fontSize: 9, fontWeight: 'bold' },
  activeEquip: { color: '#FFF', fontSize: 17, fontWeight: 'bold', marginBottom: 10 },
  activeMeta: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  activeCustomer: { color: COLORS.textSecondary, fontSize: 12 },
  activeEta: { color: COLORS.primary, fontSize: 12, fontWeight: 'bold' },
  activeBtn: { backgroundColor: COLORS.primary, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 12, borderRadius: 12 },
  activeBtnText: { color: '#FFF', fontSize: 14, fontWeight: 'bold', marginLeft: 8 },

  statsContainer: { flexDirection: 'row', justifyContent: 'space-between' },
  statBox: { flex: 1, backgroundColor: COLORS.card, borderRadius: 20, padding: 20, alignItems: 'center', marginRight: activeTab === 'pool' ? 10 : 0 },
  statNum: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginVertical: 4 },
  statLabel: { color: COLORS.textSecondary, fontSize: 11 },
});
