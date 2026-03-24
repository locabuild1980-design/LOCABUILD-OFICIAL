import React, { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet, Text, View, TextInput, TouchableOpacity,
  SafeAreaView, ScrollView, FlatList, ActivityIndicator,
  Modal, Pressable, StatusBar, Dimensions
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import {
  Search, Filter, X, MapPin, Star, ChevronDown, ChevronUp,
  Construction, SlidersHorizontal, Check, Zap, Target, Clock, ShieldCheck
} from 'lucide-react-native';

import MapView, { Marker, UrlTile, PROVIDER_DEFAULT, Callout } from 'react-native-maps';
import * as Location from 'expo-location';
import { equipmentService } from '../services/api';

const { width, height } = Dimensions.get('window');

// ─── Catálogos ─────────────────────────────────────────────────────────────────
const CATEGORIAS = [
  { id: '1', label: 'Todos', icon: Search },
  { id: '2', label: 'Terraplenagem', icon: Construction },
  { id: '3', label: 'Elevação', icon: Target },
  { id: '4', label: 'Geradores', icon: Zap },
  { id: '5', label: 'Ferramentas', icon: Target },
  { id: '6', label: 'Betoneiras', icon: Clock },
];

const RAIOS = [
  { label: '5 km', value: 5 },
  { label: '10 km', value: 10 },
  { label: '25 km', value: 25 },
  { label: '50 km', value: 50 },
  { label: 'Brasil', value: 9999 },
];

const ORDENAR = ['Relevância', 'Proximidade', 'Preço: Menor', 'Preço: Maior', 'Avaliação'];

const STATUS_COLOR = { disponivel: '#4CAF50', reservado: '#FF9800', manutencao: '#FF4444' };

function EquipCard({ item, onPress }) {
  const sc = STATUS_COLOR[item.status] || '#4CAF50';
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.cardImageContainer}>
        <View style={styles.cardIconBox}><Construction color={COLORS.primary} size={30} /></View>
        <View style={[styles.statusIndicator, { backgroundColor: sc }]} />
      </View>
      
      <View style={{ flex: 1, marginLeft: 16 }}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardBrand}>{item.specs?.brand || 'Geral'}</Text>
          <View style={styles.cardRating}>
             <Star color="#FFC107" fill="#FFC107" size={10} />
             <Text style={styles.ratingValue}>{item.rating || 5.0}</Text>
          </View>
        </View>
        
        <Text style={styles.cardTitle} numberOfLines={2}>{item.name}</Text>
        
        <View style={styles.cardMetaRow}>
          <MapPin color={COLORS.textSecondary} size={12} />
          <Text style={styles.cardMetaText}>{item.location || 'São Paulo, SP'}</Text>
        </View>

        <View style={styles.cardPriceRow}>
          <Text style={styles.cardPrice}>R$ {item.pricePerDay || item.priceDay}<Text style={styles.perDay}> /dia</Text></Text>
          <View style={[styles.statusBadge, { backgroundColor: `${sc}15` }]}>
            <Text style={[styles.statusText, { color: sc }]}>Disponível</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Todos');
  const [radius, setRadius] = useState(RAIOS[1]);
  const [sortBy, setSortBy] = useState(ORDENAR[0]);
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(false);
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [minRating, setMinRating] = useState(0);
  const [equipments, setEquipments] = useState([]);
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'map'
  const [userLocation, setUserLocation] = useState(null);
  const [mapRegion, setMapRegion] = useState({
    latitude: -23.5505, 
    longitude: -46.6333,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  });

  useEffect(() => {
    fetchResults();
    requestLocation();
  }, [category, query]);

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
      const resp = await equipmentService.list(category === 'Todos' ? undefined : category);
      setEquipments(resp.data);
    } catch (err) {
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const renderContent = () => {
    if (loading) {
      return (
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      );
    }

    if (viewMode === 'list') {
      return (
        <FlatList 
          data={equipments}
          renderItem={({ item }) => <EquipCard item={item} onPress={() => navigation.navigate('EquipmentDetail', { equipment: item })} />}
          keyExtractor={item => item.id}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={{ padding: 40, alignItems: 'center' }}>
              <Construction color={COLORS.textSecondary} size={48} style={{ opacity: 0.3 }} />
              <Text style={{ color: COLORS.textSecondary, marginTop: 20, textAlign: 'center' }}>
                Nenhum equipamento disponível nesta categoria no momento.
              </Text>
            </View>
          }
        />
      );
    }

    return (
      <View style={styles.mapWrapper}>
        <MapView
          provider={PROVIDER_DEFAULT}
          style={styles.map}
          region={mapRegion}
          onRegionChangeComplete={setMapRegion}
        >
          <UrlTile
            urlTemplate="https://a.tile.openstreetmap.org/{z}/{x}/{y}.png"
            maximumZ={19}
          />
          
          {userLocation && (
            <Marker 
              coordinate={{
                latitude: userLocation.coords.latitude,
                longitude: userLocation.coords.longitude
              }}
              title="Você está aqui"
            >
              <View style={styles.userMarker}>
                <View style={styles.userMarkerInner} />
              </View>
            </Marker>
          )}

          {equipments.map(item => (
            <Marker
              key={item.id}
              coordinate={{
                latitude: item.coordinates?.lat || mapRegion.latitude + (Math.random() - 0.5) * 0.01,
                longitude: item.coordinates?.lng || mapRegion.longitude + (Math.random() - 0.5) * 0.01
              }}
            >
              <View style={styles.equipMarker}>
                <Construction color="#FFF" size={14} />
              </View>
              <Callout tooltip onPress={() => navigation.navigate('EquipmentDetail', { equipment: item })}>
                <View style={styles.callout}>
                  <Text style={styles.calloutTitle}>{item.name}</Text>
                  <Text style={styles.calloutPrice}>R$ {item.pricePerDay}/dia</Text>
                  <Text style={styles.calloutLink}>Toque para ver detale</Text>
                </View>
              </Callout>
            </Marker>
          ))}
        </MapView>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* ── Search Input ── */}
      <View style={styles.searchHeader}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <X color="#FFF" size={20} />
        </TouchableOpacity>
        
        <View style={styles.inputContainer}>
          <Search color={COLORS.textSecondary} size={18} />
          <TextInput 
            style={styles.input}
            placeholder="O que você precisa hoje?"
            placeholderTextColor={COLORS.textSecondary}
            value={query}
            onChangeText={setQuery}
          />
        </View>

        <TouchableOpacity style={styles.filterToggle} onPress={() => setShowFilters(true)}>
          <SlidersHorizontal color={COLORS.primary} size={18} />
          {(priceRange.min || minRating > 0) && <View style={styles.activeFilterDot} />}
        </TouchableOpacity>
      </View>

      {/* ── Scrollable Categories ── */}
      <View style={styles.categoriesContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20 }}>
          {CATEGORIAS.map(cat => (
            <TouchableOpacity 
              key={cat.id} 
              style={[styles.catChip, category === cat.label && styles.catChipActive]}
              onPress={() => setCategory(cat.label)}
            >
              <cat.icon color={category === cat.label ? '#FFF' : COLORS.textSecondary} size={16} />
              <Text style={[styles.catChipText, category === cat.label && styles.catChipTextActive]}>
                {cat.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* ── Results Summary ── */}
      <View style={styles.resultsSummary}>
        <View style={styles.toggleContainer}>
          <TouchableOpacity 
            style={[styles.toggleBtn, viewMode === 'list' && styles.toggleBtnActive]}
            onPress={() => setViewMode('list')}
          >
            <Text style={[styles.toggleBtnText, viewMode === 'list' && styles.toggleBtnTextActive]}>Lista</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.toggleBtn, viewMode === 'map' && styles.toggleBtnActive]}
            onPress={() => setViewMode('map')}
          >
            <Text style={[styles.toggleBtnText, viewMode === 'map' && styles.toggleBtnTextActive]}>Mapa</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.sortBtn}>
          <Text style={styles.sortText}>{sortBy}</Text>
          <ChevronDown color={COLORS.primary} size={14} />
        </TouchableOpacity>
      </View>

      {/* ── Dynamic Content (List or Map) ── */}
      {renderContent()}

      {/* ── Filter Bottom Sheet (Modal) ── */}
      <Modal visible={showFilters} animationType="slide" transparent>
        <Pressable style={styles.modalOverlay} onPress={() => setShowFilters(false)} />
        <View style={styles.filterSheet}>
          <View style={styles.sheetHandle} />
          <Text style={styles.sheetTitle}>Refinar Busca</Text>

          {/* Radio Radius */}
          <Text style={styles.filterLabel}>Distância Máxima</Text>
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

          {/* Rating */}
          <Text style={styles.filterLabel}>Avaliação Mínima</Text>
          <View style={styles.ratingRow}>
            {[3, 4, 4.5].map(star => (
              <TouchableOpacity 
                key={star} 
                style={[styles.ratingChip, minRating === star && styles.ratingChipActive]}
                onPress={() => setMinRating(star)}
              >
                <Star color={minRating === star ? '#FFF' : '#FFC107'} fill={minRating === star ? '#FFF' : '#FFC107'} size={14} />
                <Text style={[styles.ratingChipText, minRating === star && styles.ratingChipTextActive]}>{star}+ estrelas</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Pricing */}
          <Text style={styles.filterLabel}>Orçamento por Dia (R$)</Text>
          <View style={styles.priceInputs}>
            <TextInput 
              style={styles.priceInput} 
              placeholder="0,00" 
              placeholderTextColor={COLORS.textSecondary} 
              keyboardType="numeric"
            />
            <Text style={{ color: '#FFF', marginHorizontal: 15 }}>Até</Text>
            <TextInput 
              style={styles.priceInput} 
              placeholder="10.000+" 
              placeholderTextColor={COLORS.textSecondary} 
              keyboardType="numeric"
            />
          </View>

          <TouchableOpacity style={styles.applyBtn} onPress={() => setShowFilters(false)}>
            <Text style={styles.applyBtnText}>Aplicar Filtros</Text>
          </TouchableOpacity>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  
  searchHeader: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 15, 
    paddingVertical: 10,
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  backBtn: { width: 36, height: 36, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.05)', alignItems: 'center', justifyContent: 'center' },
  inputContainer: { 
    flex: 1, 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: COLORS.background, 
    height: 44, 
    borderRadius: 12, 
    marginHorizontal: 12,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  input: { flex: 1, color: '#FFF', fontSize: 14, marginLeft: 10 },
  filterToggle: { width: 44, height: 44, borderRadius: 12, backgroundColor: 'rgba(255,107,0,0.1)', alignItems: 'center', justifyContent: 'center' },
  activeFilterDot: { position: 'absolute', top: 10, right: 10, width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.primary, borderWidth: 2, borderColor: COLORS.card },

  categoriesContainer: { paddingVertical: 15, backgroundColor: COLORS.card },
  catChip: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 16, 
    paddingVertical: 8, 
    borderRadius: 20, 
    backgroundColor: COLORS.background,
    marginRight: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,107,0,0.1)',
  },
  catChipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  catChipText: { color: COLORS.textSecondary, fontSize: 12, fontWeight: '600', marginLeft: 8 },
  catChipTextActive: { color: '#FFF' },

  // Results Summary
  resultsSummary: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 15 },
  toggleContainer: { flexDirection: 'row', backgroundColor: COLORS.background, borderRadius: 12, padding: 4, borderWidth: 1, borderColor: 'rgba(255,107,0,0.1)' },
  toggleBtn: { paddingHorizontal: 16, paddingVertical: 6, borderRadius: 8 },
  toggleBtnActive: { backgroundColor: COLORS.primary },
  toggleBtnText: { color: COLORS.textSecondary, fontSize: 12, fontWeight: 'bold' },
  toggleBtnTextActive: { color: '#FFF' },
  resultsCount: { color: COLORS.textSecondary, fontSize: 13, fontWeight: '600' },
  sortBtn: { flexDirection: 'row', alignItems: 'center' },
  sortText: { color: COLORS.primary, fontSize: 13, fontWeight: 'bold', marginRight: 5 },

  // Map Styling
  mapWrapper: { flex: 1, overflow: 'hidden' },
  map: { width: width, height: '100%' },
  userMarker: { width: 20, height: 20, borderRadius: 10, backgroundColor: 'rgba(0, 122, 255, 0.2)', alignItems: 'center', justifyContent: 'center' },
  userMarkerInner: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#007AFF', borderWidth: 2, borderColor: '#FFF' },
  equipMarker: { width: 32, height: 32, borderRadius: 16, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#FFF', elevation: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84 },
  callout: { backgroundColor: COLORS.card, padding: 12, borderRadius: 12, width: 150, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  calloutTitle: { color: '#FFF', fontSize: 14, fontWeight: 'bold', marginBottom: 4 },
  calloutPrice: { color: COLORS.primary, fontSize: 13, fontWeight: 'bold', marginBottom: 4 },
  calloutLink: { color: COLORS.textSecondary, fontSize: 10, textDecorationLine: 'underline' },

  // Card Styling
  card: { 
    flexDirection: 'row', 
    backgroundColor: COLORS.card, 
    borderRadius: 20, 
    padding: 14, 
    marginBottom: 15,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.04)',
  },
  cardImageContainer: { width: 85, height: 85, borderRadius: 15, backgroundColor: COLORS.background, alignItems: 'center', justifyContent: 'center' },
  cardIconBox: { width: 50, height: 50, borderRadius: 25, backgroundColor: 'rgba(255,107,0,0.05)', alignItems: 'center', justifyContent: 'center' },
  statusIndicator: { position: 'absolute', top: 5, right: 5, width: 10, height: 10, borderRadius: 5, borderWidth: 2, borderColor: COLORS.card },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardBrand: { color: COLORS.primary, fontSize: 10, fontWeight: '900', letterSpacing: 1 },
  cardRating: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.05)', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  ratingValue: { color: '#FFF', fontSize: 10, fontWeight: 'bold', marginLeft: 4 },
  cardTitle: { color: '#FFF', fontSize: 15, fontWeight: 'bold', marginVertical: 6 },
  cardMetaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  cardMetaText: { color: COLORS.textSecondary, fontSize: 11, marginLeft: 6 },
  cardPriceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardPrice: { color: '#FFF', fontSize: 18, fontWeight: '800' },
  perDay: { color: COLORS.textSecondary, fontSize: 11, fontWeight: '400' },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  statusText: { fontSize: 10, fontWeight: 'bold' },

  // Filter Bottom Sheet (Modal)
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)' },
  filterSheet: { backgroundColor: COLORS.card, borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 25, paddingBottom: 40 },
  sheetHandle: { width: 40, height: 4, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 2, alignSelf: 'center', marginBottom: 20 },
  sheetTitle: { color: '#FFF', fontSize: 20, fontWeight: 'bold', marginBottom: 25 },
  filterLabel: { color: '#FFF', fontSize: 15, fontWeight: 'bold', marginBottom: 15, marginTop: 10 },
  radiusRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 20 },
  radiusChip: { paddingHorizontal: 15, paddingVertical: 8, borderRadius: 10, backgroundColor: COLORS.background, marginRight: 10, marginBottom: 10, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
  radiusChipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  radiusText: { color: COLORS.textSecondary, fontSize: 13, fontWeight: '600' },
  radiusTextActive: { color: '#FFF' },
  ratingRow: { flexDirection: 'row', marginBottom: 25 },
  ratingChip: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, paddingVertical: 10, borderRadius: 10, backgroundColor: COLORS.background, marginRight: 10, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
  ratingChipActive: { backgroundColor: '#FFC107', borderColor: '#FFC107' },
  ratingChipText: { color: '#FFF', fontSize: 13, fontWeight: 'bold', marginLeft: 6 },
  priceInputs: { flexDirection: 'row', alignItems: 'center', marginBottom: 30 },
  priceInput: { flex: 1, height: 50, backgroundColor: COLORS.background, borderRadius: 12, paddingHorizontal: 15, color: '#FFF', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  applyBtn: { backgroundColor: COLORS.primary, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center', shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.3, shadowRadius: 10, elevation: 5 },
  applyBtnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
});
