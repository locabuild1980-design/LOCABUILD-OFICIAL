import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TextInput, TouchableOpacity, Alert, Image, FlatList, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SIZES } from '../../core/theme';
import { Search, MapPin, Bell, Menu, Construction, Star, Filter, Truck, QrCode } from 'lucide-react-native';
import { equipmentService } from '../../core/api/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

const categories = ['Todos', 'Betoneiras', 'Andaimes', 'Ferramentas', 'Geradores'];

import MapView, { Marker, UrlTile, PROVIDER_DEFAULT } from 'react-native-maps';

export default function HomeScreen({ navigation }) {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [equipments, setEquipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [mapRegion, setMapRegion] = useState({
    latitude: -12.9704,
    longitude: -38.5023,
    latitudeDelta: 0.12,
    longitudeDelta: 0.12,
  });

  useEffect(() => {
    loadUser();
    fetchEquipments();
  }, [activeCategory]);

  const loadUser = async () => {
    try {
      const userStr = await AsyncStorage.getItem('user');
      if (userStr) setUser(JSON.parse(userStr));
    } catch (e) {
      console.error('Error parsing user data:', e);
    }
  };

  const fetchEquipments = async () => {
    setLoading(true);
    try {
      const response = await equipmentService.list(activeCategory === 'Todos' ? undefined : activeCategory);
      setEquipments(response.data);
    } catch (error) {
      console.error('Error fetching equipments:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image 
            source={require('../../assets/logo_oficial.png')} 
            style={styles.headerLogo} 
            resizeMode="contain"
          />
          <View style={styles.headerTextContainer}>
            <Text style={styles.welcomeText}>Olá, {user?.name?.split(' ')?.[0] || 'Usuário'} 👋</Text>
            <View style={styles.locationContainer}>
              <MapPin color={COLORS.primary} size={14} />
              <Text style={styles.locationText}>{user?.address || 'Salvador, BA'}</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity style={styles.notificationBtn} onPress={() => navigation.navigate('Notifications')}>
          <Bell color="#FFFFFF" size={24} />
        </TouchableOpacity>
      </View>

  const renderEquipmentItem = ({ item }) => (
    <TouchableOpacity 
      key={item.id} 
      style={styles.equipmentCard}
      onPress={() => navigation.navigate('EquipmentDetail', { equipmentId: item.id })}
    >
      <View style={styles.imagePlaceholder}>
        <Construction color={COLORS.primary} size={40} />
      </View>
      <View style={styles.cardInfo}>
        <Text style={styles.equipmentName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.equipmentOwner}>Locador: {item.owner?.name || 'LocaValet'}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>R$ {item.pricePerDay.toFixed(2)}<Text style={styles.perDay}>/dia</Text></Text>
          <View style={styles.distanceBadge}>
            <MapPin color={COLORS.primary} size={12} />
            <Text style={styles.distanceText}>1.2 km</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  const ListHeader = () => (
    <>
      <View style={styles.mapContainer}>
        <MapView
          provider={PROVIDER_DEFAULT}
          style={styles.miniMap}
          initialRegion={mapRegion}
          scrollEnabled={true}
          zoomEnabled={true}
        >
          <UrlTile urlTemplate="https://a.tile.openstreetmap.org/{z}/{x}/{y}.png" maximumZ={19} />
          {equipments.map((item) => (
            <Marker 
              key={`marker-${item.id}`}
              coordinate={{ 
                latitude: item.latitude || -12.9704 + (Math.random() * 0.02 - 0.01), 
                longitude: item.longitude || -38.5023 + (Math.random() * 0.02 - 0.01)
              }}
              pinColor={COLORS.primary}
              title={item.name}
            />
          ))}
        </MapView>
        <View style={styles.mapOverlay}>
           <Text style={styles.mapOverlayText}>{equipments.length} Ativos Próximos</Text>
           <TouchableOpacity style={styles.expandMapBtn} onPress={() => navigation.navigate('Map')}>
              <Text style={styles.expandMapText}>Explorar Área</Text>
           </TouchableOpacity>
        </View>
      </View>

      <View style={styles.statusDashboard}>
        <Text style={styles.sectionTitle}>Dashboard de Status</Text>
        <View style={styles.statusRow}>
          <View style={styles.statusCard}>
            <Text style={styles.statusValue}>03</Text>
            <Text style={styles.statusLabel}>Aluguéis Ativos</Text>
          </View>
          <View style={styles.statusCard}>
            <Text style={[styles.statusValue, { color: '#FFD600' }]}>01</Text>
            <Text style={styles.statusLabel}>Aguardando Entrega</Text>
          </View>
          <View style={styles.statusCard}>
            <Text style={[styles.statusValue, { color: '#4CAF50' }]}>R$ 450</Text>
            <Text style={styles.statusLabel}>Ganhos no Mês</Text>
          </View>
        </View>
      </View>

      <View style={styles.actionCards}>
        <TouchableOpacity 
          style={[styles.mainCard, { backgroundColor: COLORS.primary }]}
          onPress={() => navigation.navigate('RegisterEquipment')}
        >
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Quero cadastrar meu equipamento</Text>
            <View style={styles.cardIcon}>
              <Construction color="#FFFFFF" size={28} />
            </View>
          </View>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.mainCard, styles.borderedCard]}
          onPress={() => setActiveCategory('Todos')}
        >
          <View style={styles.cardContent}>
            <Text style={[styles.cardTitle, { color: COLORS.primary }]}>Quero alugar um equipamento</Text>
            <View style={[styles.cardIcon, { backgroundColor: 'rgba(255,107,0,0.1)' }]}>
              <Search color={COLORS.primary} size={28} />
            </View>
          </View>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.transportCard}
          onPress={() => navigation.navigate('MyVehicles')}
        >
          <Text style={styles.transportText}>Meus Veículos / Parceiro</Text>
          <Truck color={COLORS.primary} size={20} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchSection}>
        <TouchableOpacity
          style={styles.searchBar}
          onPress={() => navigation.navigate('Search')}
          activeOpacity={0.8}
        >
          <Search color={COLORS.textSecondary} size={20} />
          <Text style={{ color: COLORS.textSecondary, marginLeft: 10, fontSize: 15 }}>O que você precisa hoje?</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterButton} onPress={() => navigation.navigate('Search')}>
          <Filter color="#FFFFFF" size={20} />
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Categorias</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesContainer}>
        {categories.map((cat, index) => (
          <TouchableOpacity 
            key={index} 
            style={[styles.categoryCard, activeCategory === cat && styles.activeCategory]}
            onPress={() => setActiveCategory(cat)}
          >
            <Text style={[styles.categoryText, activeCategory === cat && styles.activeCategoryText]}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Próximos de Você</Text>
        <TouchableOpacity onPress={fetchEquipments}>
          <Text style={styles.seeAll}>Atualizar</Text>
        </TouchableOpacity>
      </View>
    </>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image 
            source={require('../../assets/logo_oficial.png')} 
            style={styles.headerLogo} 
            resizeMode="contain"
          />
          <View style={styles.headerTextContainer}>
            <Text style={styles.welcomeText}>Olá, {user?.name?.split(' ')?.[0] || 'Usuário'} 👋</Text>
            <View style={styles.locationContainer}>
              <MapPin color={COLORS.primary} size={14} />
              <Text style={styles.locationText}>{user?.address || 'Salvador, BA'}</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity style={styles.notificationBtn} onPress={() => navigation.navigate('Notifications')}>
          <Bell color="#FFFFFF" size={24} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={loading ? [] : equipments}
        renderItem={renderEquipmentItem}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={ListHeader}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          loading ? (
            <View style={{ padding: 40, alignItems: 'center' }}>
              <Text style={{ color: COLORS.textSecondary }}>Carregando...</Text>
            </View>
          ) : (
            <View style={{ padding: 40, alignItems: 'center' }}>
              <Text style={{ color: COLORS.textSecondary }}>Nenhum equipamento encontrado.</Text>
              <TouchableOpacity 
                style={styles.equipmentCard}
                onPress={() => navigation.navigate('Scanner')}
              >
                <View style={[styles.imagePlaceholder, { backgroundColor: 'rgba(57, 73, 171, 0.1)' }]}>
                  <QrCode color="#3949AB" size={32} />
                </View>
                <View style={styles.cardInfo}>
                  <Text style={styles.equipmentName}>Escanear QR de Retirada</Text>
                  <Text style={styles.equipmentOwner}>Validar autorização de terceiro</Text>
                </View>
              </TouchableOpacity>
            </View>
          )
        }
      />

      {/* Floating Action Button for Map */}
      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('Map')}>
        <MapPin color="#FFFFFF" size={24} />
        <Text style={styles.fabText}>Ver Mapa</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  mapContainer: {
    height: 180,
    borderRadius: SIZES.radius,
    overflow: 'hidden',
    marginBottom: 25,
    marginHorizontal: 0,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  miniMap: {
    ...StyleSheet.absoluteFillObject,
  },
  mapOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 15,
    backgroundColor: 'rgba(16, 14, 55, 0.7)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mapOverlayText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  expandMapBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  expandMapText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerLogo: {
    width: 80,
    height: 80,
    marginRight: 12,
  },
  headerTextContainer: {
    justifyContent: 'center',
  },
  welcomeText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  locationText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginLeft: 4,
  },
  statusDashboard: {
    marginBottom: 30,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statusCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
    padding: 15,
    width: '31%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  statusValue: {
    color: COLORS.primary,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statusLabel: {
    color: COLORS.textSecondary,
    fontSize: 10,
    textAlign: 'center',
  },
  actionCards: {
    marginBottom: 30,
  },
  mainCard: {
    borderRadius: SIZES.radius,
    padding: 20,
    marginBottom: 15,
    height: 120,
    justifyContent: 'center',
  },
  borderedCard: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    width: '70%',
  },
  cardIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  transportCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
  },
  transportText: {
    color: '#FFFFFF',
    fontSize: 16,
    marginRight: 10,
  },
  searchSection: {
    flexDirection: 'row',
    marginBottom: 25,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
    paddingHorizontal: 15,
    height: 50,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    marginLeft: 10,
  },
  filterButton: {
    backgroundColor: COLORS.primary,
    width: 50,
    height: 50,
    borderRadius: SIZES.radius,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  seeAll: {
    color: COLORS.primary,
    fontSize: 14,
  },
  categoriesContainer: {
    marginBottom: 25,
  },
  categoryCard: {
    backgroundColor: COLORS.card,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
  },
  activeCategory: {
    backgroundColor: COLORS.primary,
  },
  categoryText: {
    color: COLORS.textSecondary,
    fontWeight: 'bold',
  },
  activeCategoryText: {
    color: '#FFFFFF',
  },
  equipmentGrid: {
    marginTop: 10,
  },
  equipmentCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
  },
  imagePlaceholder: {
    width: 80,
    height: 80,
    backgroundColor: COLORS.background,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  cardInfo: {
    flex: 1,
  },
  equipmentName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  equipmentOwner: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginBottom: 12,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  perDay: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  distanceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 107, 0, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  distanceText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 30,
    elevation: 8,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  fabText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginLeft: 8,
  },
});
