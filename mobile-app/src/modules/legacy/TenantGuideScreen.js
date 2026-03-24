import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { ArrowLeft, Search, UserCheck, ShieldCheck, ClipboardCheck, Zap, Truck, Clock, RefreshCw, Star, Lock } from 'lucide-react-native';

export default function TenantGuideScreen({ navigation }) {
  const sections = [
    {
      title: "1. Escolha o equipamento adequado",
      icon: Search,
      text: "Verifique especificações, capacidade, disponibilidade e valor. Use o chat para tirar dúvidas com o locador."
    },
    {
      title: "2. Analise o perfil do locador",
      icon: UserCheck,
      text: "Confira avaliações e histórico. Locadores bem avaliados garantem mais confiabilidade e melhores equipamentos."
    },
    {
      title: "3. Sistema de vistoria",
      icon: ShieldCheck,
      text: "O check-in digital com fotos e vídeos protege você contra cobranças indevidas de danos pré-existentes."
    },
    {
      title: "4. Verifique o estado na retirada",
      icon: ClipboardCheck,
      text: "Confirme se o item corresponde ao anúncio e registre qualquer detalhe no checklist da vistoria."
    },
    {
      title: "5. Uso responsável",
      icon: Zap,
      text: "Siga as instruções de segurança e operação. O uso inadequado pode gerar custos de reparo."
    },
    {
      title: "6. Transporte",
      icon: Truck,
      text: "Seja retirada própria, entrega do locador ou via parceiros LocaBuild, garanta que a vistoria foi feita."
    },
    {
      title: "7. Respeite o prazo",
      icon: Clock,
      text: "Devoluções fora do prazo podem gerar taxas adicionais, multas e descontos na caução."
    },
    {
      title: "8. Devolução correta",
      icon: RefreshCw,
      text: "O check-out digital garante que, se o equipamento estiver em ordem, sua caução será liberada rapidamente."
    },
    {
      title: "9. Avalie a experiência",
      icon: Star,
      text: "Sua nota ajuda a manter a comunidade segura e reconhece os bons locadores e equipamentos."
    },
    {
      title: "10. Segurança total",
      icon: Lock,
      text: "Tudo é registrado digitalmente (vistoria, pagamentos e histórico) para sua total proteção."
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Guia do Locatário</Text>
        <View style={{ width: 24 }} />
      </View>
      
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.intro}>
          <Search color={COLORS.primary} size={40} />
          <Text style={styles.introTitle}>Alugue com Segurança</Text>
          <Text style={styles.introText}>O passo a passo para encontrar e usar as melhores máquinas.</Text>
        </View>

        {sections.map((item, index) => {
          const Icon = item.icon;
          return (
            <View key={index} style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.iconCircle}>
                  <Icon color={COLORS.primary} size={18} />
                </View>
                <Text style={styles.cardTitle}>{item.title}</Text>
              </View>
              <Text style={styles.cardText}>{item.text}</Text>
            </View>
          );
        })}

        <View style={styles.footer}>
          <Text style={styles.footerText}>🚧 LocaBuild: equipamentos certos para sua obra</Text>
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
    padding: 20,
    backgroundColor: COLORS.card
  },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  content: { padding: 20 },
  intro: { alignItems: 'center', marginBottom: 25 },
  introTitle: { color: '#FFF', fontSize: 20, fontWeight: 'bold', marginTop: 10 },
  introText: { color: COLORS.textSecondary, fontSize: 14, textAlign: 'center', marginTop: 5 },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)'
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 106, 5, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12
  },
  cardTitle: { color: '#FFF', fontSize: 15, fontWeight: 'bold', flex: 1 },
  cardText: { color: COLORS.textSecondary, fontSize: 13, lineHeight: 20 },
  footer: { marginTop: 20, paddingBottom: 40, alignItems: 'center' },
  footerText: { color: COLORS.primary, fontSize: 12, fontWeight: 'bold', textAlign: 'center' }
});
