import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, ScrollView, Image } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { ArrowLeft, BookOpen, CheckCircle, Info, ShieldCheck, HelpCircle, Briefcase, Truck, Search } from 'lucide-react-native';

export default function UserGuideScreen({ navigation }) {
  const guideSections = [
    {
      title: "Sobre a LocaBuild",
      icon: Info,
      content: "A LocaBuild é uma plataforma de intermediação digital focada em conectar locadores, locatários e parceiros de logística para o setor de construção."
    },
    {
      title: "Guia do Parceiro (Logística)",
      icon: Truck,
      content: "Como transportar equipamentos com segurança e aumentar seus ganhos.",
      screen: "PartnerGuide"
    },
    {
      title: "Como Começar",
      icon: CheckCircle,
      items: [
        "Crie sua conta única com E-mail e Senha.",
        "Escolha sua intenção (Alugar, Locar ou Ser Parceiro).",
        "Complete seu cadastro com documentos e endereço.",
        "Aguarde a verificação de segurança (RG/CNH)."
      ]
    },
    {
      title: "Guia do Locatário (Cliente)",
      icon: Search,
      content: "Como encontrar, alugar e devolver equipamentos com total segurança.",
      screen: "TenantGuide"
    },
    {
      title: "Guia do Locador (Proprietário)",
      icon: Briefcase,
      content: "Aprenda como anunciar, gerenciar locações e faturar mais com segurança.",
      screen: "LandlordGuide"
    },
    {
      title: "Seu Perfil Elástico",
      icon: ShieldCheck,
      content: "Uma única conta, múltiplas possibilidades. Você pode ser um locatário hoje e oferecer seus equipamentos amanhã, tudo no mesmo perfil."
    },
    {
      title: "Segurança e Pagamentos",
      icon: HelpCircle,
      content: "Todas as transações são protegidas. Os documentos são validados para garantir que você esteja em um ambiente de confiança."
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Guia do Usuário</Text>
        <View style={{ width: 24 }} />
      </View>
      
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.heroSection}>
          <BookOpen color={COLORS.primary} size={48} />
          <Text style={styles.heroTitle}>Bem-vindo ao Guia</Text>
          <Text style={styles.heroSubtitle}>Tudo o que você precisa saber para dominar a LocaBuild.</Text>
        </View>

        {guideSections.map((section, index) => {
          const Icon = section.icon;
          return (
            <TouchableOpacity 
              key={index} 
              style={styles.card}
              onPress={() => section.screen && navigation.navigate(section.screen)}
              disabled={!section.screen}
            >
              <View style={styles.cardHeader}>
                <Icon color={COLORS.primary} size={20} />
                <Text style={styles.cardTitle}>{section.title}</Text>
              </View>
              {section.content && <Text style={styles.cardText}>{section.content}</Text>}
              {section.items && section.items.map((item, i) => (
                <View key={i} style={styles.listItem}>
                  <View style={styles.dot} />
                  <Text style={styles.listText}>{item}</Text>
                </View>
              ))}
            </TouchableOpacity>
          );
        })}

        <View style={styles.legalFooter}>
          <Text style={styles.legalText}>LOCABUILD TECNOLOGIA LTDA</Text>
          <Text style={styles.legalText}>CNPJ: 65.796.097/0001-36</Text>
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
  heroSection: { alignItems: 'center', marginBottom: 30, marginTop: 10 },
  heroTitle: { color: '#FFF', fontSize: 24, fontWeight: 'bold', marginTop: 15 },
  heroSubtitle: { color: COLORS.textSecondary, fontSize: 14, textAlign: 'center', marginTop: 8, lineHeight: 20 },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)'
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  cardTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginLeft: 10 },
  cardText: { color: COLORS.textSecondary, fontSize: 14, lineHeight: 22 },
  listItem: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 10 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.primary, marginTop: 8, marginRight: 10 },
  listText: { color: COLORS.textSecondary, fontSize: 14, flex: 1, lineHeight: 20 },
  legalFooter: { marginTop: 30, alignItems: 'center', opacity: 0.4, marginBottom: 40 },
  legalText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' }
});
