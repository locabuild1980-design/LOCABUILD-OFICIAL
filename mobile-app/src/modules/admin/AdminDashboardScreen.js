import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { LayoutDashboard, Truck, Wallet, BarChart3, Users, Settings, ChevronRight, Activity } from 'lucide-react-native';

const DashboardCard = ({ title, subtitle, icon: Icon, color, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={onPress}>
    <View style={[styles.iconBox, { backgroundColor: `${color}15` }]}>
      <Icon size={24} color={color} />
    </View>
    <View style={styles.cardInfo}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardSubtitle}>{subtitle}</Text>
    </View>
    <ChevronRight color="rgba(255,255,255,0.1)" size={20} />
  </TouchableOpacity>
);

export default function AdminDashboardScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerSub}>PAINEL DE CONTROLE</Text>
          <Text style={styles.headerTitle}>LocaBuild Admin</Text>
        </View>
        <TouchableOpacity style={styles.profileBtn}>
          <Settings color="#FFF" size={20} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.sectionTitle}>Visões Estratégicas</Text>
        
        <DashboardCard 
          title="Dashboard Operacional"
          subtitle="Controle de locações, logística e riscos"
          icon={Truck}
          color="#00C853" // Green
          onPress={() => navigation.navigate('AdminRentals')}
        />

        <DashboardCard 
          title="Dashboard Financeiro"
          subtitle="Pagamentos, comissões e cauções"
          icon={Wallet}
          color="#FFC107" // Amber
          onPress={() => navigation.navigate('AdminFinancial')} 
        />

        <DashboardCard 
          title="Dashboard de Inteligência"
          subtitle="Métricas de faturamento e crescimento"
          icon={BarChart3}
          color={COLORS.primary}
          onPress={() => navigation.navigate('AdminIntelligence')}
        />

        <Text style={[styles.sectionTitle, { marginTop: 30 }]}>Gestão de Ativos</Text>
        
        <View style={styles.grid}>
          <TouchableOpacity style={styles.gridItem} onPress={() => navigation.navigate('AdminRentals')}>
             <TrendingUp size={20} color="#FFF" />
             <Text style={styles.gridItemText}>Operacional</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.gridItem} onPress={() => navigation.navigate('AdminUserManagement')}>
             <Activity size={20} color="#FFF" />
             <Text style={styles.gridItemText}>Veículos</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.gridItem}>
             <LayoutDashboard size={20} color="#FFF" />
             <Text style={styles.gridItemText}>Equipamentos</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.summaryBox}>
           <Text style={styles.summaryTitle}>Status da Plataforma</Text>
           <View style={styles.statusRow}>
             <View style={styles.statusItem}>
                <Text style={styles.statusNum}>124</Text>
                <Text style={styles.statusLabel}>Online</Text>
             </View>
             <View style={styles.statusDivider} />
             <View style={styles.statusItem}>
                <Text style={styles.statusNum}>12</Text>
                <Text style={styles.statusLabel}>Alertas</Text>
             </View>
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
    padding: 25, backgroundColor: COLORS.card, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)'
  },
  headerSub: { color: COLORS.textSecondary, fontSize: 10, fontWeight: 'bold', letterSpacing: 1 },
  headerTitle: { color: '#FFF', fontSize: 20, fontWeight: 'bold', marginTop: 2 },
  profileBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.05)', alignItems: 'center', justifyContent: 'center' },
  scroll: { padding: 25 },
  sectionTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 20 },
  card: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, 
    padding: 20, borderRadius: SIZES.radius, marginBottom: 15 
  },
  iconBox: { width: 50, height: 50, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  cardInfo: { flex: 1 },
  cardTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  cardSubtitle: { color: COLORS.textSecondary, fontSize: 12, marginTop: 4 },
  grid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  gridItem: { 
    width: '31%', backgroundColor: COLORS.card, paddingVertical: 20, 
    borderRadius: SIZES.radius, alignItems: 'center' 
  },
  gridItemText: { color: '#FFF', fontSize: 11, marginTop: 10, fontWeight: 'bold' },
  summaryBox: { backgroundColor: COLORS.primary, padding: 25, borderRadius: SIZES.radius, marginTop: 15, elevation: 5 },
  summaryTitle: { color: '#FFF', fontSize: 14, fontWeight: 'bold', opacity: 0.8, marginBottom: 15 },
  statusRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around' },
  statusItem: { alignItems: 'center' },
  statusNum: { color: '#FFF', fontSize: 32, fontWeight: 'bold' },
  statusLabel: { color: '#FFF', fontSize: 12, opacity: 0.8 },
  statusDivider: { width: 1, height: 40, backgroundColor: 'rgba(255,255,255,0.2)' }
});
