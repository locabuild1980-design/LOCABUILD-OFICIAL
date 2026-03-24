import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SIZES, SPACING, FONT_SIZE } from '../constants/theme';
import { ArrowLeft, CreditCard, Plus, ArrowUpRight, ArrowDownLeft, History, PieChart, Shield } from 'lucide-react-native';

export default function WalletScreen({ navigation }) {
  const transactions = []; // Futuramente virá do Firestore

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Minha Carteira</Text>
        <TouchableOpacity style={styles.headerAction}>
          <Shield color={COLORS.primary} size={20} />
        </TouchableOpacity>
      </View>
      
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Card de Saldo Premium */}
        <View style={styles.balanceCard}>
          <View style={styles.balanceHeader}>
            <Text style={styles.balanceLabel}>Saldo de Locações</Text>
            <PieChart color="rgba(255,255,255,0.6)" size={20} />
          </View>
          <Text style={styles.balanceValue}>R$ 0,00</Text>
          <Text style={styles.balanceSub}>Disponível para saque em 24h</Text>
          
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.actionButton}>
              <View style={[styles.iconCircle, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
                <Plus color="#FFF" size={20} />
              </View>
              <Text style={styles.actionText}>Adicionar</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton}>
              <View style={[styles.iconCircle, { backgroundColor: 'rgba(255,106,5,0.4)' }]}>
                <ArrowUpRight color="#FFF" size={20} />
              </View>
              <Text style={styles.actionText}>Sacar</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton}>
              <View style={[styles.iconCircle, { backgroundColor: 'rgba(76,175,80,0.3)' }]}>
                <History color="#FFF" size={20} />
              </View>
              <Text style={styles.actionText}>Extrato</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Estatísticas Rápidas */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <ArrowDownLeft color="#4CAF50" size={16} />
            <View>
              <Text style={styles.statLabel}>Entradas</Text>
              <Text style={styles.statValue}>R$ 0,00</Text>
            </View>
          </View>
          <View style={styles.statBox}>
            <ArrowUpRight color="#FF4444" size={16} />
            <View>
              <Text style={styles.statLabel}>Saídas</Text>
              <Text style={styles.statValue}>R$ 0,00</Text>
            </View>
          </View>
        </View>

        <View style={styles.historyHeader}>
          <Text style={styles.sectionTitle}>Histórico de Movimentação</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>Ver tudo</Text>
          </TouchableOpacity>
        </View>

        {transactions.length === 0 ? (
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIconCircle}>
              <CreditCard color={COLORS.textSecondary} size={32} />
            </View>
            <Text style={styles.emptyTitle}>Tudo limpo por aqui</Text>
            <Text style={styles.emptyText}>Suas transações de locação aparecerão aqui assim que você começar a faturar.</Text>
          </View>
        ) : (
          <View style={styles.historyList}>
            {/* Mapeamento de transações reais aqui no futuro */}
          </View>
        )}

        <View style={styles.securityTip}>
          <Shield color={COLORS.primary} size={16} />
          <Text style={styles.securityText}>Seu saldo é protegido pela Garantia LocaBuild.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: COLORS.card
  },
  backButton: { padding: 5 },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  headerAction: { padding: 5 },
  content: { padding: 20 },
  balanceCard: {
    backgroundColor: COLORS.card,
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    marginBottom: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  balanceHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  balanceLabel: { color: COLORS.textSecondary, fontSize: 13, fontWeight: '500' },
  balanceValue: { color: '#FFF', fontSize: 36, fontWeight: 'bold', marginBottom: 5 },
  balanceSub: { color: 'rgba(255,255,255,0.4)', fontSize: 11 },
  actionRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 30 },
  actionButton: { alignItems: 'center', flex: 1 },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionText: { color: '#FFF', fontSize: 12, fontWeight: '500' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 },
  statBox: {
    flex: 0.48,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 16,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  statLabel: { color: COLORS.textSecondary, fontSize: 11 },
  statValue: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },
  historyHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  sectionTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  seeAll: { color: COLORS.primary, fontSize: 12, fontWeight: '600' },
  emptyContainer: { 
    backgroundColor: 'rgba(255,255,255,0.02)', 
    padding: 40, 
    borderRadius: 24, 
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    borderStyle: 'dashed',
  },
  emptyIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  emptyTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
  emptyText: { color: COLORS.textSecondary, fontSize: 13, textAlign: 'center', lineHeight: 20 },
  securityTip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
    gap: 8,
    opacity: 0.6,
  },
  securityText: { color: COLORS.textSecondary, fontSize: 11 },
});
