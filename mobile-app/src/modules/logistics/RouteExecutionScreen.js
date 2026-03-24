import React, { useState } from 'react';
import {
  StyleSheet, Text, View, TouchableOpacity,
  SafeAreaView, ScrollView, Alert, FlatList, Image, Linking
} from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { 
  ArrowLeft, MapPin, CheckCircle, Navigation2, 
  Phone, MessageSquare, Camera, ChevronRight, ListChecks, Info
} from 'lucide-react-native';

export default function RouteExecutionScreen({ route, navigation }) {
  const { poolId } = route.params || { poolId: 'PL-2041' };
  
  // Mock de paradas da rota consolidada
  const [stops, setStops] = useState([
    { id: 1, type: 'pickup', local: 'Lauro de Freitas', cliente: 'Locador A', endereco: 'Rua das Flores, 123', status: 'completed', time: '14:10' },
    { id: 2, type: 'pickup', local: 'Itinga', cliente: 'Locador B', endereco: 'Av. Santos Dumont, 4500', status: 'arrived' },
    { id: 3, type: 'pickup', local: 'Salvador', cliente: 'Locador C', endereco: 'Rua Chile, 10', status: 'pending' },
    { id: 4, type: 'delivery', local: 'Camaçari', cliente: 'Obra 1', endereco: 'Rodovia BA-099, KM 12', status: 'pending' },
    { id: 5, type: 'delivery', local: 'Abrantes', cliente: 'Obra 2', endereco: 'Catu de Abrantes, s/n', status: 'pending' },
  ]);

  const activeIndex = stops.findIndex(s => s.status === 'arrived' || s.status === 'pending' && stops[stops.indexOf(s)-1]?.status === 'completed');
  const currentStop = stops[1]; // Mantendo índice 1 como fixo para o mockup da demo

  const handleAction = () => {
    if (currentStop.status === 'arrived') {
      // Navega para o fluxo de inspeção obrigatório
      navigation.navigate('Inspection', { 
        type: currentStop.type === 'pickup' ? 'checkin' : 'checkout', 
        orderId: 'LB-1045',
        stopData: currentStop
      });
    } else {
      Alert.alert('A caminho', 'Siga o mapa até o destino.');
    }
  };

  const openMaps = () => {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(currentStop.endereco)}`;
    Linking.openURL(url);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER OPERACIONAL */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerSub}>ROTA EM CURSO</Text>
          <Text style={styles.headerTitle}>#{poolId}</Text>
        </View>
        <TouchableOpacity style={styles.mapCircle} onPress={openMaps}>
           <Navigation2 color={COLORS.primary} size={20} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        
        {/* CARD DA PARADA ATUAL */}
        <View style={styles.activeCard}>
           <View style={styles.activeHeader}>
             <View style={[styles.stopTypeBadge, { backgroundColor: currentStop.type === 'pickup' ? 'rgba(249,106,5,0.1)' : 'rgba(76,175,80,0.1)' }]}>
                <Text style={[styles.stopTypeBadgeText, { color: currentStop.type === 'pickup' ? COLORS.primary : '#4CAF50' }]}>
                  {currentStop.type === 'pickup' ? 'PRÓXIMA COLETA' : 'PRÓXIMA ENTREGA'}
                </Text>
             </View>
             <View style={styles.arrivedBadge}>
                <View style={styles.pulseDot} />
                <Text style={styles.arrivedText}>CHEGOU NO LOCAL</Text>
             </View>
           </View>

           <Text style={styles.mainLocal}>{currentStop.local}</Text>
           <Text style={styles.mainAddress}>{currentStop.endereco}</Text>

           <View style={styles.clientBox}>
              <View style={styles.avatar}>
                 <Text style={styles.avatarText}>{currentStop.cliente.charAt(currentStop.cliente.length - 1)}</Text>
              </View>
              <View style={styles.clientInfo}>
                 <Text style={styles.clientName}>{currentStop.cliente}</Text>
                 <Text style={styles.clientLabel}>Ponto de Parada {currentStop.id}</Text>
              </View>
              <View style={styles.actionRow}>
                 <TouchableOpacity style={styles.iconBtn}><Phone color="#FFF" size={18} /></TouchableOpacity>
                 <TouchableOpacity style={styles.iconBtn}><MessageSquare color="#FFF" size={18} /></TouchableOpacity>
              </View>
           </View>

           <View style={styles.instructionBox}>
              <Info color={COLORS.primary} size={16} />
              <Text style={styles.instructionText}>Verifique se o equipamento está pronto antes de iniciar o checklist.</Text>
           </View>

           <TouchableOpacity style={styles.primaryAction} onPress={handleAction}>
              <Camera color="#FFF" size={20} />
              <Text style={styles.primaryActionText}>Iniciar Checklist Individual</Text>
              <ChevronRight color="#FFF" size={20} />
           </TouchableOpacity>
        </View>

        {/* LISTA COMPLETA DA ROTA */}
        <Text style={styles.sectionTitle}>Cronograma da Rota</Text>
        <View style={styles.timeline}>
          {stops.map((stop, index) => (
            <View key={stop.id} style={[styles.timelineItem, stop.status === 'completed' && { opacity: 0.5 }]}>
               <View style={styles.timelineIndicators}>
                  <View style={[
                    styles.timelineDot, 
                    stop.status === 'completed' ? styles.dotCompleted : 
                    stop.status === 'arrived' ? styles.dotActive : styles.dotPending
                  ]}>
                    {stop.status === 'completed' && <CheckCircle color="#FFF" size={12} />}
                  </View>
                  {index < stops.length - 1 && <View style={styles.timelineLine} />}
               </View>
               
               <View style={styles.stopInfo}>
                  <View style={styles.stopTextRow}>
                    <Text style={[styles.stopTitle, stop.status === 'arrived' && { color: COLORS.primary }]}>
                      {stop.type === 'pickup' ? 'Coleta' : 'Entrega'} - {stop.local}
                    </Text>
                    {stop.time && <Text style={styles.stopTime}>{stop.time}</Text>}
                  </View>
                  <Text style={styles.stopSub}>{stop.cliente}</Text>
               </View>
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.cancelBtn}>
           <Text style={styles.cancelBtnText}>Relatar Problema na Rota</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', 
    paddingHorizontal: 20, paddingVertical: 20, backgroundColor: COLORS.card,
    borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)'
  },
  headerTitleContainer: { alignItems: 'center' },
  headerSub: { color: COLORS.textSecondary, fontSize: 10, fontWeight: 'bold', letterSpacing: 1 },
  headerTitle: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  backBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  mapCircle: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(249,106,5,0.1)', alignItems: 'center', justifyContent: 'center' },
  scroll: { padding: 20 },
  
  activeCard: { backgroundColor: COLORS.card, padding: 25, borderRadius: SIZES.radius, marginBottom: 35, elevation: 10, shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 10 },
  activeHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  stopTypeBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  stopTypeBadgeText: { fontSize: 10, fontWeight: 'bold', letterSpacing: 0.5 },
  arrivedBadge: { flexDirection: 'row', alignItems: 'center' },
  pulseDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#4CAF50', marginRight: 8 },
  arrivedText: { color: '#4CAF50', fontSize: 10, fontWeight: 'bold' },
  
  mainLocal: { color: '#FFF', fontSize: 28, fontWeight: 'bold' },
  mainAddress: { color: COLORS.textSecondary, fontSize: 14, marginTop: 5, lineHeight: 20 },
  
  clientBox: { flexDirection: 'row', alignItems: 'center', marginTop: 25, paddingVertical: 20, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)' },
  avatar: { width: 45, height: 45, borderRadius: 22.5, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  avatarText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  clientInfo: { flex: 1 },
  clientName: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  clientLabel: { color: COLORS.textSecondary, fontSize: 12, marginTop: 2 },
  actionRow: { flexDirection: 'row' },
  iconBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.05)', alignItems: 'center', justifyContent: 'center', marginLeft: 10 },
  
  instructionBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(249,106,5,0.05)', padding: 12, borderRadius: 10, marginTop: 10 },
  instructionText: { color: COLORS.textSecondary, fontSize: 11, marginLeft: 10, flex: 1 },
  
  primaryAction: { 
    height: 65, backgroundColor: COLORS.primary, borderRadius: SIZES.radius, 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 25, marginTop: 30 
  },
  primaryActionText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  
  sectionTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 25 },
  timeline: { paddingLeft: 10, marginBottom: 40 },
  timelineItem: { flexDirection: 'row', marginBottom: 25 },
  timelineIndicators: { alignItems: 'center', marginRight: 20, width: 24 },
  timelineDot: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center', zIndex: 1 },
  dotCompleted: { backgroundColor: '#4CAF50' },
  dotActive: { backgroundColor: COLORS.primary, borderWidth: 3, borderColor: 'rgba(249,106,5,0.3)' },
  dotPending: { backgroundColor: 'rgba(255,255,255,0.1)' },
  timelineLine: { width: 2, flex: 1, backgroundColor: 'rgba(255,255,255,0.05)', position: 'absolute', top: 24, bottom: -25 },
  
  stopInfo: { flex: 1, paddingTop: 2 },
  stopTextRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  stopTitle: { color: '#FFF', fontSize: 15, fontWeight: 'bold' },
  stopTime: { color: COLORS.textSecondary, fontSize: 12 },
  stopSub: { color: COLORS.textSecondary, fontSize: 13, marginTop: 4 },
  
  cancelBtn: { padding: 20, alignItems: 'center', marginBottom: 20 },
  cancelBtnText: { color: '#FF5252', fontSize: 14, fontWeight: 'bold' }
});
