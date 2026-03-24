import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, ScrollView, Alert } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { ArrowLeft, CreditCard, Plus, Trash2, CheckCircle, Star, Key } from 'lucide-react-native';

const CARDS_MOCK = [
  { id: '1', brand: 'Visa', last4: '4242', isDefault: true },
  { id: '2', brand: 'Mastercard', last4: '0000', isDefault: false },
];

export default function PaymentsScreen({ navigation }) {
  const [cards, setCards] = useState(CARDS_MOCK);
  const pix = 'joao@email.com';

  const removeCard = (id) => {
    Alert.alert('Remover cartão?', 'Esta ação não pode ser desfeita.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Remover', style: 'destructive', onPress: () => setCards(c => c.filter(cx => cx.id !== id)) },
    ]);
  };

  const setDefault = (id) => setCards(c => c.map(cx => ({ ...cx, isDefault: cx.id === id })));

  return (
    <SafeAreaView style={sty.container}>
      <View style={sty.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><ArrowLeft color="#FFF" size={26} /></TouchableOpacity>
        <Text style={sty.headerTitle}>Formas de Pagamento</Text>
        <View style={{ width: 26 }} />
      </View>
      <ScrollView contentContainerStyle={sty.scroll}>

        <Text style={sty.sectionTitle}>Cartões Cadastrados</Text>
        {cards.map(card => (
          <View key={card.id} style={sty.cardItem}>
            <View style={sty.cardIcon}><CreditCard color={COLORS.primary} size={22} /></View>
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Text style={sty.cardBrand}>{card.brand} •••• {card.last4}</Text>
              {card.isDefault && (
                <View style={sty.defaultBadge}>
                  <CheckCircle color="#4CAF50" size={12} />
                  <Text style={sty.defaultText}>Principal</Text>
                </View>
              )}
            </View>
            {!card.isDefault && (
              <TouchableOpacity style={sty.iconBtn} onPress={() => setDefault(card.id)}>
                <Star color={COLORS.textSecondary} size={18} />
              </TouchableOpacity>
            )}
            <TouchableOpacity style={sty.iconBtn} onPress={() => removeCard(card.id)}>
              <Trash2 color="#FF4444" size={18} />
            </TouchableOpacity>
          </View>
        ))}
        <TouchableOpacity style={sty.addCard} onPress={() => Alert.alert('Adicionar cartão', 'Integração com gateway de pagamento (tokenização).')}>
          <Plus color={COLORS.primary} size={20} />
          <Text style={sty.addCardText}>Adicionar novo cartão</Text>
        </TouchableOpacity>

        <Text style={sty.sectionTitle}>PIX</Text>
        <View style={sty.pixCard}>
          <Key color={COLORS.primary} size={20} />
          <View style={{ flex: 1, marginLeft: 14 }}>
            <Text style={sty.pixLabel}>Chave PIX cadastrada</Text>
            <Text style={sty.pixKey}>{pix}</Text>
          </View>
        </View>

        <View style={sty.infoBox}>
          <Text style={sty.infoText}>
            💳 Os dados completos do seu cartão são protegidos por tokenização e não ficam armazenados em nossos servidores.
          </Text>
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
  sectionTitle: { color: '#FFF', fontSize: 15, fontWeight: 'bold', marginBottom: 12, marginTop: 8 },
  cardItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, marginBottom: 10 },
  cardIcon: { width: 42, height: 42, borderRadius: 10, backgroundColor: 'rgba(255,107,0,0.1)', alignItems: 'center', justifyContent: 'center' },
  cardBrand: { color: '#FFF', fontSize: 15, fontWeight: 'bold' },
  defaultBadge: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  defaultText: { color: '#4CAF50', fontSize: 11, marginLeft: 4 },
  iconBtn: { padding: 8 },
  addCard: { flexDirection: 'row', alignItems: 'center', borderStyle: 'dashed', borderWidth: 1.5, borderColor: COLORS.primary, borderRadius: SIZES.radius, padding: 16, marginBottom: 20, backgroundColor: 'rgba(255,107,0,0.04)' },
  addCardText: { color: COLORS.primary, fontSize: 15, marginLeft: 10 },
  pixCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, marginBottom: 16 },
  pixLabel: { color: COLORS.textSecondary, fontSize: 12 },
  pixKey: { color: '#FFF', fontSize: 15, fontWeight: 'bold', marginTop: 2 },
  infoBox: { backgroundColor: 'rgba(255,255,255,0.04)', borderRadius: SIZES.radius, padding: 14 },
  infoText: { color: COLORS.textSecondary, fontSize: 12, lineHeight: 18 },
});
