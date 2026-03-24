import React, { useState } from 'react';
import {
  StyleSheet, Text, View, TouchableOpacity,
  SafeAreaView, ScrollView, Alert, ActivityIndicator
} from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { ArrowLeft, MapPin, Navigation, Clock, Package, DollarSign, ChevronRight, Info } from 'lucide-react-native';
import { logisticsService } from '../../core/api/api';

export default function PoolOfferScreen({ route, navigation }) {
  const { poolData } = route.params || {
    poolData: {
      id: 'PL-2041',
      coletas: 3,
      entregas: 3,
      distancia: '22 km',
      tempo: '1h 35min',
      ganho: 128.00,
      veiculo: 'Pickup / Utilitário leve',
      paradas: [
        { id: 1, type: 'pickup', local: 'Lauro de Freitas', cliente: 'Locador A' },
        { id: 2, type: 'pickup', local: 'Itinga', cliente: 'Locador B' },
        { id: 3, type: 'pickup', local: 'Salvador', cliente: 'Locador C' },
        { id: 4, type: 'delivery', local: 'Camaçari', cliente: 'Obra A' },
      ]
    }
  };

  const [loading, setLoading] = useState(false);

  const handleAccept = async () => {
    setLoading(true);
    try {
      // await logisticsService.acceptPool(poolData.id);
      Alert.alert('Rota Aceita! 🚀', 'A rota foi vinculada ao seu perfil. Prepare o veículo e inicie o deslocamento.', [
        { text: 'Ver Rota Completa', onPress: () => navigation.navigate('RouteExecution', { poolId: poolData.id }) }
      ]);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível aceitar esta rota no momento.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={26} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Nova Rota Disponível</Text>
        <View style={{ width: 26 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>MODALIDADE: POOL LOGÍSTICO</Text>
        </View>

        <View style={styles.mainCard}>
          <View style={styles.earningsRow}>
            <View>
              <Text style={styles.label}>Ganho Total Estimado</Text>
              <Text style={styles.earningsValue}>R$ {poolData.ganho.toFixed(2)}</Text>
            </View>
            <View style={styles.iconCircle}>
              <DollarSign color={COLORS.primary} size={32} />
            </View>
          </View>

          <View style={styles.metricsGrid}>
            <View style={styles.metricItem}>
              <Package color={COLORS.textSecondary} size={20} />
              <Text style={styles.metricLabel}>{poolData.coletas} Coletas</Text>
            </View>
            <View style={styles.metricItem}>
              <Navigation color={COLORS.textSecondary} size={20} />
              <Text style={styles.metricLabel}>{poolData.distancia}</Text>
            </View>
            <View style={styles.metricItem}>
              <Clock color={COLORS.textSecondary} size={20} />
              <Text style={styles.metricLabel}>{poolData.tempo}</Text>
            </View>
          </View>
        </View>

        <View style={styles.infoBox}>
          <Info color={COLORS.primary} size={18} />
          <Text style={styles.infoText}>
            Veículo Recomendado: <Text style={{ fontWeight: 'bold', color: '#FFF' }}>{poolData.veiculo}</Text>
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Sequência da Rota</Text>
        <View style={styles.routeTimeline}>
          {poolData.paradas.map((stop, index) => (
            <View key={stop.id} style={styles.timelineItem}>
              <View style={styles.timelineIndicators}>
                <View style={[styles.dot, { backgroundColor: stop.type === 'pickup' ? COLORS.primary : '#4CAF50' }]} />
                {index < poolData.paradas.length - 1 && <View style={styles.line} />}
              </View>
              <View style={styles.stopContent}>
                <Text style={styles.stopType}>{stop.type === 'pickup' ? 'COLETA' : 'ENTREGA'}</Text>
                <Text style={styles.stopLocal}>{stop.local}</Text>
                <Text style={styles.stopClient}>{stop.cliente}</Text>
              </View>
              <ChevronRight color="rgba(255,255,255,0.1)" size={20} />
            </View>
          ))}
        </View>

        <TouchableOpacity 
          style={styles.acceptBtn} 
          onPress={handleAccept}
          disabled={loading}
        >
          {loading ? <ActivityIndicator color="#FFF" /> : (
            <Text style={styles.acceptBtnText}>Aceitar esta Rota</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.declineBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.declineBtnText}>Recusar Oferta</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', 
    paddingHorizontal: 20, paddingVertical: 15, backgroundColor: COLORS.card 
  },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  scroll: { padding: 20 },
  badge: { 
    alignSelf: 'flex-start', backgroundColor: 'rgba(249,106,5,0.1)', 
    paddingHorizontal: 15, paddingVertical: 6, borderRadius: 20, marginBottom: 20,
    borderWidth: 1, borderColor: 'rgba(249,106,5,0.3)'
  },
  badgeText: { color: COLORS.primary, fontSize: 10, fontWeight: 'bold', letterSpacing: 1 },
  mainCard: { backgroundColor: COLORS.card, padding: 20, borderRadius: SIZES.radius, marginBottom: 15 },
  earningsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 },
  label: { color: COLORS.textSecondary, fontSize: 12, marginBottom: 5 },
  earningsValue: { color: '#FFF', fontSize: 32, fontWeight: 'bold' },
  iconCircle: { width: 60, height: 60, borderRadius: 30, backgroundColor: 'rgba(249,106,5,0.1)', alignItems: 'center', justifyContent: 'center' },
  metricsGrid: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: 20, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)' },
  metricItem: { flexDirection: 'row', alignItems: 'center' },
  metricLabel: { color: '#FFF', fontSize: 13, fontWeight: 'bold', marginLeft: 8 },
  infoBox: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.03)', 
    padding: 15, borderRadius: 10, marginBottom: 25, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)'
  },
  infoText: { color: COLORS.textSecondary, fontSize: 13, marginLeft: 10 },
  sectionTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 20 },
  routeTimeline: { marginBottom: 30 },
  timelineItem: { flexDirection: 'row', marginBottom: 5, paddingVertical: 10 },
  timelineIndicators: { alignItems: 'center', marginRight: 15, width: 20 },
  dot: { width: 10, height: 10, borderRadius: 5, marginTop: 5 },
  line: { width: 2, flex: 1, backgroundColor: 'rgba(255,255,255,0.1)', marginVertical: 5 },
  stopContent: { flex: 1 },
  stopType: { color: COLORS.textSecondary, fontSize: 10, fontWeight: 'bold', letterSpacing: 0.5 },
  stopLocal: { color: '#FFF', fontSize: 15, fontWeight: 'bold', marginTop: 2 },
  stopClient: { color: COLORS.textSecondary, fontSize: 12, marginTop: 2 },
  acceptBtn: { 
    backgroundColor: COLORS.primary, height: 65, borderRadius: SIZES.radius, 
    alignItems: 'center', justifyContent: 'center', marginTop: 20,
    elevation: 8, shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8
  },
  acceptBtnText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  declineBtn: { padding: 20, alignItems: 'center' },
  declineBtnText: { color: COLORS.textSecondary, fontSize: 14, fontWeight: 'bold' }
});
