import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { ArrowLeft, Wallet, TrendingUp, Download, PieChart, CreditCard, ShieldCheck } from 'lucide-react-native';

const FinBox = ({ label, value, trend, color }) => (
  <View style={styles.finItem}>
    <Text style={styles.finLabel}>{label}</Text>
    <Text style={[styles.finValue, { color: color || '#FFF' }]}>{value}</Text>
    {trend && (
      <View style={styles.trendRow}>
        <TrendingUp size={12} color="#00C853" />
        <Text style={styles.trendText}>+{trend}% este mês</Text>
      </View>
    )}
  </View>
);

export default function AdminFinancialDashboard({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Gestão Financeira</Text>
        <TouchableOpacity>
           <Download color="#FFF" size={20} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.grid}>
          <FinBox label="CAUÇÕES RETIDAS" value="R$ 12.400" color="#FFC107" trend="5" />
          <FinBox label="COMISSÕES (ESTE MÊS)" value="R$ 18.675" color={COLORS.primary} trend="12" />
        </View>

        <Text style={styles.sectionTitle}>Gestão de Cauções</Text>
        <View style={styles.escrowList}>
          <View style={styles.escrowCard}>
            <View>
              <Text style={styles.escrowOrder}>PEDIDO #LB-1045</Text>
              <Text style={styles.escrowVal}>R$ 500,00</Text>
            </View>
            <TouchableOpacity style={styles.releaseBtn}>
              <ShieldCheck color="#FFF" size={16} />
              <Text style={styles.releaseBtnText}>Liberar</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={[styles.sectionTitle, { marginTop: 25 }]}>Ações Financeiras</Text>
        <TouchableOpacity style={styles.actionBtn}>
          <ShieldCheck color={COLORS.primary} size={20} />
          <Text style={styles.actionBtnText}>Liberar Cauções em Lote</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn}>
          <CreditCard color={COLORS.primary} size={20} />
          <Text style={styles.actionBtnText}>Gerenciar Repasses (Split)</Text>
        </TouchableOpacity>

        <View style={styles.chartMock}>
          <PieChart color="rgba(255,255,255,0.1)" size={100} />
          <Text style={styles.chartText}>Gráfico de Distribuição de Receita</Text>
        </View>
        <View style={{ height: 40 }} />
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
  mainBalance: { backgroundColor: COLORS.card, padding: 30, borderRadius: SIZES.radius, marginBottom: 25, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 10 },
  balanceLabel: { color: COLORS.textSecondary, fontSize: 10, fontWeight: 'bold', letterSpacing: 1 },
  balanceValue: { color: '#FFF', fontSize: 32, fontWeight: 'bold', marginVertical: 10 },
  splitRow: { flexDirection: 'row', alignItems: 'center', marginTop: 20, paddingTop: 20, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)' },
  splitItem: { flex: 1 },
  splitVal: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },
  splitLabel: { color: COLORS.textSecondary, fontSize: 9, marginTop: 4 },
  splitDivider: { width: 1, height: 30, backgroundColor: 'rgba(255,255,255,0.1)', marginHorizontal: 15 },
  grid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 },
  finItem: { backgroundColor: COLORS.card, padding: 20, borderRadius: 15, width: '48%' },
  finLabel: { color: COLORS.textSecondary, fontSize: 9, fontWeight: 'bold', marginBottom: 8 },
  finValue: { fontSize: 18, fontWeight: 'bold' },
  trendRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  trendText: { color: '#00C853', fontSize: 10, marginLeft: 5, fontWeight: 'bold' },
  sectionTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 20 },
  actionBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, padding: 20, borderRadius: SIZES.radius, marginBottom: 15 },
  actionBtnText: { color: '#FFF', fontSize: 14, fontWeight: 'bold', marginLeft: 15 },
  chartMock: { backgroundColor: COLORS.card, padding: 40, borderRadius: SIZES.radius, alignItems: 'center', justifyContent: 'center', marginTop: 10 },
  chartText: { color: COLORS.textSecondary, fontSize: 12, marginTop: 15 },
  escrowList: { marginBottom: 10 },
  escrowCard: { backgroundColor: COLORS.card, padding: 20, borderRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderLeftWidth: 4, borderLeftColor: '#FFC107' },
  escrowOrder: { color: COLORS.textSecondary, fontSize: 10, fontWeight: 'bold' },
  escrowVal: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginTop: 4 },
  releaseBtn: { backgroundColor: COLORS.primary, paddingHorizontal: 15, paddingVertical: 10, borderRadius: 10, flexDirection: 'row', alignItems: 'center' },
  releaseBtnText: { color: '#FFF', fontSize: 12, fontWeight: 'bold', marginLeft: 8 }
});
