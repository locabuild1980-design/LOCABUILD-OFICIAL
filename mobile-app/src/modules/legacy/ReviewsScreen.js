import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, ScrollView, FlatList } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { ArrowLeft, Star, Award } from 'lucide-react-native';

const REVIEWS = [
  { id: '1', author: 'Carlos M.', role: 'Locatário', rating: 5, comment: 'Equipamento em ótimo estado, entrega no prazo. Recomendo!', date: '15/03/2026' },
  { id: '2', author: 'Ana P.', role: 'Locatário', rating: 4, comment: 'Boa comunicação, mas a retirada atrasou 30 minutos.', date: '10/03/2026' },
  { id: '3', author: 'Roberto S.', role: 'Locatário', rating: 5, comment: 'Excelente! Tudo funcionando perfeitamente.', date: '05/03/2026' },
];

const DIST = { 5: 8, 4: 3, 3: 1, 2: 0, 1: 0 };
const TOTAL = Object.values(DIST).reduce((a, b) => a + b, 0);
const AVG = Object.entries(DIST).reduce((a, [k, v]) => a + Number(k) * v, 0) / TOTAL;

const Stars = ({ rating, size = 16 }) => (
  <View style={{ flexDirection: 'row' }}>
    {[1, 2, 3, 4, 5].map(i => (
      <Star key={i} color={i <= rating ? '#FFC107' : 'rgba(255,255,255,0.1)'} fill={i <= rating ? '#FFC107' : 'none'} size={size} />
    ))}
  </View>
);

export default function ReviewsScreen({ navigation }) {
  return (
    <SafeAreaView style={sty.container}>
      <View style={sty.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><ArrowLeft color="#FFF" size={26} /></TouchableOpacity>
        <Text style={sty.headerTitle}>Avaliações</Text>
        <View style={{ width: 26 }} />
      </View>
      <ScrollView contentContainerStyle={sty.scroll}>

        {/* Resumo */}
        <View style={sty.resumeCard}>
          <View style={{ alignItems: 'center', marginRight: 24 }}>
            <Text style={sty.avgNum}>{AVG.toFixed(1)}</Text>
            <Stars rating={Math.round(AVG)} size={18} />
            <Text style={sty.totalText}>{TOTAL} avaliações</Text>
          </View>
          <View style={{ flex: 1 }}>
            {[5, 4, 3, 2, 1].map(n => (
              <View key={n} style={sty.barRow}>
                <Text style={sty.barLabel}>{n}</Text>
                <View style={sty.barBg}>
                  <View style={[sty.barFill, { width: `${(DIST[n] / TOTAL) * 100}%` }]} />
                </View>
                <Text style={sty.barCount}>{DIST[n]}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Selos */}
        <View style={sty.selosRow}>
          {['Pontual', 'Boa comunicação', 'Verificado'].map(s => (
            <View key={s} style={sty.seBadge}><Award color={COLORS.primary} size={12} /><Text style={sty.seText}>{s}</Text></View>
          ))}
        </View>

        <Text style={sty.sectionTitle}>Feedbacks recebidos</Text>
        {REVIEWS.map(r => (
          <View key={r.id} style={sty.reviewCard}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
              <View>
                <Text style={sty.revAuthor}>{r.author}</Text>
                <Text style={sty.revRole}>{r.role}</Text>
              </View>
              <Stars rating={r.rating} />
            </View>
            <Text style={sty.revComment}>{r.comment}</Text>
            <Text style={sty.revDate}>{r.date}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const sty = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 16, backgroundColor: COLORS.card, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.06)' },
  headerTitle: { color: '#FFF', fontSize: 17, fontWeight: 'bold' },
  scroll: { padding: 20, paddingBottom: 40 },
  resumeCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: SIZES.radius * 1.2, padding: 20, marginBottom: 16 },
  avgNum: { color: '#FFF', fontSize: 48, fontWeight: 'bold' },
  totalText: { color: COLORS.textSecondary, fontSize: 12, marginTop: 4 },
  barRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
  barLabel: { color: COLORS.textSecondary, fontSize: 12, width: 14, textAlign: 'right', marginRight: 8 },
  barBg: { flex: 1, height: 6, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 3, overflow: 'hidden' },
  barFill: { height: '100%', backgroundColor: '#FFC107', borderRadius: 3 },
  barCount: { color: COLORS.textSecondary, fontSize: 11, marginLeft: 8, width: 16 },
  selosRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 20 },
  seBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,107,0,0.1)', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5, marginRight: 8, marginBottom: 8 },
  seText: { color: COLORS.primary, fontSize: 12, marginLeft: 5, fontWeight: 'bold' },
  sectionTitle: { color: '#FFF', fontSize: 15, fontWeight: 'bold', marginBottom: 12 },
  reviewCard: { backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, marginBottom: 12 },
  revAuthor: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },
  revRole: { color: COLORS.textSecondary, fontSize: 12 },
  revComment: { color: COLORS.textSecondary, fontSize: 14, lineHeight: 20, marginVertical: 8 },
  revDate: { color: 'rgba(255,255,255,0.3)', fontSize: 11 },
});
