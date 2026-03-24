import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { ArrowLeft, ShieldCheck, Scale, FileText } from 'lucide-react-native';

const Clause = ({ title, text }) => (
  <View style={styles.clause}>
    <Text style={styles.clauseTitle}>{title}</Text>
    <Text style={styles.clauseText}>{text}</Text>
  </View>
);

export default function TermsOfUseScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Termos e Contrato</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.intro}>
          <Scale color={COLORS.primary} size={40} />
          <Text style={styles.introTitle}>Compromisso LocaBuild</Text>
          <Text style={styles.introSub}>Este documento rege a parceria entre a plataforma e seus usuários, garantindo transparência e segurança jurídica.</Text>
        </View>

        <Clause 
          title="1. Natureza da Plataforma"
          text="A LocaBuild atua como intermediadora digital. O contrato de locação é direto entre as partes, sendo a plataforma a facilitadora tecnológica e financeira."
        />

        <Clause 
          title="2. Protocolo de Evidências (Art. 422 CPC)"
          text="O checklist digital com 4 fotos, vídeo de 30s e coordenadas GPS constitui prova técnica definitiva. Danos omitidos na saída são de responsabilidade do transportador."
        />

        <Clause 
          title="3. Conformidade Técnica (NRs)"
          text="Equipamentos devem obrigatoriamente atender às normas NR-10, NR-12 e NR-18. Transportadores devem possuir RNTRC e seguro ativo."
        />

        <Clause 
          title="4. Proteção de Dados (LGPD)"
          text="Seus dados são tratados estritamente para faturamento e segurança logística, conforme a Lei 13.709/2018."
        />

        <Clause 
          title="5. Proibição de Negociação Direta"
          text="É proibido realizar transações iniciadas na LocaBuild por fora do sistema. A violação gera exclusão e penalidades financeiras."
        />

        <View style={styles.footer}>
          <FileText color={COLORS.textSecondary} size={20} />
          <Text style={styles.footerNote}>Versão 1.0.4 - Atualizada em Março de 2026</Text>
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
  scroll: { padding: 25 },
  intro: { alignItems: 'center', marginBottom: 30 },
  introTitle: { color: '#FFF', fontSize: 20, fontWeight: 'bold', marginTop: 15 },
  introSub: { color: COLORS.textSecondary, textAlign: 'center', marginTop: 8, fontSize: 13, lineHeight: 18 },
  clause: { marginBottom: 25, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)', paddingBottom: 20 },
  clauseTitle: { color: COLORS.primary, fontSize: 15, fontWeight: 'bold', marginBottom: 8 },
  clauseText: { color: COLORS.textSecondary, fontSize: 14, lineHeight: 22 },
  footer: { alignItems: 'center', marginTop: 20, paddingBottom: 40 },
  footerNote: { color: COLORS.textSecondary, fontSize: 12, marginTop: 10 }
});
