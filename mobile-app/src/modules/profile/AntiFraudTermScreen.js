import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { ArrowLeft, ShieldAlert, Ban, AlertCircle, Search, UserCheck } from 'lucide-react-native';

const WarningItem = ({ bg, icon: Icon, color, title, text }) => (
  <View style={[styles.item, { backgroundColor: bg || COLORS.card }]}>
    <View style={styles.itemHeader}>
      <Icon size={20} color={color} />
      <Text style={[styles.itemTitle, { color }]}>{title}</Text>
    </View>
    <Text style={styles.itemText}>{text}</Text>
  </View>
);

export default function AntiFraudTermScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Segurança Anti-Golpe</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.hero}>
          <ShieldAlert color="#FF5252" size={48} />
          <Text style={styles.heroTitle}>Proteção LocaBuild</Text>
          <Text style={styles.heroSub}>Regras rígidas para garantir que sua jornada na construção seja segura e livre de fraudes.</Text>
        </View>

        <WarningItem 
          color="#FF5252"
          bg="rgba(255,82,82,0.05)"
          icon={Ban}
          title="Pagamentos Externos Proibidos"
          text="Nunca aceite pagar por fora do app. O 'Bypass' retira sua proteção técnica e jurídica, além de causar banimento permanente."
        />

        <WarningItem 
          color="#FFC107"
          icon={UserCheck}
          title="Verificação Obrigatória"
          text="Exigimos documentos e biometria para todos os usuários. Não confie em quem se recusa a completar o cadastro oficial."
        />

        <WarningItem 
          color={COLORS.primary}
          icon={AlertCircle}
          title="O Poder das Fotos"
          text="As fotos do Checklist Digital são sua única defesa. Se o item não está como na foto, não aceite a entrega ou devolução."
        />

        <View style={styles.reportBox}>
          <Search color={COLORS.textSecondary} size={20} />
          <View style={styles.reportContent}>
            <Text style={styles.reportTitle}>Viu algo suspeito?</Text>
            <Text style={styles.reportText}>Denuncie no botão 'Reportar' do perfil ou no nosso chat de suporte 24h.</Text>
          </View>
        </View>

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
  hero: { alignItems: 'center', marginBottom: 30 },
  heroTitle: { color: '#FFF', fontSize: 22, fontWeight: 'bold', marginTop: 15 },
  heroSub: { color: COLORS.textSecondary, textAlign: 'center', marginTop: 8, fontSize: 13, lineHeight: 18 },
  item: { padding: 20, borderRadius: SIZES.radius, marginBottom: 15 },
  itemHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  itemTitle: { fontSize: 15, fontWeight: 'bold', marginLeft: 12 },
  itemText: { color: COLORS.textSecondary, fontSize: 13, lineHeight: 20 },
  reportBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, padding: 20, borderRadius: SIZES.radius, marginTop: 10 },
  reportContent: { flex: 1, marginLeft: 15 },
  reportTitle: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },
  reportText: { color: COLORS.textSecondary, fontSize: 12, marginTop: 4 }
});
