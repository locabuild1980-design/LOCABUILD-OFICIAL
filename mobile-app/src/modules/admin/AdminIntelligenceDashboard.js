import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { ArrowLeft, BarChart3, TrendingUp, Users, Map, Clock, Rocket } from 'lucide-react-native';

const GrowthMetric = ({ label, value, change }) => (
  <View style={styles.growthItem}>
     <View style={styles.growthRow}>
        <Text style={styles.growthValue}>{value}</Text>
        <View style={styles.changeBadge}>
           <Text style={styles.changeText}>+{change}%</Text>
        </View>
     </View>
     <Text style={styles.growthLabel}>{label}</Text>
  </View>
);

export default function AdminIntelligenceDashboard({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Inteligência de Negócio</Text>
        <TouchableOpacity>
           <BarChart3 color="#FFF" size={20} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.hero}>
           <Rocket color={COLORS.primary} size={40} />
           <Text style={styles.heroTitle}>Performance LocaBuild</Text>
           <Text style={styles.heroSub}>Resumo executivo de tração e métricas de eficiência.</Text>
        </View>

        <View style={styles.grid}>
           <GrowthMetric label="NOVOS USUÁRIOS" value="1.240" change="12" />
           <GrowthMetric label="TOTAL KM RODADOS" value="24.5k" change="45" />
           <GrowthMetric label="MÉDIA DIAS LOCAÇÃO" value="4.8" change="8" />
           <GrowthMetric label="CAC MÉDIO" value="R$ 12" change="-15" />
        </View>

        <View style={styles.heatmapMock}>
           <Map color="rgba(255,111,0,0.2)" size={60} />
           <Text style={styles.heatmapTitle}>Zonas de Calor - Salvador & RMS</Text>
           <Text style={styles.heatmapSub}>Lauro de Freitas lidera com 42% das locações ativas.</Text>
        </View>

        <Text style={styles.sectionTitle}>Próximas Metas</Text>
        <View style={styles.goalCard}>
           <View style={styles.goalHeader}>
              <Text style={styles.goalTitle}>Meta Faturamento Mensal</Text>
              <Text style={styles.goalPercent}>85%</Text>
           </View>
           <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '85%' }]} />
           </View>
           <Text style={styles.goalMeta}>R$ 124.5k / R$ 150.0k</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', 
    padding: 20, backgroundColor: COLORS.card 
  },
  headerTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  scroll: { padding: 25 },
  hero: { alignItems: 'center', marginBottom: 35 },
  heroTitle: { color: '#FFF', fontSize: 22, fontWeight: 'bold', marginTop: 15 },
  heroSub: { color: COLORS.textSecondary, textAlign: 'center', marginTop: 8, fontSize: 13 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  growthItem: { backgroundColor: COLORS.card, padding: 20, borderRadius: 15, width: '48%', marginBottom: 15 },
  growthRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  growthValue: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  changeBadge: { backgroundColor: 'rgba(0,200,83,0.1)', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  changeText: { color: '#00C853', fontSize: 10, fontWeight: 'bold' },
  growthLabel: { color: COLORS.textSecondary, fontSize: 10, fontWeight: 'bold' },
  heatmapMock: { backgroundColor: COLORS.card, padding: 30, borderRadius: SIZES.radius, alignItems: 'center', marginVertical: 20 },
  heatmapTitle: { color: '#FFF', fontSize: 15, fontWeight: 'bold', marginTop: 15 },
  heatmapSub: { color: COLORS.textSecondary, fontSize: 12, marginTop: 5, textAlign: 'center' },
  sectionTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 20, marginTop: 15 },
  goalCard: { backgroundColor: COLORS.card, padding: 20, borderRadius: SIZES.radius },
  goalHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  goalTitle: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },
  goalPercent: { color: COLORS.primary, fontSize: 14, fontWeight: 'bold' },
  progressBar: { height: 8, backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: COLORS.primary },
  goalMeta: { color: COLORS.textSecondary, fontSize: 11, marginTop: 10, alignSelf: 'flex-end' }
});
