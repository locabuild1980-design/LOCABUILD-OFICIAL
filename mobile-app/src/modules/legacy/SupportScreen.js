import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, ScrollView, Linking, Alert } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { ArrowLeft, MessageCircle, MessageSquare, Mail, BookOpen, ChevronRight } from 'lucide-react-native';

const CHANNELS = [
  {
    id: 'chat', icon: MessageCircle, label: 'Chat', desc: 'Fale conosco',
    color: '#4CAF50', onPress: () => Alert.alert('Chat ao Vivo', 'Conectando...'),
  },
  {
    id: 'whatsapp', icon: MessageSquare, label: 'Whats', desc: 'Atendimento via WhatsApp',
    color: '#25D366', onPress: () => Linking.openURL('https://wa.me/5511999999999'),
  },
  {
    id: 'email', icon: Mail, label: 'E-mail', desc: 'suporte@locabuild.com.br',
    color: '#2196F3', onPress: () => Linking.openURL('mailto:suporte@locabuild.com.br'),
  },
];

function FAQCard({ item }) {
  const [open, setOpen] = React.useState(false);
  return (
    <TouchableOpacity style={sty.faqCard} onPress={() => setOpen(!open)} activeOpacity={0.7}>
      <View style={{ flex: 1 }}>
        <Text style={sty.faqQuestion}>{item.pergunta}</Text>
        {open && <Text style={sty.faqAnswer}>{item.resposta}</Text>}
      </View>
      <ChevronRight color={COLORS.textSecondary} size={18} style={open && { transform: [{ rotate: '90deg' }] }} />
    </TouchableOpacity>
  );
}

export default function SupportScreen({ navigation }) {
  const [search, setSearch] = React.useState('');
  
  const filteredFaq = [
    {
      pergunta: 'Como funciona o Pool Logístico?',
      resposta: 'O Pool Logístico permite economizar no frete compartilhando a rota com outros equipamentos próximos.',
    },
    {
      pergunta: 'Quais documentos para Parceiro?',
      resposta: 'CNH válida, CRLV atualizado e fotos do veículo.',
    },
    {
      pergunta: 'Como é feito o pagamento?',
      resposta: 'Cartão ou PIX. O valor é liberado para o locador após o check-in.',
    },
  ].filter(f => f.pergunta.toLowerCase().includes(search.toLowerCase()));

  return (
    <SafeAreaView style={sty.container}>
      <View style={sty.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><ArrowLeft color="#FFF" size={26} /></TouchableOpacity>
        <Text style={sty.headerTitle}>Suporte e Ajuda</Text>
        <View style={{ width: 26 }} />
      </View>
      <ScrollView contentContainerStyle={sty.scroll} showsVerticalScrollIndicator={false}>
        <Text style={sty.intro}>Como podemos ajudar?</Text>
        
        <View style={sty.inputBox}>
          <Text style={sty.miniLabel}>Pesquisar ajuda</Text>
          <TextInput 
            style={sty.input} 
            placeholder="Ex: Pagamentos, Entregas..." 
            placeholderTextColor={COLORS.textSecondary}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <Text style={sty.sectionTitle}>Canais de Contato</Text>
        <View style={sty.contactGrid}>
          {CHANNELS.map(ch => (
            <TouchableOpacity key={ch.id} style={sty.miniCard} onPress={ch.onPress}>
              <View style={[sty.miniIcon, { backgroundColor: `${ch.color}15` }]}>
                <ch.icon color={ch.color} size={22} />
              </View>
              <Text style={sty.miniLabel}>{ch.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={sty.sectionTitle}>Dúvidas Frequentes</Text>
        {filteredFaq.map((item, index) => (
          <FAQCard key={index} item={item} />
        ))}

        <View style={sty.hoursBox}>
          <Text style={sty.hoursTitle}>Horário de atendimento humano</Text>
          <Text style={sty.hoursText}>Segunda a Sexta: 08h às 18h</Text>
          <Text style={sty.hoursText}>Sábado: 09h às 13h</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const sty = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 16, backgroundColor: COLORS.card, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.06)' },
  headerTitle: { color: '#FFF', fontSize: 17, fontWeight: 'bold' },
  scroll: { padding: 20, paddingBottom: 40 },
  intro: { color: '#FFF', fontSize: 22, fontWeight: 'bold', marginBottom: 4 },
  introSub: { color: COLORS.textSecondary, fontSize: 14, marginBottom: 28 },
  channelCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 18, marginBottom: 14 },
  channelIcon: { width: 52, height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  channelLabel: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  channelDesc: { color: COLORS.textSecondary, fontSize: 13, marginTop: 2 },
  hoursBox: { backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 18, marginTop: 10 },
  hoursTitle: { color: '#FFF', fontSize: 13, fontWeight: 'bold', marginBottom: 8 },
  hoursText: { color: COLORS.textSecondary, fontSize: 12, lineHeight: 22 },
  sectionTitle: { color: '#FFF', fontSize: 15, fontWeight: 'bold', marginBottom: 14, marginTop: 10 },
  contactGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  miniCard: { backgroundColor: COLORS.card, width: '30%', padding: 12, borderRadius: 12, alignItems: 'center' },
  miniIcon: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  miniLabel: { color: '#FFF', fontSize: 12, fontWeight: '500' },
  inputBox: { marginBottom: 25 },
  input: { backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 12, paddingHorizontal: 15, height: 50, color: '#FFF', fontSize: 14, marginTop: 8 },
  faqCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, padding: 16, borderRadius: 12, marginBottom: 10 },
  faqQuestion: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },
  faqAnswer: { color: COLORS.textSecondary, fontSize: 13, marginTop: 8, lineHeight: 18 },
});
