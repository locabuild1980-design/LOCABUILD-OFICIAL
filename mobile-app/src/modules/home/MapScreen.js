import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Dimensions, TouchableOpacity, Text, SafeAreaView, PermissionsAndroid, Platform, Image } from 'react-native';
import MapView, { Marker, UrlTile, PROVIDER_DEFAULT } from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import { ArrowLeft, Locate } from 'lucide-react-native';
import { COLORS, SIZES } from '../../core/theme';

const { width, height } = Dimensions.get('window');

export default function MapScreen({ navigation }) {
  const [location, setLocation] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [region, setRegion] = useState({
    latitude: -12.6975, // Default Camaçari
    longitude: -38.3242,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  useEffect(() => {
    const requestLocationPermission = async () => {
      if (Platform.OS === 'android') {
        try {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
          );
          if (granted === PermissionsAndroid.RESULTS.GRANTED) {
            Geolocation.getCurrentPosition(
              (position) => {
                const { latitude, longitude } = position.coords;
                setLocation(position);
                setRegion((prev) => ({ ...prev, latitude, longitude }));
              },
              (error) => console.log(error),
              { enableHighAccuracy: true, timeout: 20000, maximumAge: 1000 }
            );
          }
        } catch (err) {
          console.warn(err);
        }
      }
    };
    requestLocationPermission();
  }, []);

  const centerOnUser = () => {
    if (location) {
      setRegion({
        ...region,
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });
    }
  };

  return (
    <View style={styles.container}>
      <MapView
        provider={PROVIDER_DEFAULT}
        style={styles.map}
        initialRegion={region}
        region={region}
        onRegionChangeComplete={setRegion}
      >
        {/* OpenStreetMap Tile Layer - 100% FREE */}
        <UrlTile
          urlTemplate="https://a.tile.openstreetmap.org/{z}/{x}/{y}.png"
          maximumZ={19}
          flipY={false}
        />

        {/* User Location Marker */}
        {location && (
          <Marker
            coordinate={{
              latitude: location.coords.latitude,
              longitude: location.coords.longitude,
            }}
            title="Sua Posição"
            pinColor={COLORS.primary}
          />
        )}

        {/* Sample Equipment Marker */}
        <Marker
          coordinate={{ latitude: -12.6975, longitude: -38.3242 }}
          title="Betoneira 400L"
          description="Disponível em Camaçari"
          pinColor="#FFD700"
        />
      </MapView>

      {/* Header UI */}
      <SafeAreaView style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFFFFF" size={28} />
        </TouchableOpacity>
        <View style={styles.searchBar}>
          <Text style={styles.searchPlaceholder}>Buscar em Lauro de Freitas...</Text>
        </View>
        <Image 
          source={require('../../assets/logo_oficial.png')} 
          style={{ width: 80, height: 30, marginLeft: 10 }} 
          resizeMode="contain"
        />
      </SafeAreaView>

      {/* Control Buttons */}
      <TouchableOpacity style={styles.gpsButton} onPress={centerOnUser}>
        <Locate color={COLORS.primary} size={24} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  map: {
    width: width,
    height: height,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingTop: 10,
  },
  backButton: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: 'rgba(16, 14, 55, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchBar: {
    flex: 1,
    height: 45,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 23,
    marginLeft: 10,
    justifyContent: 'center',
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  searchPlaceholder: {
    color: '#666',
    fontSize: 14,
  },
  gpsButton: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
});
