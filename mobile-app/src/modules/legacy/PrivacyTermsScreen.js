import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { ArrowLeft, Shield, FileText } from 'lucide-react-native';

export default function PrivacyTermsScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacidade e Termos</Text>
        <View style={{ width: 24 }} />
      </View>
      
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Shield color={COLORS.primary} size={32} style={{ marginBottom: 15 }} />
          <Text style={styles.title}>Compromisso LocaBuild</Text>
          <Text style={styles.text}>
            Sua privacidade é nossa prioridade. A LocaBuild Tecnologia utiliza seus dados apenas para garantir a segurança das transações e a qualidade dos serviços de locação e frete.
          </Text>
          
          <Text style={styles.sectionHeader}>1. Coleta de Dados</Text>
          <Text style={styles.text}>
            Coletamos dados de identificação, localização e documentos para validação de segurança obrigatória.
          </Text>

          <Text style={styles.sectionHeader}>2. Uso do GPS</Text>
          <Text style={styles.text}>
            O rastreamento via GPS é utilizado apenas durante as viagens ativas para garantir a segurança da carga e do parceiro.
          </Text>

          <Text style={styles.sectionHeader}>3. Compartilhamento</Text>
          <Text style={styles.text}>
            Não vendemos seus dados para terceiros. Dados de pagamento são processados por gateways de segurança criptografados.
          </Text>

          <TouchableOpacity 
            style={styles.termButton}
            onPress={() => navigation.navigate('ResponsibilityTerm')}
          >
            <FileText color={COLORS.primary} size={18} />
            <Text style={styles.termButtonText}>Ver Termo de Responsabilidade e Locação</Text>
          </TouchableOpacity>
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
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 25,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)'
  },
  title: { color: '#FFF', fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  sectionHeader: { color: COLORS.primary, fontSize: 16, fontWeight: 'bold', marginTop: 20, marginBottom: 8 },
  text: { color: COLORS.textSecondary, fontSize: 14, lineHeight: 22, textAlign: 'justify' },
  termButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 106, 5, 0.1)',
    padding: 15,
    borderRadius: 12,
    marginTop: 25,
    borderWidth: 1,
    borderColor: 'rgba(255, 106, 5, 0.2)',
  },
  termButtonText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 10,
    flex: 1,
  }
});
