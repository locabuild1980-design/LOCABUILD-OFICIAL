import React, { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet, Text, View, TextInput, TouchableOpacity,
  SafeAreaView, ScrollView, FlatList, ActivityIndicator,
  Modal, Pressable, StatusBar, Dimensions, Image
} from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import {
  Search, Filter, X, MapPin, Star, ChevronDown, 
  Construction, SlidersHorizontal, Zap, Target, Clock, ArrowLeft
} from 'lucide-react-native';

import MapView, { Marker, UrlTile, PROVIDER_DEFAULT } from 'react-native-maps';
import * as Location from 'expo-location';
import { equipmentService } from '../../core/api/api';
import { CATEGORIES } from '../../core/constants/categories';

const { width, height } = Dimensions.get('window');

// ─── Catálogos e Regiões ────────────────────────────────────────────────────────
const CATEGORIAS = [
  { id: 'all', label: 'Todos', icon: Search },
  ...CATEGORIES.map((cat, idx) => ({
    id: String(idx),
    label: cat,
    icon: Construction
  }))
];

const REGIOES = [
  { label: 'Salvador Centro', lat: -12.9704, lng: -38.5023 },
  { label: 'Lauro de Freitas', lat: -12.8944, lng: -38.3242 },
  { label: 'Camaçari', lat: -12.6975, lng: -38.3242 },
  { label: 'Simões Filho', lat: -12.7842, lng: -38.4023 },
  { label: 'Feira de Santana', lat: -12.2664, lng: -38.9664 },
];

const RAIOS = [
  { label: '5 km', value: 5 },
  { label: '10 km', value: 10 },
  { label: '25 km', value: 25 },
  { label: '50 km', value: 50 },
  { label: 'Nacional', value: 9999 },
];

