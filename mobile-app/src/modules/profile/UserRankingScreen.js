import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { ArrowLeft, Star, ShieldAlert, CheckCircle, TrendingUp, AlertTriangle } from 'lucide-react-native';

const ScoreCard = ({ label, value, color, description }) => (
  <View style={styles.scoreCard}>
    <View style={styles.scoreRow}>
      <Text style={styles.scoreLabel}>{label}</Text>
      <Text style={[styles.scoreValue, { color }]}>{value}</Text>
    </View>
    <Text style={styles.scoreDesc}>{description}</Text>
  </View>
);

export default function UserRankingScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Sua Reputação</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.hero}>
          <View style={styles.mainScoreCircle}>
             <Text style={styles.scoreLetter}>A+</Text>
             <Text style={styles.scoreSub}>Excelente</Text>
          </View>
          <Text style={styles.heroTitle}>Ricardo Santos</Text>
          <View style={styles.ratingRow}>
             <Star color="#FFC107" size={16} fill="#FFC107" />
             <Text style={styles.ratingText}>4.9 (12 avaliações)</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Análise de Risco</Text>
        <ScoreCard 
          label="Confiabilidade Financeira" 
          value="98/100" 
          color="#00C853"
          description="Pagamentos e cauções liquidados sempre no prazo."
        />
        <ScoreCard 
          label="Cuidado com Equipamentos" 
          value="Alta" 
          color="#00C853"
          description="Zero ocorrências de mau uso registradas em vistorias."
        />
        <ScoreCard 
          label="Pontualidade" 
          value="92%" 
          color="#FFC107"
          description="Raramente ocorre atraso na devolução dos itens."
        />

        <View style={styles.benefitBox}>
           <TrendingUp color={COLORS.primary} size={24} />
           <View style={styles.benefitContent}>
              <Text style={styles.benefitTitle}>Benefícios Atuais</Text>
              <Text style={styles.benefitText}>• Taxa de serviço reduzida (12%)\n• Liberação de caução prioritária\n• Selo de Confiança no Perfil</Text>
           </View>
        </View>

        <View style={styles.warningBox}>
           <AlertTriangle color="#FFC107" size={20} />
           <Text style={styles.warningText}>Mantenha fotos nítidas no checklist para não afetar seu score de cuidado.</Text>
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
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  scroll: { padding: 25 },
  hero: { alignItems: 'center', marginBottom: 35 },
  mainScoreCircle: { width: 120, height: 120, borderRadius: 60, borderOrigin: 'center', borderWidth: 8, borderColor: '#00C853', alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.card },
  scoreLetter: { color: '#00C853', fontSize: 32, fontWeight: 'bold' },
  scoreSub: { color: COLORS.textSecondary, fontSize: 12 },
  heroTitle: { color: '#FFF', fontSize: 22, fontWeight: 'bold', marginTop: 20 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  ratingText: { color: COLORS.textSecondary, fontSize: 14, marginLeft: 8 },
  sectionTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 20 },
  scoreCard: { backgroundColor: COLORS.card, padding: 20, borderRadius: SIZES.radius, marginBottom: 15 },
  scoreRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  scoreLabel: { color: COLORS.textSecondary, fontSize: 13, fontWeight: 'bold' },
  scoreValue: { fontSize: 16, fontWeight: 'bold' },
  scoreDesc: { color: 'rgba(255,255,255,0.4)', fontSize: 12, lineHeight: 18 },
  benefitBox: { flexDirection: 'row', backgroundColor: 'rgba(59,130,246,0.1)', padding: 20, borderRadius: SIZES.radius, marginTop: 10 },
  benefitContent: { flex: 1, marginLeft: 15 },
  benefitTitle: { color: COLORS.primary, fontSize: 14, fontWeight: 'bold' },
  benefitText: { color: COLORS.textSecondary, fontSize: 12, marginTop: 8, lineHeight: 20 },
  warningBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,193,7,0.05)', padding: 15, borderRadius: 10, marginTop: 20 },
  warningText: { color: '#FFC107', fontSize: 11, marginLeft: 12, flex: 1 }
});
