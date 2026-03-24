import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Platform,
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { ArrowLeft, Package, MapPin, Truck, CheckCircle, Clock, ChevronRight } from 'lucide-react-native';

const STATUS_STEPS = [
  { id: 1, label: 'Pagamento Confirmado', date: '21 Mar, 08:30', completed: true, icon: CheckCircle },
  { id: 2, label: 'Equipamento em Preparação', date: '21 Mar, 10:15', completed: true, icon: Package },
  { id: 3, label: 'Saiu para Entrega', date: '21 Mar, 11:45', completed: true, icon: Truck },
  { id: 4, label: 'A caminho (Pool Logístico)', date: 'Previsão: 14:00', completed: false, icon: Clock },
  { id: 5, label: 'Entregue no Local', date: '-', completed: false, icon: MapPin },
];

const OrderTrackingScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Rastreamento do Pedido</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Card Resumo do Pedido */}
        <View style={styles.orderCard}>
          <View style={styles.orderHeader}>
            <View>
              <Text style={styles.orderLabel}>Pedido #LB-9832</Text>
              <Text style={styles.equipmentName}>Escavadeira Hidráulica 20T</Text>
            </View>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>Em Trânsito</Text>
            </View>
          </View>
          
          <View style={styles.divider} />

          <View style={styles.locationRow}>
            <MapPin color={COLORS.primary} size={18} />
            <Text style={styles.locationText}>Canteiro de Obras - Setor Norte, São Paulo</Text>
          </View>
        </View>

        {/* Linha do Tempo */}
        <Text style={styles.sectionTitle}>Status do Equipamento</Text>
        <View style={styles.timelineContainer}>
          {STATUS_STEPS.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === STATUS_STEPS.length - 1;
            
            return (
              <View key={step.id} style={styles.timelineItem}>
                <View style={styles.timelineLeft}>
                  <View style={[
                    styles.timelineDot,
                    step.completed ? styles.dotCompleted : styles.dotPending
                  ]}>
                    <Icon 
                      size={14} 
                      color={step.completed ? '#FFF' : COLORS.textSecondary} 
                    />
                  </View>
                  {!isLast && (
                    <View style={[
                      styles.timelineLine,
                      step.completed ? styles.lineCompleted : styles.linePending
                    ]} />
                  )}
                </View>
                
                <View style={styles.timelineRight}>
                  <Text style={[
                    styles.stepLabel,
                    step.completed ? styles.textCompleted : styles.textPending
                  ]}>
                    {step.label}
                  </Text>
                  <Text style={styles.stepDate}>{step.date}</Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* Ações de Suporte */}
        <TouchableOpacity style={styles.supportButton} onPress={() => navigation.navigate('Support')}>
          <View style={styles.supportIconBox}>
            <Clock color={COLORS.primary} size={20} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.supportTitle}>Precisa de ajuda com a entrega?</Text>
            <Text style={styles.supportSub}>Fale com o suporte técnico da LocaBuild</Text>
          </View>
          <ChevronRight color={COLORS.textSecondary} size={18} />
        </TouchableOpacity>

        {/* Botão Mapa (Pool Logístico) */}
        <TouchableOpacity style={styles.mapButton} onPress={() => navigation.navigate('PoolRoute')}>
          <Text style={styles.mapButtonText}>Ver Mapa em Tempo Real</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 0 : 20,
    paddingBottom: 20,
    backgroundColor: COLORS.card,
  },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  content: { padding: 20 },
  orderCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 20,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  orderLabel: { color: COLORS.textSecondary, fontSize: 12, textTransform: 'uppercase', letterSpacing: 1 },
  equipmentName: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginTop: 4 },
  statusBadge: { backgroundColor: 'rgba(59, 130, 246, 0.2)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  statusText: { color: '#3B82F6', fontSize: 12, fontWeight: 'bold' },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.05)', marginVertical: 15 },
  locationRow: { flexDirection: 'row', alignItems: 'center' },
  locationText: { color: COLORS.textSecondary, fontSize: 13, marginLeft: 10, flex: 1 },
  sectionTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 20 },
  timelineContainer: { paddingLeft: 10 },
  timelineItem: { flexDirection: 'row', height: 75 },
  timelineLeft: { alignItems: 'center', marginRight: 20, width: 30 },
  timelineDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  dotCompleted: { backgroundColor: COLORS.primary },
  dotPending: { backgroundColor: COLORS.card, borderWidth: 2, borderColor: 'rgba(255,255,255,0.1)' },
  timelineLine: { width: 2, position: 'absolute', top: 28, bottom: -5 },
  lineCompleted: { backgroundColor: COLORS.primary },
  linePending: { backgroundColor: 'rgba(255,255,255,0.1)' },
  timelineRight: { flex: 1, paddingTop: 4 },
  stepLabel: { fontSize: 14, fontWeight: 'bold' },
  textCompleted: { color: '#FFF' },
  textPending: { color: COLORS.textSecondary },
  stepDate: { color: COLORS.textSecondary, fontSize: 12, marginTop: 4 },
  supportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    padding: 20,
    borderRadius: 16,
    marginTop: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  supportIconBox: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,193,7,0.1)', justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  supportTitle: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },
  supportSub: { color: COLORS.textSecondary, fontSize: 12, marginTop: 2 },
  mapButton: {
    backgroundColor: COLORS.primary,
    height: 55,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 40,
  },
  mapButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
});

export default OrderTrackingScreen;
