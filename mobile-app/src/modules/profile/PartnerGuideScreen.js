import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { ArrowLeft, Truck, ShieldCheck, MapPin, Package, DollarSign, Award } from 'lucide-react-native';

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

export default function PartnerGuideScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Guia do Parceiro</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.hero}>
          <Truck color={COLORS.primary} size={48} />
          <Text style={styles.heroTitle}>Transporte com Eficiência</Text>
          <Text style={styles.heroSub}>Domine as ferramentas da LocaBuild para realizar entregas seguras e aumentar sua renda mensal.</Text>
        </View>

        <GuideSection 
          icon={Package}
          title="1. Conheça a Carga"
          content="Verifique o peso e dimensões do equipamento antes de aceitar. Ferramentas elétricas pedem baús, máquinas pesadas pedem carroceria aberta com amarração."
        />

        <GuideSection 
          icon={ShieldCheck}
          title="2. Registro de Evidências"
          content="Fotos na coleta e na entrega são fundamentais. Elas comprovam que o item saiu e chegou nas mesmas condições, protegendo seu pagamento."
        />

        <GuideSection 
          icon={MapPin}
          title="3. Rotas Inteligentes"
          content="Mantenha o GPS ativo. O sistema prioriza parceiros próximos ao ponto de coleta, reduzindo seu deslocamento sem carga."
        />

        <GuideSection 
          icon={DollarSign}
          title="4. Ganhos e Tarifas"
          content="O valor do frete é calculado por distância e tipo de veículo. Aceitar rotas de 'Pool Logístico' permite ganhar mais em uma única viagem."
        />

        <GuideSection 
          icon={Award}
          title="5. Score de Excelência"
          content="Seja pontual e cordial. Parceiros bem avaliados têm prioridade em ofertas exclusivas e acesso a taxas menores da plataforma."
        />

        <View style={styles.footer}>
          <Text style={styles.footerText}>Disponível para frete?</Text>
          <TouchableOpacity 
            style={styles.ctaBtn}
            onPress={() => navigation.navigate('PartnerDashboard')}
          >
            <Text style={styles.ctaBtnText}>Ir para Dashboard</Text>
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
