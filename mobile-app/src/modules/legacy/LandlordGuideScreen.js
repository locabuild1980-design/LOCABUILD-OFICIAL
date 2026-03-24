import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { ArrowLeft, Briefcase, Camera, CheckSquare, DollarSign, Truck, Shield, MessageSquare, Star, XCircle, TrendingUp } from 'lucide-react-native';

export default function LandlordGuideScreen({ navigation }) {
  const sections = [
    {
      title: "1. Cadastre seus equipamentos corretamente",
      icon: Camera,
      text: "Para aumentar suas chances de locação, mantenha o cadastro completo. Inclua sempre nome, modelo, especificações, fotos reais e vídeo de funcionamento."
    },
    {
      title: "2. Mantenha em boas condições",
      icon: CheckSquare,
      text: "Equipamentos bem conservados geram melhores avaliações e mais confiança. Faça revisões periódicas e limpeza antes da entrega."
    },
    {
      title: "3. Utilize o sistema de vistoria",
      icon: Shield,
      text: "Use o check-in e check-out digital da LocaBuild com fotos e vídeos para se proteger contra disputas de danos ou mau uso."
    },
    {
      title: "4. Defina valores competitivos",
      icon: DollarSign,
      text: "Pesquise preços na região. Preços atrativos e descontos para períodos longos aumentam as chances de fechar negócio."
    },
    {
      title: "5. Ofereça transporte",
      icon: Truck,
      text: "Permitir retirada, oferecer entrega própria ou usar parceiros da LocaBuild facilita a logística e atrai mais clientes."
    },
    {
      title: "6. Segurança Financeira",
      icon: Shield,
      text: "Aproveite o pagamento digital, retenção automática e caução de garantia para reduzir riscos nas transações."
    },
    {
      title: "7. Responda rapidamente",
      icon: MessageSquare,
      text: "Acompanhe as notificações e responda pedidos rapidamente para não perder oportunidades de negócio."
    },
    {
      title: "8. Construa sua reputação",
      icon: Star,
      text: "Boas avaliações ajudam você a aparecer mais nas buscas e permitem aumentar o valor das suas locações."
    },
    {
      title: "9. Evite cancelamentos",
      icon: XCircle,
      text: "Verifique disponibilidade e prazos antes de aceitar. Cancelamentos frequentes prejudicam sua conta."
    },
    {
      title: "10. Renda com máquinas paradas",
      icon: TrendingUp,
      text: "Transforme equipamentos ociosos em faturamento alcançando novos clientes através da plataforma."
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Guia do Locador</Text>
        <View style={{ width: 24 }} />
      </View>
      
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.intro}>
          <Briefcase color={COLORS.primary} size={40} />
          <Text style={styles.introTitle}>Fature mais com segurança</Text>
          <Text style={styles.introText}>Aprenda a dominar as ferramentas da LocaBuild para proprietários.</Text>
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
          <Text style={styles.footerText}>🚧 LocaBuild: Oportunidades para quem tem equipamento</Text>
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
