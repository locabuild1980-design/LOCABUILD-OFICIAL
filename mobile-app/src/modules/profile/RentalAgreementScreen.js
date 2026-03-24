import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { ArrowLeft, FileText, CheckCircle2, AlertTriangle, ShieldCheck, HardHat } from 'lucide-react-native';

const Section = ({ title, content, icon: Icon }) => (
  <View style={styles.section}>
    <View style={styles.sectionHeader}>
      <Icon size={20} color={COLORS.primary} />
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
    <Text style={styles.sectionText}>{content}</Text>
  </View>
);

export default function RentalAgreementScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Contrato de Locação</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.hero}>
          <FileText color={COLORS.primary} size={40} />
          <Text style={styles.heroTitle}>Responsabilidade Civil</Text>
          <Text style={styles.heroSub}>Leia atentamente as obrigações de guarda e conservação do equipamento.</Text>
        </View>

        <Section 
          icon={CheckCircle2}
          title="1. Objeto e Recebimento"
          content="Você declara receber o bem em perfeitas condições. Confira tudo no ato do Check-in e reporte avarias imediatamente via chat."
        />

        <Section 
          icon={HardHat}
          title="2. Manutenção e EPIs"
          content="Insumos e segurança (EPIs) são sua responsabilidade. O uso incorreto isenta o locador e a plataforma de danos físicos."
        />

        <Section 
          icon={AlertTriangle}
          title="3. Perdas e Danos"
          content="Em caso de furto, roubo ou mau uso, o valor de reposição de mercado será cobrado integralmente do locatário."
        />

        <Section 
          icon={ShieldCheck}
          title="4. Devolução e Multas"
          content="O atraso gera multa de 2x a diária. Devolva o item limpo e conforme o checklist de saída para liberar sua caução."
        />

        <TouchableOpacity 
          style={styles.acceptBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.acceptBtnText}>Li e Concordo com os Termos</Text>
        </TouchableOpacity>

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
  heroTitle: { color: '#FFF', fontSize: 22, fontWeight: 'bold', marginTop: 15 },
  heroSub: { color: COLORS.textSecondary, textAlign: 'center', marginTop: 8, fontSize: 13, lineHeight: 20 },
  section: { backgroundColor: COLORS.card, padding: 20, borderRadius: SIZES.radius, marginBottom: 20 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { color: '#FFF', fontSize: 15, fontWeight: 'bold', marginLeft: 12 },
  sectionText: { color: COLORS.textSecondary, fontSize: 13, lineHeight: 22 },
  acceptBtn: { backgroundColor: COLORS.primary, padding: 18, borderRadius: SIZES.radius, alignItems: 'center', marginTop: 10 },
  acceptBtnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' }
});