const EquipCard = React.memo(({ item, onPress }) => {
  const statusColor = item.status === 'active' ? '#4CAF50' : '#FF9800';
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.cardImageContainer}>
        <View style={styles.cardIconBox}><Construction color={COLORS.primary} size={30} /></View>
        <View style={[styles.statusIndicator, { backgroundColor: statusColor }]} />
      </View>
      
      <View style={{ flex: 1, marginLeft: 16 }}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardBrand}>{item.brand || 'Geral'}</Text>
          <View style={styles.cardRating}>
             <Star color="#FFC107" fill="#FFC107" size={10} />
             <Text style={styles.ratingValue}>5.0</Text>
          </View>
        </View>
        
        <Text style={styles.cardTitle} numberOfLines={2}>{item.title || item.name}</Text>
        
        <View style={styles.cardMetaRow}>
          <MapPin color={COLORS.textSecondary} size={12} />
          <Text style={styles.cardMetaText}>{item.city || 'Bahia'}</Text>
        </View>

        <View style={styles.cardPriceRow}>
          <Text style={styles.cardPrice}>R$ {item.priceDay?.toFixed(2)}<Text style={styles.perDay}> /dia</Text></Text>
          <View style={[styles.statusBadge, { backgroundColor: `${statusColor}15` }]}>
            <Text style={[styles.statusText, { color: statusColor }]}>{item.status === 'active' ? 'Disponível' : 'Reservado'}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
});

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Todos');
  const [radius, setRadius] = useState(RAIOS[1]);
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(false);
  const [equipments, setEquipments] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [mapRegion, setMapRegion] = useState({
    latitude: -12.6975, 
    longitude: -38.3242,
    latitudeDelta: 0.1,
    longitudeDelta: 0.1,
  });

  useEffect(() => {
    requestLocation();
  }, []);

  useEffect(() => {
    fetchResults();
  }, [category, radius, userLocation]);

  const requestLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const loc = await Location.getCurrentPositionAsync({});
        setUserLocation(loc);
        setMapRegion(prev => ({
          ...prev,
          latitude: loc.coords.latitude,
          longitude: loc.coords.longitude,
        }));
      }
    } catch (err) {
      console.log('Location error:', err);
    }
  };

  const fetchResults = async () => {
    setLoading(true);
    try {
      const params = {
        category: category === 'Todos' ? undefined : category,
        lat: userLocation?.coords?.latitude || mapRegion.latitude,
        lng: userLocation?.coords?.longitude || mapRegion.longitude,
        radius: radius.value
      };
      const resp = await equipmentService.list(params);
      setEquipments(resp.data || []);
    } catch (err) {
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const selectRegion = (reg) => {
    setMapRegion({
      latitude: reg.lat,
      longitude: reg.lng,
      latitudeDelta: 0.08,
      longitudeDelta: 0.08,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* ── MAPA DE FUNDO (FIXO) ── */}
      <View style={styles.mapContainer}>
        <MapView
          provider={PROVIDER_DEFAULT}
          style={styles.map}
          region={mapRegion}
          onRegionChangeComplete={setMapRegion}
        >
          <UrlTile urlTemplate="https://a.tile.openstreetmap.org/{z}/{x}/{y}.png" maximumZ={19} />
          {userLocation && (
            <Marker coordinate={userLocation.coords} title="Minha Localização">
               <View style={styles.userMarker}><View style={styles.userMarkerInner} /></View>
            </Marker>
          )}
          {equipments.map(item => (
            <Marker
              key={`marker-${item.id}`}
              coordinate={{
                latitude: item.lat || mapRegion.latitude + (Math.random() * 0.01 - 0.005),
                longitude: item.lng || mapRegion.longitude + (Math.random() * 0.01 - 0.005)
              }}
              onPress={() => navigation.navigate('EquipmentDetail', { equipmentId: item.id })}
            >
              <View style={styles.equipMarker}>
                 <Text style={styles.markerPrice}>R${item.priceDay}</Text>
              </View>
            </Marker>
          ))}
        </MapView>
      </View>

      {/* ── CAMADA SUPERIOR (FLOATING UI) ── */}
      <View style={styles.floatingHeader}>
        <View style={styles.searchHeader}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backFab}>
            <ArrowLeft color="#FFF" size={24} />
          </TouchableOpacity>
          
          <View style={styles.searchBarFloating}>
            <Search color={COLORS.textSecondary} size={18} />
            <TextInput 
              style={styles.input}
              placeholder="O que você precisa?"
              placeholderTextColor={COLORS.textSecondary}
              value={query}
              onChangeText={setQuery}
            />
          </View>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsLayer}>
          <TouchableOpacity style={styles.filterFab} onPress={() => setShowFilters(true)}>
             <Filter color="#FFF" size={16} />
          </TouchableOpacity>
          {REGIOES.map(reg => (
            <TouchableOpacity key={reg.label} style={styles.regionChip} onPress={() => selectRegion(reg)}>
              <MapPin color={COLORS.primary} size={14} />
              <Text style={styles.chipText}>{reg.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* ── LISTA DESLIZANTE ── */}
      <FlatList 
        data={equipments}
        renderItem={({ item }) => <EquipCard item={item} onPress={() => navigation.navigate('EquipmentDetail', { equipmentId: item.id })} />}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() => (
          <View style={styles.listHeader}>
             <View style={styles.listHandle} />
             <Text style={styles.listTitle}>{equipments.length} Ativos Encontrados</Text>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
             <ActivityIndicator color={COLORS.primary} />
             <Text style={styles.emptyText}>Buscando equipamentos...</Text>
          </View>
        }
      />

      {/* ── Filtros ── */}
      <Modal visible={showFilters} animationType="slide" transparent>
        <Pressable style={styles.modalOverlay} onPress={() => setShowFilters(false)} />
        <View style={styles.filterSheet}>
          <View style={styles.sheetHandle} />
          <Text style={styles.sheetTitle}>Raio de Atuação</Text>
          <View style={styles.radiusRow}>
            {RAIOS.map(r => (
              <TouchableOpacity 
                key={r.label} 
                style={[styles.radiusChip, radius.value === r.value && styles.radiusChipActive]}
                onPress={() => setRadius(r)}
              >
                <Text style={[styles.radiusText, radius.value === r.value && styles.radiusTextActive]}>{r.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity style={styles.applyBtn} onPress={() => setShowFilters(false)}>
            <Text style={styles.applyBtnText}>Ver Resultados</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  mapContainer: { ...StyleSheet.absoluteFillObject, height: height * 0.6 },
  map: { ...StyleSheet.absoluteFillObject },
  
  floatingHeader: { position: 'absolute', top: 50, left: 0, right: 0, zIndex: 10 },
  searchHeader: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20 },
  backFab: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center' },
  searchBarFloating: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', height: 48, borderRadius: 24, marginLeft: 12, paddingHorizontal: 15, elevation: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4 },
  input: { flex: 1, color: '#333', fontSize: 14, marginLeft: 10 },
  
  chipsLayer: { marginTop: 15, paddingLeft: 20 },
  filterFab: { width: 36, height: 36, borderRadius: 18, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  regionChip: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.7)', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, marginRight: 8, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
  chipText: { color: '#FFF', fontSize: 12, fontWeight: 'bold', marginLeft: 6 },

  equipMarker: { backgroundColor: COLORS.primary, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, borderWidth: 2, borderColor: '#FFF' },
  markerPrice: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },

  listContent: { paddingTop: height * 0.45, paddingHorizontal: 20, paddingBottom: 50 },
  listHeader: { backgroundColor: COLORS.card, borderTopLeftRadius: 25, borderTopRightRadius: 25, padding: 15, alignItems: 'center', marginBottom: 15 },
  listHandle: { width: 40, height: 4, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 2, marginBottom: 15 },
  listTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  
  card: { flexDirection: 'row', backgroundColor: COLORS.card, borderRadius: 15, padding: 15, marginBottom: 15, elevation: 3 },
  cardImageContainer: { width: 90, height: 90, borderRadius: 10, backgroundColor: COLORS.background, alignItems: 'center', justifyContent: 'center' },
  cardIconBox: { width: 50, height: 50, borderRadius: 25, backgroundColor: 'rgba(255,107,0,0.1)', alignItems: 'center', justifyContent: 'center' },
  statusIndicator: { position: 'absolute', top: 8, right: 8, width: 12, height: 12, borderRadius: 6, borderWidth: 2, borderColor: COLORS.card },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardBrand: { color: COLORS.primary, fontSize: 10, fontWeight: 'bold', textTransform: 'uppercase' },
  cardRating: { flexDirection: 'row', alignItems: 'center' },
  ratingValue: { color: '#FFF', fontSize: 10, fontWeight: 'bold', marginLeft: 4 },
  cardTitle: { color: '#FFF', fontSize: 15, fontWeight: 'bold', marginVertical: 6 },
  cardMetaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  cardMetaText: { color: COLORS.textSecondary, fontSize: 12, marginLeft: 6 },
  cardPriceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardPrice: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  perDay: { color: COLORS.textSecondary, fontSize: 12 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  statusText: { fontSize: 10, fontWeight: 'bold' },

  emptyContainer: { padding: 40, alignItems: 'center', backgroundColor: COLORS.card, borderRadius: 20 },
  emptyText: { color: COLORS.textSecondary, fontSize: 14, marginTop: 10 },

  userMarker: { width: 16, height: 16, borderRadius: 8, backgroundColor: 'rgba(0,122,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  userMarkerInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#007AFF', borderWidth: 2, borderColor: '#FFF' },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)' },
  filterSheet: { backgroundColor: COLORS.card, borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, paddingBottom: 40 },
  sheetTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 20 },
  radiusRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 20 },
  radiusChip: { backgroundColor: COLORS.background, paddingHorizontal: 15, paddingVertical: 10, borderRadius: 8, marginRight: 10, marginBottom: 10, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  radiusChipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  radiusText: { color: COLORS.textSecondary, fontSize: 14 },
  radiusTextActive: { color: '#FFF', fontWeight: 'bold' },
  applyBtn: { backgroundColor: COLORS.primary, height: 50, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  applyBtnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
});
