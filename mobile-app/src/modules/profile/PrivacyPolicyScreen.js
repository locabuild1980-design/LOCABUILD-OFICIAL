import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { ArrowLeft, Lock, UserCheck, Share2, ShieldCheck } from 'lucide-react-native';

const PolicySection = ({ title, items }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {items.map((item, index) => (
      <View key={index} style={styles.itemRow}>
        <View style={styles.bullet} />
        <Text style={styles.itemText}>{item}</Text>
      </View>
    ))}
  </View>
);

export default function PrivacyPolicyScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacidade</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.hero}>
          <Lock color={COLORS.primary} size={40} />
          <Text style={styles.heroTitle}>Proteção de Dados</Text>
          <Text style={styles.heroSub}>Na LocaBuild, sua privacidade é nossa prioridade. Conheça como cuidamos dos seus dados.</Text>
        </View>

        <PolicySection 
          title="Dados que Coletamos"
          items={[
            "Informações de cadastro (Nome, CPF/CNPJ, Telefone, E-mail)",
            "Localização geográfica para logística e busca",
            "Histórico de transações e avaliações",
            "Mensagens trocadas no chat do app"
          ]}
        />

        <PolicySection 
          title="Uso das Informações"
          items={[
            "Viabilizar a locação e o transporte seguro",
            "Processar pagamentos e repasses financeiros",
            "Melhorar a experiência e segurança do usuário",
            "Atender requisitos legais da LGPD"
          ]}
        />

        <PolicySection 
          title="Compartilhamento"
          items={[
            "Com locadores/locatários para execução do contrato",
            "Com parceiros logísticos para realização de fretes",
            "Com órgãos reguladores quando exigido por lei"
          ]}
        />

        <View style={styles.securityBadge}>
          <ShieldCheck color="#4CAF50" size={24} />
          <Text style={styles.securityText}>Seus dados são protegidos por criptografia de ponta a ponta.</Text>
        </View>

        <TouchableOpacity style={styles.contactBtn}>
          <Text style={styles.contactBtnText}>Dúvidas sobre LGPD? Fale conosco</Text>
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
  section: { marginBottom: 30 },
  sectionTitle: { color: COLORS.primary, fontSize: 16, fontWeight: 'bold', marginBottom: 15 },
  itemRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 12 },
  bullet: { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.primary, marginTop: 8, marginRight: 12 },
  itemText: { color: COLORS.textSecondary, fontSize: 14, flex: 1, lineHeight: 22 },
  securityBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(76,175,80,0.05)', padding: 15, borderRadius: 10, marginBottom: 30 },
  securityText: { color: '#4CAF50', fontSize: 12, marginLeft: 12, flex: 1, fontWeight: 'bold' },
  contactBtn: { alignSelf: 'center', padding: 10 },
  contactBtnText: { color: COLORS.textSecondary, fontSize: 13, textDecorationLine: 'underline' }
});
