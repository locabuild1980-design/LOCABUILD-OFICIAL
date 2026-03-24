import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { ArrowLeft, ShieldCheck, AlertTriangle, UserPlus, DollarSign, Hammer, Info } from 'lucide-react-native';

const Box = ({ title, text, icon: Icon }) => (
  <View style={styles.box}>
    <View style={styles.boxHeader}>
      <Icon size={18} color={COLORS.primary} />
      <Text style={styles.boxTitle}>{title}</Text>
    </View>
    <Text style={styles.boxText}>{text}</Text>
  </View>
);

export default function PlatformRulesScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Regulamento Geral</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.hero}>
          <ShieldCheck color={COLORS.primary} size={44} />
          <Text style={styles.heroTitle}>Normas de Uso</Text>
          <Text style={styles.heroSub}>Regulamento oficial que rege a convivência e a segurança na plataforma LocaBuild.</Text>
        </View>

        <Box 
          icon={UserPlus}
          title="1. Cadastro e Elegibilidade"
          text="Destinado a maiores de 18 anos e empresas. Dados falsos resultam em bloqueio imediato."
        />

        <Box 
          icon={DollarSign}
          title="2. Pagamentos e Taxas"
          text="O pagamento deve ser feito via app. É proibido burlar a comissão da plataforma com negociações diretas."
        />

        <Box 
          icon={Hammer}
          title="3. Danos e Responsabilidade"
          text="O locatário responde por danos, furto ou roubo durante a posse do bem, devendo indenizar o locador."
        />

        <Box 
          icon={AlertTriangle}
          title="4. Vistorias Obrigatórias"
          text="O Checklist Digital é o único documento válido para resolução de disputas sobre o estado do equipamento."
        />

        <Box 
          icon={Info}
          title="5. Condutas Proibidas"
          text="Fraudes, ofensas e uso de equipamentos fora das especificações técnicas são passíveis de banimento."
        />

        <View style={styles.legalFooter}>
          <Text style={styles.legalText}>Ao utilizar nossos serviços, você aceita o regulamento completo disponível em nosso site oficial.</Text>
          <Text style={styles.legalVersion}>Versão 2.1.0 • Março 2026</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', 
    paddingHorizontal: 20, paddingVertical: 15, backgroundColor: COLORS.card 
  },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  scroll: { padding: 25 },
  hero: { alignItems: 'center', marginBottom: 35 },
  heroTitle: { color: '#FFF', fontSize: 24, fontWeight: 'bold', marginTop: 10 },
  heroSub: { color: COLORS.textSecondary, textAlign: 'center', marginTop: 8, fontSize: 13, lineHeight: 18 },
  box: { backgroundColor: COLORS.card, padding: 20, borderRadius: SIZES.radius, marginBottom: 15 },
  boxHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  boxTitle: { color: '#FFF', fontSize: 15, fontWeight: 'bold', marginLeft: 12 },
  boxText: { color: COLORS.textSecondary, fontSize: 13, lineHeight: 20 },
  legalFooter: { marginTop: 30, paddingBottom: 40, alignItems: 'center' },
  legalText: { color: COLORS.textSecondary, textAlign: 'center', fontSize: 11, fontStyle: 'italic', marginBottom: 10 },
  legalVersion: { color: COLORS.textSecondary, fontSize: 10, opacity: 0.5 }
});
