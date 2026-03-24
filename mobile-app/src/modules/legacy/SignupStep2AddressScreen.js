import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  SafeAreaView, 
  ScrollView, 
  KeyboardAvoidingView, 
  Platform, 
  Image,
  ActivityIndicator
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { ArrowLeft, MapPin } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SignupStep2AddressScreen({ navigation, route }) {
  const [errorMsg, setErrorMsg] = useState('');
  const [loadingCep, setLoadingCep] = useState(false);
  const [address, setAddress] = useState({
    cep: '',
    rua: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: '',
    uf: ''
  });

  useEffect(() => {
    loadDraft();
  }, []);

  const loadDraft = async () => {
    try {
      const draft = await AsyncStorage.getItem('signup_step2_draft');
      if (draft) setAddress(JSON.parse(draft));
    } catch (e) {
      console.log('No draft found');
    }
  };

  const handleFieldChange = (field, value) => {
    const updated = { ...address, [field]: value };
    setAddress(updated);
    AsyncStorage.setItem('signup_step2_draft', JSON.stringify(updated));
  };

  const handleCepChange = async (text) => {
    const rawCep = text.replace(/\D/g, '');
    handleFieldChange('cep', text);

    if (rawCep.length === 8) {
      setLoadingCep(true);
      try {
        const response = await fetch(`https://viacep.com.br/ws/${rawCep}/json/`);
        const data = await response.json();
        if (!data.erro) {
          const updated = {
            ...address,
            cep: data.cep,
            rua: data.logradouro,
            bairro: data.bairro,
            cidade: data.localidade,
            uf: data.uf
          };
          setAddress(updated);
          AsyncStorage.setItem('signup_step2_draft', JSON.stringify(updated));
          setErrorMsg('');
        } else {
          setErrorMsg('CEP não encontrado.');
        }
      } catch (err) {
        setErrorMsg('Erro ao buscar o CEP.');
      } finally {
        setLoadingCep(false);
      }
    }
  };

  const registrationData = route.params?.registrationData || {};

  const handleNext = () => {
    if (address.cep.length < 8 || !address.rua || !address.numero || !address.bairro || !address.cidade || !address.uf) {
      setErrorMsg('Preencha os campos obrigatórios (Número exigido).');
      return;
    }
    setErrorMsg('');
    navigation.navigate('SignupStep3Verification', { 
      registrationData: {
        ...registrationData,
        fullAddress: `${address.rua}, ${address.numero} - ${address.bairro}, ${address.cidade}-${address.uf}`,
        addressData: address
      } 
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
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
             <View style={[styles.progressLine, { width: '75%' }]} />
          </View>
          <Text style={styles.title}>Onde você está?</Text>
          <Text style={styles.subtitle}>Passo 2: Endereço</Text>
          
          {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}

          <View style={styles.inputContainer}>
            <MapPin color={COLORS.textSecondary} size={20} style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              placeholder="CEP" 
              placeholderTextColor={COLORS.textSecondary} 
              keyboardType="numeric" 
              value={address.cep}
              onChangeText={handleCepChange}
              maxLength={9}
            />
            {loadingCep && <ActivityIndicator size="small" color={COLORS.primary} style={{ marginLeft: 10 }} />}
          </View>

          <View style={styles.inputContainer}>
            <TextInput 
              style={styles.input} 
              placeholder="Rua / Logradouro" 
              placeholderTextColor={COLORS.textSecondary} 
              value={address.rua}
              onChangeText={(txt) => handleFieldChange('rua', txt)}
            />
          </View>

          <View style={styles.inputRow}>
            <View style={[styles.inputContainer, { flex: 1, marginRight: 10 }]}>
              <TextInput 
                style={styles.input} 
                placeholder="Número" 
                placeholderTextColor={COLORS.textSecondary} 
                keyboardType="numeric" 
                value={address.numero}
                onChangeText={(txt) => handleFieldChange('numero', txt)}
              />
            </View>
            <View style={[styles.inputContainer, { flex: 2 }]}>
              <TextInput 
                style={styles.input} 
                placeholder="Complemento" 
              placeholderTextColor={COLORS.textSecondary} 
              value={address.complemento}
              onChangeText={(txt) => handleFieldChange('complemento', txt)}
            />
            </View>
          </View>

          <View style={styles.inputContainer}>
            <TextInput 
              style={styles.input} 
              placeholder="Bairro" 
              placeholderTextColor={COLORS.textSecondary} 
              value={address.bairro}
              onChangeText={(txt) => handleFieldChange('bairro', txt)}
            />
          </View>

          <View style={styles.inputRow}>
            <View style={[styles.inputContainer, { flex: 3, marginRight: 10 }]}>
              <TextInput 
                style={styles.input} 
                placeholder="Cidade" 
              placeholderTextColor={COLORS.textSecondary} 
              value={address.cidade}
              onChangeText={(txt) => handleFieldChange('cidade', txt)}
            />
            </View>
            <View style={[styles.inputContainer, { flex: 1 }]}>
              <TextInput 
                style={styles.input} 
                placeholder="UF" 
                placeholderTextColor={COLORS.textSecondary} 
                autoCapitalize="characters" 
                maxLength={2} 
                value={address.uf}
                onChangeText={(txt) => handleFieldChange('uf', txt)}
              />
            </View>
          </View>

          <TouchableOpacity 
            style={styles.primaryButton} 
            onPress={handleNext}
          >
            <Text style={styles.buttonText}>Continuar</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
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
  title: { fontSize: 28, fontWeight: 'bold', color: '#FFFFFF' },
  subtitle: { fontSize: 16, color: COLORS.primary, marginBottom: 15 },
  errorText: { color: '#ff4444', fontSize: 14, fontWeight: 'bold', marginBottom: 15 },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
    paddingHorizontal: 15,
    marginBottom: 15,
    height: 60,
  },
  inputRow: { flexDirection: 'row' },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, color: '#FFFFFF', fontSize: 16 },
  progressWrapper: { height: 4, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 2, marginBottom: 20 },
  progressLine: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 2 },
  primaryButton: {
    backgroundColor: COLORS.primary,
    height: 60,
    borderRadius: SIZES.radius,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
});
