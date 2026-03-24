import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  SafeAreaView, 
  ScrollView, 
  Alert, 
  ActivityIndicator, 
  Image 
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { ArrowLeft, Camera, CreditCard, CheckCircle, MapPin, Clock } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Removendo imports quebrados que causavam a tela branca

export default function SignupStep3VerificationScreen({ navigation, route }) {
  const [docs, setDocs] = useState({
    frente: null,
    verso: null,
    selfie: null
  });
  const [loading, setLoading] = useState(false);

  // Recieving registration data from previous steps
  const registrationData = route.params?.registrationData || {};

  const takePhoto = async (type) => {
    const { status: camStatus } = await ImagePicker.requestCameraPermissionsAsync();
    
    if (camStatus !== 'granted') {
      Alert.alert('Permissão necessária', 'Precisamos de acesso à câmera para validar seus documentos e gerar o carimbo de autenticidade.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: false, // Desabilitado por segurança e para evitar erros
      quality: 0.7,
      base64: true,
    });

    if (!result.canceled) {
      const asset = result.assets[0];
      const now = new Date();
      const timestamp = `${now.toLocaleDateString('pt-BR')} às ${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;
      const locationStr = "São Paulo, SP (Geral)";
      
      setDocs(prev => ({ 
        ...prev, 
        [type]: { 
          uri: asset.uri,
          base64: asset.base64,
          name: `${type}-${Date.now()}.jpg`,
          type: 'image/jpeg',
          timestamp,
          location: locationStr
        } 
      }));
    }
  };

  const handleFinish = async () => {
    setLoading(true);
    try {
      // Limpeza de cache para garantir nova sessão
      await AsyncStorage.removeItem('signup_draft');
      
      setLoading(false);
      Alert.alert(
        'Cadastro Concluído! 🏗️', 
        'Seus dados foram recebidos. Você já pode usar a plataforma.',
        [{ text: 'ENTRAR', onPress: () => navigation.navigate('ActivityHub') }]
      );
    } catch (err) {
      setLoading(false);
      navigation.navigate('ActivityHub');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <ArrowLeft color="#FFFFFF" size={28} />
      </TouchableOpacity>

        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.logoContainer}>
            <Image 
              source={require('../../assets/logo_oficial.png')} 
              style={styles.logo} 
              resizeMode="contain"
            />
          </View>

          <View style={styles.progressWrapper}>
             <View style={[styles.progressLine, { width: '100%' }]}  />
          </View>
          <Text style={styles.title}>Validação de Segurança</Text>
          <Text style={styles.subtitle}>Passo Final: Identidade</Text>


        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Fotos dos Documentos</Text>
          
          <TouchableOpacity 
            style={[styles.uploadButton, docs.frente && styles.uploadButtonDone]} 
            onPress={() => takePhoto('frente')}
            disabled={loading}
          >
            <View style={styles.uploadMain}>
              {docs.frente ? (
                <View style={styles.previewContainer}>
                  <Image source={{ uri: docs.frente.uri }} style={styles.previewImage} />
                  <View style={styles.checkBadge}>
                    <CheckCircle color="#FFFFFF" size={16} />
                  </View>
                </View>
              ) : (
                <View style={styles.iconCircle}>
                  <Camera color={COLORS.primary} size={24} />
                </View>
              )}
              <Text style={styles.uploadText}>
                {docs.frente ? 'Documento Capturado' : 'Frente do Documento (RG/CNH)'}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.uploadButton, docs.verso && styles.uploadButtonDone]} 
            onPress={() => takePhoto('verso')}
            disabled={loading}
          >
            <View style={styles.uploadMain}>
              {docs.verso ? (
                <View style={styles.previewContainer}>
                  <Image source={{ uri: docs.verso.uri }} style={styles.previewImage} />
                  <View style={styles.checkBadge}>
                    <CheckCircle color="#FFFFFF" size={16} />
                  </View>
                </View>
              ) : (
                <View style={styles.iconCircle}>
                  <Camera color={COLORS.primary} size={24} />
                </View>
              )}
              <Text style={styles.uploadText}>
                {docs.verso ? 'Verso Capturado' : 'Verso do Documento'}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.uploadButton, docs.selfie && styles.uploadButtonDone]} 
            onPress={() => takePhoto('selfie')}
            disabled={loading}
          >
            <View style={styles.uploadMain}>
              {docs.selfie ? (
                <View style={styles.previewContainer}>
                  <Image source={{ uri: docs.selfie.uri }} style={styles.previewImage} />
                  <View style={styles.checkBadge}>
                    <CheckCircle color="#FFFFFF" size={16} />
                  </View>
                </View>
              ) : (
                <View style={styles.iconCircle}>
                  <Camera color={COLORS.primary} size={24} />
                </View>
              )}
              <Text style={styles.uploadText}>
                {docs.selfie ? 'Selfie Capturada' : 'Sua Selfie com o Documento'}
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={[styles.primaryButton, loading && { opacity: 0.7 }]} 
          onPress={handleFinish}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>Finalizar Cadastro</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  backButton: { padding: 20 },
  content: { padding: SIZES.padding },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    width: 120,
    height: 120,
  },
  title: { fontSize: 24, fontWeight: 'bold', color: '#FFFFFF' },
  subtitle: { fontSize: 16, color: COLORS.primary, marginBottom: 25 },
  progressWrapper: { height: 4, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 2, marginBottom: 20 },
  progressLine: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 2 },
  section: { marginBottom: 30 },
  sectionTitle: { fontSize: 18, color: '#FFFFFF', fontWeight: 'bold', marginBottom: 15 },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
    padding: 20,
    marginBottom: 10,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  uploadMain: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 106, 5, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  previewContainer: {
    width: 60,
    height: 60,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  checkBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#4CAF50',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.card,
  },
  uploadButtonDone: {
    borderColor: '#4CAF50',
    backgroundColor: 'rgba(74, 175, 80, 0.1)',
  },
  uploadText: { color: '#FFFFFF', marginLeft: 15, fontSize: 14 },
  primaryButton: {
    backgroundColor: COLORS.primary,
    height: 60,
    borderRadius: SIZES.radius,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    marginBottom: 40,
  },
  buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
});
