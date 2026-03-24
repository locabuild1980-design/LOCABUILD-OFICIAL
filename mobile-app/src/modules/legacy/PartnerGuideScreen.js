import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { ArrowLeft, Truck, Package, Tool, ClipboardList, Shield, MapPin, DollarSign, Star, TrendingUp, Info, User, CheckCircle, AlertTriangle } from 'lucide-react-native';

export default function PartnerGuideScreen({ navigation }) {
  const sections = [
    {
      title: "1. Quem pode ser parceiro",
      icon: User,
      text: "Motociclistas, ciclistas, utilitários, vans e caminhões. O veículo deve estar em boas condições e adequado para a carga."
    },
    {
      title: "2. Equipamentos transportados",
      icon: Package,
      text: "De ferramentas elétricas a betoneiras e andaimes. O peso e volume definem se o transporte é por moto, carro ou caminhão."
    },
    {
      title: "3. Acessórios Auxiliares",
      icon: Tool,
      text: "Reboques, cintas de amarração e paleteiras aumentam sua capacidade e permitem carregar máquinas mais pesadas."
    },
    {
      title: "4. Aceitação do serviço",
      icon: ClipboardList,
      text: "Visualize local, peso, tipo de equipamento e valor antes de aceitar. Trabalhe conforme sua disponibilidade."
    },
    {
      title: "5. Coleta do equipamento",
      icon: MapPin,
      text: "Confirme o local, tire fotos do item e garanta que ele corresponde ao anúncio antes de iniciar o frete."
    },
    {
      title: "6. Transporte Seguro",
      icon: Shield,
      text: "Fixe bem a carga com cintas. Estabilidade é fundamental para evitar danos durante o trajeto."
    },
    {
      title: "7. Entrega e Confirmação",
      icon: CheckCircle,
      text: "Registre a entrega com fotos no App e garanta que o locatário recebeu o equipamento corretamente."
    },
    {
      title: "8. Responsabilidade",
      icon: AlertTriangle,
      text: "O parceiro é responsável pela carga durante o trajeto. Use os registros de vistoria para sua proteção."
    },
    {
      title: "9. Pagamento",
      icon: DollarSign,
      text: "O valor é informado antes do aceite e liberado via plataforma logo após a conclusão da entrega."
    },
    {
      title: "10. Avaliação",
      icon: Star,
      text: "Boas notas aumentam sua reputação e fazem você receber mais solicitações de transporte."
    },
    {
      title: "11. Dicas para ganhar mais",
      icon: TrendingUp,
      text: "Fique online, aceite rotas próximas e use acessórios para ampliar sua capacidade de carga."
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Guia do Parceiro</Text>
        <View style={{ width: 24 }} />
      </View>
      
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.intro}>
          <Truck color={COLORS.primary} size={40} />
          <Text style={styles.introTitle}>Transporte e Ganhe</Text>
          <Text style={styles.introText}>Como movimentar a obra com segurança e aumentar sua renda.</Text>
        </View>

        {sections.map((item, index) => {
          const Icon = item.icon || Info;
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
          <Text style={styles.footerText}>🚚 LocaBuild – transporte que movimenta a obra</Text>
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
