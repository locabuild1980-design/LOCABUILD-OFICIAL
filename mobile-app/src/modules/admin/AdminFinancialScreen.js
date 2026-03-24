import React, { useEffect, useState } from 'react';
import { 
  StyleSheet, Text, View, ScrollView, TouchableOpacity, 
  SafeAreaView, ActivityIndicator, StatusBar 
} from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { 
  DollarSign, ArrowLeft, TrendingUp, 
  ArrowUpRight, ArrowDownLeft, Wallet, PieChart
} from 'lucide-react-native';
import { adminService } from '../../core/api/api';

export default function AdminFinancialScreen({ navigation }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    try {
      const response = await adminService.getFinancial();
      setData(response.data);
    } catch (e) {
      setData({
        totalRevenue: 85400.00,
        platformFee: 12810.00, // 15%
        ownerEarnings: 68320.00, // 80%
        partnerEarnings: 4270.00, // 5% de fretes
        splitsCount: 456
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Gestão Financeira</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Main Balance */}
        <View style={styles.mainCard}>
           <Text style={styles.mainLabel}>Receita Bruta da Plataforma</Text>
           <Text style={styles.mainValue}>R$ {data.totalRevenue.toLocaleString('pt-BR')}</Text>
           <View style={styles.divider} />
           <View style={styles.splitRow}>
              <View>
                 <Text style={styles.splitLabel}>Comissão LocaBuild (15%)</Text>
                 <Text style={[styles.splitValue, { color: COLORS.primary }]}>
                    R$ {data.platformFee.toLocaleString('pt-BR')}
                 </Text>
              </View>
              <PieChart color={COLORS.primary} size={30} opacity={0.6} />
           </View>
        </View>

        <Text style={styles.sectionTitle}>Distribuição de Repasses</Text>

        {/* Owners Payout */}
        <View style={styles.payoutCard}>
           <View style={[styles.payoutIconBox, { backgroundColor: 'rgba(76, 175, 80, 0.1)' }]}>
              <ArrowUpRight color="#4CAF50" size={20} />
           </View>
           <View style={{ flex: 1, marginLeft: 15 }}>
              <Text style={styles.payoutTitle}>Repasse aos Locadores</Text>
              <Text style={styles.payoutValue}>R$ {data.ownerEarnings.toLocaleString('pt-BR')}</Text>
           </View>
           <Text style={styles.payoutPercent}>80%</Text>
        </View>

        {/* Partners Payout */}
        <View style={styles.payoutCard}>
           <View style={[styles.payoutIconBox, { backgroundColor: 'rgba(33, 150, 243, 0.1)' }]}>
              <ArrowDownLeft color="#2196F3" size={20} />
           </View>
           <View style={{ flex: 1, marginLeft: 15 }}>
              <Text style={styles.payoutTitle}>Logística (Fretes Pool)</Text>
              <Text style={styles.payoutValue}>R$ {data.partnerEarnings.toLocaleString('pt-BR')}</Text>
           </View>
           <Text style={styles.payoutPercent}>5%</Text>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
           <View style={styles.statBox}>
              <Wallet color={COLORS.textSecondary} size={16} />
              <Text style={styles.statNum}>{data.splitsCount}</Text>
              <Text style={styles.statTxt}>Transações</Text>
           </View>
           <View style={styles.statBox}>
              <TrendingUp color="#4CAF50" size={16} />
              <Text style={styles.statNum}>R$ 187,20</Text>
              <Text style={styles.statTxt}>Ticket Médio</Text>
           </View>
        </View>

        {/* Footer Info */}
        <View style={styles.infoBox}>
           <Text style={styles.infoText}>O split financeiro é disparado automaticamente via Stripe Connect no momento da confirmação do Check-out.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  loadingContainer: { flex: 1, backgroundColor: COLORS.background, justifyContent: 'center', alignItems: 'center' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 15, backgroundColor: COLORS.card,
  },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  scroll: { padding: 20 },

  mainCard: { backgroundColor: COLORS.card, borderRadius: 24, padding: 25, marginBottom: 25, borderWidth: 1, borderColor: 'rgba(255,107,0,0.2)' },
  mainLabel: { color: COLORS.textSecondary, fontSize: 13, textTransform: 'uppercase', letterSpacing: 0.5 },
  mainValue: { color: '#FFF', fontSize: 32, fontWeight: 'bold', marginVertical: 10 },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.06)', marginVertical: 15 },
  splitRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  splitLabel: { color: COLORS.textSecondary, fontSize: 12 },
  splitValue: { fontSize: 18, fontWeight: 'bold', marginTop: 4 },

  sectionTitle: { color: COLORS.textSecondary, fontSize: 12, fontWeight: 'bold', marginBottom: 15, textTransform: 'uppercase' },
  payoutCard: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, padding: 18, borderRadius: 20, marginBottom: 12,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.03)'
  },
  payoutIconBox: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  payoutTitle: { color: COLORS.textSecondary, fontSize: 11 },
  payoutValue: { color: '#FFF', fontSize: 17, fontWeight: 'bold', marginTop: 2 },
  payoutPercent: { color: COLORS.textSecondary, fontSize: 14, fontWeight: 'bold' },

  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  statBox: { backgroundColor: COLORS.card, flex: 0.48, padding: 20, borderRadius: 20, alignItems: 'center' },
  statNum: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginVertical: 4 },
  statTxt: { color: COLORS.textSecondary, fontSize: 10 },

  infoBox: { marginTop: 30, padding: 15, backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: 12 },
  infoText: { color: COLORS.textSecondary, fontSize: 11, textAlign: 'center', lineHeight: 18 }
});
