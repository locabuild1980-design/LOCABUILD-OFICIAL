import React, { useState } from 'react';
import {
  StyleSheet, Text, View, TouchableOpacity,
  SafeAreaView, ScrollView, Animated
} from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { 
  ArrowLeft, MapPin, Truck, Users, 
  ChevronRight, Info, ShieldCheck, Box
} from 'lucide-react-native';

export default function LogisticsSelectionScreen({ navigation, route }) {
  const { equipmentId, basePrice, name } = route.params || { 
    equipmentId: '1', basePrice: 150.00, name: 'Betoneira 400L' 
  };

  const [selected, setSelected] = useState('pool');

  const options = [
    {
      id: 'pickup',
      title: 'Eu vou retirar',
      desc: 'Sem custo de frete. Retirada no endereço do locador.',
      price: 0,
       icon: Box,
      color: '#4CAF50'
    },
    {
      id: 'delivery',
      title: 'Entrega Direta',
      desc: 'O locador entrega direto na sua obra com frete fixo.',
      price: 45.00,
      icon: Truck,
      color: '#2196F3'
    },
    {
      id: 'pool',
      title: 'LocaBuild Pool (Logística Inteligente)',
      desc: 'Nosso sistema encontra o entregador mais próximo. Mais barato e rápido.',
      price: 25.00,
      icon: Users,
      color: COLORS.primary,
      badge: 'MAIS ECONÔMICO'
    }
  ];

  const handleContinue = () => {
    const option = options.find(o => o.id === selected);
    navigation.navigate('Checkout', {
      equipmentId,
      amount: basePrice + option.price,
      name,
      logisticsType: selected,
      logisticsPrice: option.price
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFFFFF" size={26} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Como deseja receber?</Text>
        <View style={{ width: 26 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.sectionTitle}>Escolha a melhor opção de frete</Text>
        
        {options.map((opt) => {
          const Icon = opt.icon;
          const isSelected = selected === opt.id;

          return (
            <TouchableOpacity 
              key={opt.id}
              style={[styles.card, isSelected && styles.cardSelected]}
              onPress={() => setSelected(opt.id)}
              activeOpacity={0.7}
            >
              <View style={[styles.iconBox, { backgroundColor: `${opt.color}15` }]}>
                <Icon color={opt.color} size={24} />
              </View>
              
              <View style={styles.content}>
                <View style={styles.titleRow}>
                   <Text style={[styles.title, isSelected && { color: COLORS.primary }]}>{opt.title}</Text>
                   {opt.badge && (
                      <View style={styles.badge}><Text style={styles.badgeText}>{opt.badge}</Text></View>
                   )}
                </View>
                <Text style={styles.desc}>{opt.desc}</Text>
                <Text style={styles.price}>
                  {opt.price === 0 ? 'GRÁTIS' : `+ R$ ${opt.price.toFixed(2).replace('.', ',')}`}
                </Text>
              </View>

              <View style={styles.radio}>
                <View style={[styles.radioInner, isSelected && styles.radioActive]} />
              </View>
            </TouchableOpacity>
          );
        })}

        <View style={styles.infoBox}>
          <ShieldCheck color={COLORS.textSecondary} size={16} />
          <Text style={styles.infoText}>
            Independente da escolha, a LocaBuild garante a conferência do equipamento no check-in.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
          <View style={styles.totalRow}>
             <Text style={styles.totalLabel}>Total Estimado:</Text>
             <Text style={styles.totalValue}>
                R$ {(basePrice + options.find(o => o.id === selected).price).toFixed(2).replace('.', ',')}
             </Text>
          </View>
          <TouchableOpacity style={styles.continueBtn} onPress={handleContinue}>
             <Text style={styles.continueBtnText}>Ir para Pagamento</Text>
             <ChevronRight color="#FFF" size={20} />
          </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 16, backgroundColor: COLORS.card,
  },
  headerTitle: { color: '#FFFFFF', fontSize: 17, fontWeight: 'bold' },
  scroll: { padding: 20 },
  sectionTitle: { color: COLORS.textSecondary, fontSize: 13, fontWeight: 'bold', marginBottom: 20, textTransform: 'uppercase' },

  card: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card,
    borderRadius: 20, padding: 16, marginBottom: 15,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)',
  },
  cardSelected: { borderColor: COLORS.primary, backgroundColor: 'rgba(255,107,0,0.03)' },
  iconBox: { width: 50, height: 50, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
  content: { flex: 1, marginLeft: 15 },
  titleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  title: { color: '#FFF', fontSize: 15, fontWeight: 'bold' },
  badge: { backgroundColor: 'rgba(255,107,0,0.15)', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, marginLeft: 8 },
  badgeText: { color: COLORS.primary, fontSize: 8, fontWeight: '900' },
  desc: { color: COLORS.textSecondary, fontSize: 12, lineHeight: 18 },
  price: { color: '#FFF', fontSize: 14, fontWeight: 'bold', marginTop: 8 },

  radio: { width: 20, height: 20, borderRadius: 10, borderWeight: 2, borderColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: 'transparent' },
  radioActive: { backgroundColor: COLORS.primary },

  infoBox: { flexDirection: 'row', alignItems: 'center', marginTop: 10, padding: 10 },
  infoText: { color: COLORS.textSecondary, fontSize: 11, marginLeft: 8, flex: 1 },

  footer: { backgroundColor: COLORS.card, padding: 20, borderTopLeftRadius: 30, borderTopRightRadius: 30 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  totalLabel: { color: COLORS.textSecondary, fontSize: 14 },
  totalValue: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  continueBtn: {
    backgroundColor: COLORS.primary, height: 60, borderRadius: 18,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
  },
  continueBtnText: { color: '#FFF', fontSize: 17, fontWeight: 'bold', marginRight: 10 },
});
