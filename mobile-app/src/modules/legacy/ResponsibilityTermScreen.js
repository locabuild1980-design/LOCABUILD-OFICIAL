import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { ArrowLeft, FileText, AlertTriangle, Shield, CheckCircle } from 'lucide-react-native';

export default function ResponsibilityTermScreen({ navigation }) {
  const sections = [
    {
      title: "1. OBJETO E RECEBIMENTO",
      text: "O Locatário declara receber o equipamento descrito no anúncio em perfeitas condições de uso, limpeza e conservação. O Locatário compromete-se a conferir o estado do bem no ato da entrega, reportando imediatamente qualquer avaria via chat da plataforma LOCABUILD."
    },
    {
      title: "2. USO E MANUTENÇÃO",
      bullets: [
        "O uso do equipamento deve restringir-se à sua finalidade técnica original.",
        "É proibido o subaluguel ou empréstimo a terceiros sem autorização prévia por escrito do Locador.",
        "A manutenção preventiva e o fornecimento de insumos (combustível, energia, lubrificantes) durante o período de posse são de inteira responsabilidade do Locatário."
      ]
    },
    {
      title: "3. RESPONSABILIDADE CIVIL E DANOS",
      bullets: [
        "O Locatário assume total responsabilidade por danos causados ao equipamento, terceiros ou propriedades durante o período de locação.",
        "Em caso de furto, roubo ou perda total, o Locatário obriga-se a ressarcir o Locador pelo valor de mercado do bem, conforme avaliado pela LOCABUILD.",
        "Danos por mau uso identificados na devolução autorizam a LOCABUILD a debitar o valor do reparo no cartão de crédito cadastrado ou acionar a caução retida."
      ]
    },
    {
      title: "4. DEVOLUÇÃO",
      text: "O equipamento deverá ser devolvido na data e horário acordados. O atraso injustificado sujeitará o Locatário a multas diárias equivalentes ao dobro do valor da diária comum, além de possíveis sanções administrativas na plataforma."
    },
    {
      title: "5. EQUIPAMENTOS DE PROTEÇÃO (EPIs)",
      text: "O Locatário declara estar ciente de que o uso de Equipamentos de Proteção Individual (EPIs) é obrigatório e de sua exclusiva responsabilidade para a operação do bem locado."
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Termo de Responsabilidade</Text>
        <View style={{ width: 24 }} />
      </View>
      
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.introCard}>
          <FileText color={COLORS.primary} size={32} />
          <Text style={styles.introTitle}>Contrato de Locação</Text>
          <Text style={styles.introSubtitle}>Leia atentamente as regras de responsabilidade e uso.</Text>
        </View>

        {sections.map((section, index) => (
          <View key={index} style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            {section.text && <Text style={styles.sectionText}>{section.text}</Text>}
            {section.bullets && section.bullets.map((bullet, i) => (
              <View key={i} style={styles.bulletItem}>
                <View style={styles.dot} />
                <Text style={styles.bulletText}>{bullet}</Text>
              </View>
            ))}
          </View>
        ))}

        <View style={styles.acceptanceBox}>
          <Shield color={COLORS.primary} size={20} />
          <Text style={styles.acceptanceText}>
            Ao prosseguir com a locação, você concorda com todos os termos acima.
          </Text>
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
  introCard: { alignItems: 'center', marginBottom: 25 },
  introTitle: { color: '#FFF', fontSize: 20, fontWeight: 'bold', marginTop: 10 },
  introSubtitle: { color: COLORS.textSecondary, fontSize: 13, textAlign: 'center', marginTop: 5 },
  sectionCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 18,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)'
  },
  sectionTitle: { color: COLORS.primary, fontSize: 14, fontWeight: 'bold', marginBottom: 10 },
  sectionText: { color: COLORS.textSecondary, fontSize: 13, lineHeight: 20, textAlign: 'justify' },
  bulletItem: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 8 },
  dot: { width: 5, height: 5, borderRadius: 2.5, backgroundColor: COLORS.primary, marginTop: 7, marginRight: 10 },
  bulletText: { color: COLORS.textSecondary, fontSize: 13, flex: 1, lineHeight: 18 },
  acceptanceBox: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: 'rgba(255, 106, 5, 0.1)', 
    padding: 15, 
    borderRadius: 12,
    marginTop: 10,
    marginBottom: 40
  },
  acceptanceText: { color: '#FFF', fontSize: 12, marginLeft: 10, flex: 1, lineHeight: 18 }
});
