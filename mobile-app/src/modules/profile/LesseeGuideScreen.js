import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { ArrowLeft, BookOpen, ShieldCheck, Search, HardHat, Clock, Star } from 'lucide-react-native';

const GuideSection = ({ title, content, icon: Icon }) => (
  <View style={styles.section}>
    <View style={styles.sectionHeader}>
      <View style={styles.iconCircle}>
        <Icon size={20} color={COLORS.primary} />
      </View>
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
    <Text style={styles.sectionContent}>{content}</Text>
  </View>
);

export default function LesseeGuideScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Guia do Locatário</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.hero}>
          <Search color={COLORS.primary} size={48} />
          <Text style={styles.heroTitle}>Alugue com Confiança</Text>
          <Text style={styles.heroSub}>Siga nossas dicas para garantir que sua obra não pare por falta de equipamento.</Text>
        </View>

        <GuideSection 
          icon={Search}
          title="1. Escolha o Item Certo"
          content="Verifique a capacidade e voltagem do equipamento. Em caso de dúvida, pergunte ao locador via chat antes de confirmar a reserva."
        />

        <GuideSection 
          icon={ShieldCheck}
          title="2. Vistoria Obrigatória"
          content="Ao receber o item, acompanhe o check-in digital. Garanta que todas as marcas de uso prévias foram fotografadas."
        />

        <GuideSection 
          icon={HardHat}
          title="3. Segurança na Obra"
          content="Utilize os equipamentos apenas para as finalidades indicadas e use sempre os EPIs recomendados pelo fabricante."
        />

        <GuideSection 
          icon={Clock}
          title="4. Prazos e Devolução"
          content="Atrase a devolução apenas se renovar o contrato no app. Devoluções no prazo garantem a liberação rápida da sua caução."
        />

        <GuideSection 
          icon={Star}
          title="5. Avaliação 5 Estrelas"
          content="Avalie o estado do equipamento e a pontualidade do locador. Isso ajuda outros usuários a terem a melhor experiência."
        />

        <View style={styles.footer}>
          <Text style={styles.footerText}>Precisa de algo hoje?</Text>
          <TouchableOpacity 
            style={styles.ctaBtn}
            onPress={() => navigation.navigate('Search')}
          >
            <Text style={styles.ctaBtnText}>Procurar Equipamentos</Text>
          </TouchableOpacity>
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
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  scroll: { padding: 20 },
  hero: { alignItems: 'center', marginBottom: 35, paddingVertical: 20 },
  heroTitle: { color: '#FFF', fontSize: 22, fontWeight: 'bold', marginTop: 15 },
  heroSub: { color: COLORS.textSecondary, textAlign: 'center', marginTop: 8, lineHeight: 20 },
  section: { backgroundColor: COLORS.card, padding: 20, borderRadius: SIZES.radius, marginBottom: 20 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  iconCircle: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(249,106,5,0.1)', alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  sectionTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  sectionContent: { color: COLORS.textSecondary, fontSize: 14, lineHeight: 22 },
  footer: { marginTop: 20, alignItems: 'center', paddingBottom: 40 },
  footerText: { color: '#FFF', fontSize: 16, marginBottom: 15 },
  ctaBtn: { backgroundColor: COLORS.primary, paddingHorizontal: 30, paddingVertical: 15, borderRadius: SIZES.radius },
  ctaBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 }
});
