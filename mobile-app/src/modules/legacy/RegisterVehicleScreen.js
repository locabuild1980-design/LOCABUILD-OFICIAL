import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, SafeAreaView, ScrollView, Alert, ActivityIndicator, Image } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { ArrowLeft, Truck, Camera, CheckCircle, FileText, Info } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import { userService } from '../services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function RegisterVehicleScreen({ navigation }) {
  const [vehicle, setVehicle] = useState({
    type: '',
    plate: '',
    brand: '',
    model: '',
    year: '',
  });
  const [docs, setDocs] = useState({
    crlv: null,
    cnh: null,
  });
  const [loading, setLoading] = useState(false);

  const vehicleTypes = ['Fiorino / Van', 'HR / Kia Bongo', 'Caminhão 3/4', 'Caminhão Toco', 'Caminhão Truck'];

  const takePhoto = async (type) => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permissão necessária', 'Precisamos de acesso à câmera para os documentos do veículo.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: false,
      quality: 0.7,
    });

    if (!result.canceled) {
      setDocs(prev => ({ 
        ...prev, 
        [type]: { uri: result.assets[0].uri } 
      }));
    }
  };

  const handleRegister = async () => {
    if (!vehicle.type || !vehicle.plate || !docs.crlv || !docs.cnh) {
      Alert.alert('Campos Obrigatórios', 'Por favor, preencha todos os dados e envie as fotos dos documentos.');
      return;
    }

    setLoading(true);
    try {
      const userJson = await AsyncStorage.getItem('user');
      const user = userJson ? JSON.parse(userJson) : null;
      const userId = user?.id;

      if (!userId) {
        Alert.alert('Erro', 'Usuário não identificado. Por favor, faça login novamente.');
        return;
      }

      console.log('Iniciando Cadastro de Veículo para ID:', userId);
      const formData = new FormData();
      formData.append('type', vehicle.type);
      formData.append('plate', vehicle.plate);
      formData.append('brand', vehicle.brand);
      formData.append('model', vehicle.model);
      
      formData.append('crlv', {
        uri: docs.crlv.uri,
        name: 'crlv.jpg',
        type: 'image/jpeg'
      });
      formData.append('cnh', {
        uri: docs.cnh.uri,
        name: 'cnh.jpg',
        type: 'image/jpeg'
      });

      const resp = await userService.registerVehicle(userId, formData);
      console.log('Veículo cadastrado com sucesso:', resp.data);
      
      Alert.alert(
        'Veículo Cadastrado! 🚛', 
        'Sua solicitação de parceiro logístico foi enviada. Analisaremos seus documentos em até 24h.',
        [{ text: 'OK', onPress: () => navigation.navigate('Home') }]
      );
    } catch (error) {
      console.error('Erro no cadastro de veículo:', error.response?.data || error.message);
      Alert.alert('Erro', 'Não foi possível cadastrar o veículo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header com Logo Grande */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ArrowLeft color="#FFFFFF" size={26} />
        </TouchableOpacity>
        <Image 
          source={require('../../assets/logo_oficial.png')} 
          style={styles.logo} 
          resizeMode="contain"
        />
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.introContainer}>
          <Truck color={COLORS.primary} size={40} />
          <Text style={styles.title}>Seja um Parceiro Logístico</Text>
          <Text style={styles.subtitle}>Cadastre seu veículo e comece a faturar com fretes.</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Dados do Veículo</Text>
          
          <Text style={styles.label}>Tipo de Veículo</Text>
          <View style={styles.typeSwitcher}>
            {vehicleTypes.map(type => (
              <TouchableOpacity 
                key={type}
                style={[styles.typeOption, vehicle.type === type && styles.typeOptionActive]}
                onPress={() => setVehicle({...vehicle, type})}
              >
                <Text style={[styles.typeText, vehicle.type === type && styles.typeTextActive]}>{type}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.inputGroup}>
            <TextInput 
              style={styles.input}
              placeholder="Placa do Veículo (ex: ABC-1234)"
              placeholderTextColor={COLORS.textSecondary}
              value={vehicle.plate}
              onChangeText={t => setVehicle({...vehicle, plate: t.toUpperCase()})}
            />
            <TextInput 
              style={styles.input}
              placeholder="Marca / Modelo"
              placeholderTextColor={COLORS.textSecondary}
              value={`${vehicle.brand} ${vehicle.model}`.trim()}
              onChangeText={t => setVehicle({...vehicle, model: t})}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Documentação</Text>
          
          <TouchableOpacity 
            style={[styles.uploadBox, docs.crlv && styles.uploadBoxDone]} 
            onPress={() => takePhoto('crlv')}
          >
            {docs.crlv ? <CheckCircle color="#4CAF50" size={24} /> : <FileText color={COLORS.primary} size={24} />}
            <Text style={styles.uploadBoxText}>{docs.crlv ? 'CRLV Capturado' : 'Foto do CRLV (Documento do Carro)'}</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.uploadBox, docs.cnh && styles.uploadBoxDone]} 
            onPress={() => takePhoto('cnh')}
          >
            {docs.cnh ? <CheckCircle color="#4CAF50" size={24} /> : <Camera color={COLORS.primary} size={24} />}
            <Text style={styles.uploadBoxText}>{docs.cnh ? 'CNH Capturada' : 'Foto da sua CNH (Motorista)'}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoBox}>
          <Info color={COLORS.textSecondary} size={20} />
          <Text style={styles.infoText}>Sua segurança é prioridade. Todos os documentos passam por análise humana.</Text>
        </View>

        <TouchableOpacity 
          style={[styles.mainButton, loading && { opacity: 0.7 }]} 
          onPress={handleRegister}
          disabled={loading}
        >
          {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.mainButtonText}>Cadastrar Veículo</Text>}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)'
  },
  backBtn: { width: 44, height: 44, borderRadius: 12, backgroundColor: COLORS.card, alignItems: 'center', justifyContent: 'center' },
  logo: { width: 140, height: 50 },
  content: { padding: 20 },
  introContainer: { alignItems: 'center', marginBottom: 30 },
  title: { color: '#FFF', fontSize: 22, fontWeight: 'bold', marginTop: 15 },
  subtitle: { color: COLORS.textSecondary, fontSize: 14, textAlign: 'center', marginTop: 8 },
  section: { marginBottom: 25 },
  sectionTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  label: { color: COLORS.textSecondary, fontSize: 14, marginBottom: 10 },
  typeSwitcher: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 15 },
  typeOption: { paddingHorizontal: 15, paddingVertical: 10, borderRadius: 20, backgroundColor: COLORS.card, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  typeOptionActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  typeText: { color: COLORS.textSecondary, fontSize: 13 },
  typeTextActive: { color: '#FFF', fontWeight: 'bold' },
  input: { 
    height: 55, 
    backgroundColor: COLORS.card, 
    borderRadius: 12, 
    paddingHorizontal: 15, 
    color: '#FFF', 
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)'
  },
  uploadBox: { 
    height: 70, 
    backgroundColor: COLORS.card, 
    borderRadius: 12, 
    borderWidth: 1, 
    borderStyle: 'dashed', 
    borderColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 10
  },
  uploadBoxDone: { borderColor: '#4CAF50', borderStyle: 'solid', backgroundColor: 'rgba(74, 175, 80, 0.05)' },
  uploadBoxText: { color: '#FFF', fontSize: 14, marginLeft: 15 },
  infoBox: { flexDirection: 'row', padding: 15, backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: 12, gap: 10, marginBottom: 20 },
  infoText: { color: COLORS.textSecondary, fontSize: 12, flex: 1 },
  mainButton: { backgroundColor: COLORS.primary, height: 60, borderRadius: 15, alignItems: 'center', justifyContent: 'center', marginTop: 10, marginBottom: 40 },
  mainButtonText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' }
});
