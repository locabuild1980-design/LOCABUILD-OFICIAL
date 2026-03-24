import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet, Text, View, TouchableOpacity,
  SafeAreaView, Dimensions, ActivityIndicator, Image
} from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_DEFAULT, UrlTile } from 'react-native-maps';
import { COLORS, SIZES } from '../../core/theme';
import { 
  ArrowLeft, Navigation, MapPin, Phone, 
  MessageSquare, Clock, Package, CheckCircle2 
} from 'lucide-react-native';
import { transportService } from '../../core/api/api';

const { width, height } = Dimensions.get('window');

export default function TrackingScreen({ navigation, route }) {
  const { orderId } = route.params || { orderId: 'PED_999' };
  
  const [loading, setLoading] = useState(true);
  const [driverPos, setDriverPos] = useState({ latitude: -12.9704, longitude: -38.5124 });
  const [status, setStatus] = useState('Em Trânsito');
  const [eta, setEta] = useState('12 min');

  const mapRef = useRef(null);

  // Destino (Exemplo: Lauro de Freitas)
  const destination = { latitude: -12.8904, longitude: -38.3224 };
  const pickup = { latitude: -12.9704, longitude: -38.5124 };

  // Simulação de movimento do motorista
  useEffect(() => {
    setLoading(false);
    const interval = setInterval(() => {
      setDriverPos(prev => ({
        latitude: prev.latitude + (destination.latitude - prev.latitude) * 0.05,
        longitude: prev.longitude + (destination.longitude - prev.longitude) * 0.05,
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>
      {/* Mapa */}
      <MapView
        ref={mapRef}
        provider={PROVIDER_DEFAULT}
        style={styles.map}
        initialRegion={{
          latitude: -12.9304,
          longitude: -38.4124,
          latitudeDelta: 0.15,
          longitudeDelta: 0.15,
        }}
      >
        <UrlTile urlTemplate="https://a.tile.openstreetmap.org/{z}/{x}/{y}.png" maximumZ={19} />

        {/* Marcador Pickup */}
        <Marker coordinate={pickup} title="Retirada">
           <View style={[styles.markerCircle, { backgroundColor: '#FFD700' }]}>
              <Package color="#000" size={14} />
           </View>
        </Marker>

        {/* Marcador Destino */}
        <Marker coordinate={destination} title="Sua Obra">
           <View style={[styles.markerCircle, { backgroundColor: COLORS.primary }]}>
              <MapPin color="#FFF" size={14} />
           </View>
        </Marker>

        {/* Ícone do Motorista / Veículo */}
        <Marker coordinate={driverPos} anchor={{ x: 0.5, y: 0.5 }}>
           <View style={styles.driverContainer}>
              <Navigation color="#FFF" size={20} style={{ transform: [{ rotate: '45deg' }] }} />
           </View>
        </Marker>

        {/* Linha da Rota */}
        <Polyline 
           coordinates={[pickup, driverPos, destination]} 
           strokeColor={COLORS.primary} 
           strokeWidth={4} 
           lineDashPattern={[5, 5]}
        />
      </MapView>

      {/* UI Overlay */}
      <SafeAreaView style={styles.overlay}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
           <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>

        {/* Card do Motorista */}
        <View style={styles.infoCard}>
           <View style={styles.statusRow}>
              <View style={styles.statusBadge}>
                 <Text style={styles.statusText}>{status}</Text>
              </View>
              <View style={styles.etaBox}>
                 <Clock color={COLORS.primary} size={14} />
                 <Text style={styles.etaText}>Chega em {eta}</Text>
              </View>
           </View>

           <View style={styles.driverDetails}>
              <View style={styles.avatar}>
                 <CheckCircle2 color={COLORS.primary} size={14} style={styles.verified} />
              </View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                 <Text style={styles.driverName}>Raimundo Nonato</Text>
                 <Text style={styles.vehicleInfo}>Caminhão Munck • PLACA: PRB-4050</Text>
              </View>
              <View style={styles.actions}>
                 <TouchableOpacity style={styles.actionIcon}><Phone color="#FFF" size={20} /></TouchableOpacity>
                 <TouchableOpacity style={styles.actionIcon}><MessageSquare color="#FFF" size={20} /></TouchableOpacity>
              </View>
           </View>

           <View style={styles.divider} />

           <View style={styles.addressRow}>
              <View style={styles.dotLine}>
                 <View style={styles.dot} />
                 <View style={styles.line} />
                 <View style={[styles.dot, { backgroundColor: COLORS.primary }]} />
              </View>
              <View style={{ flex: 1, marginLeft: 15 }}>
                 <Text style={styles.addressTitle}>Local de Entrega</Text>
                 <Text style={styles.addressSub}>Cond. Alphaville 1, Lauro de Freitas - BA</Text>
              </View>
           </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  map: { width: width, height: height },
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, paddingHorizontal: 20 },
  backBtn: { width: 45, height: 45, borderRadius: 23, backgroundColor: 'rgba(16, 14, 55, 0.8)', justifyContent: 'center', alignItems: 'center', marginTop: 10 },
  
  markerCircle: { width: 30, height: 30, borderRadius: 15, justifyContent: 'center', alignItems: 'center', borderWeight: 2, borderColor: '#FFF' },
  driverContainer: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#2196F3', justifyContent: 'center', alignItems: 'center', borderWidth: 3, borderColor: '#FFF' },
  
  infoCard: {
    position: 'absolute', bottom: 40, left: 20, right: 20,
    backgroundColor: COLORS.card, borderRadius: 24, padding: 20,
    shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.3, shadowRadius: 20, elevation: 10,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)',
  },
  statusRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  statusBadge: { backgroundColor: 'rgba(33, 150, 243, 0.15)', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 50 },
  statusText: { color: '#2196F3', fontSize: 11, fontWeight: 'bold', textTransform: 'uppercase' },
  etaBox: { flexDirection: 'row', alignItems: 'center' },
  etaText: { color: COLORS.primary, fontSize: 13, fontWeight: 'bold', marginLeft: 6 },

  driverDetails: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: 'rgba(255,255,255,0.1)', justifyContent: 'center', alignItems: 'center' },
  verified: { position: 'absolute', bottom: 0, right: 0, backgroundColor: COLORS.background, borderRadius: 10 },
  driverName: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  vehicleInfo: { color: COLORS.textSecondary, fontSize: 11, marginTop: 2 },
  actions: { flexDirection: 'row' },
  actionIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.05)', justifyContent: 'center', alignItems: 'center', marginLeft: 8 },

  divider: { width: '100%', height: 1, backgroundColor: 'rgba(255,255,255,0.06)', marginVertical: 18 },
  addressRow: { flexDirection: 'row', alignItems: 'center' },
  dotLine: { alignItems: 'center', width: 20 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.textSecondary },
  line: { width: 1, height: 15, backgroundColor: 'rgba(255,255,255,0.1)', marginVertical: 3 },
  addressTitle: { color: COLORS.textSecondary, fontSize: 11 },
  addressSub: { color: '#FFF', fontSize: 13, marginTop: 2, fontWeight: '500' },
});
