import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  SafeAreaView, 
  ScrollView, 
  Image, 
  KeyboardAvoidingView, 
  Platform,
  ActivityIndicator 
} from 'react-native';
import { auth, db } from '../services/firebaseConfig';
import { COLORS, SIZES } from '../constants/theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, CreditCard, Phone, ArrowLeft } from 'lucide-react-native';
import { 
  validateCPF, 
  validatePhone, 
  isAdult, 
  maskCPF, 
  maskPhone, 
  maskDate 
} from '../utils/validators';
import { collection, query, where, getDocs } from 'firebase/firestore';

export default function SignupStep1Screen({ navigation, route }) {
  const { intentType } = route.params || { intentType: 'LT' };
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    cpf: '',
    rg: '',
    birthDate: '',
    phone: '',
  });

  useEffect(() => {
    loadDraft();
  }, []);

  const loadDraft = async () => {
    try {
      const draft = await AsyncStorage.getItem('signup_step1_draft');
      if (draft) setFormData(JSON.parse(draft));
    } catch (e) {
      console.log('No draft found');
    }
  };

  const handleFieldChange = (field, value) => {
    let formattedValue = value;
    if (field === 'cpf') formattedValue = maskCPF(value);
    if (field === 'phone') formattedValue = maskPhone(value);
    if (field === 'birthDate') formattedValue = maskDate(value);

    const updated = { ...formData, [field]: formattedValue };
    setFormData(updated);
    AsyncStorage.setItem('signup_step1_draft', JSON.stringify(updated));
  };

  const handleNext = async () => {
    if (!formData.fullName.trim().includes(' ')) {
      setErrorMsg('Digite seu nome completo (nome e sobrenome).');
      return;
    }
    if (!validateCPF(formData.cpf)) {
      setErrorMsg('CPF inválido (deve ter 11 dígitos).');
      return;
    }
    if (!isAdult(formData.birthDate)) {
      setErrorMsg('Você precisa ter pelo menos 18 anos para se cadastrar.');
      return;
    }
    if (!validatePhone(formData.phone)) {
      setErrorMsg('Telefone inválido (DDD + 9 + número).');
      return;
    }
    
    setErrorMsg('');
    try {
      // 1. Verificar CPF Duplicado no Firestore
      const cpfLimpo = formData.cpf.replace(/\D/g, '');
      const q = query(collection(db, "users"), where("cpf", "==", cpfLimpo));
      const querySnapshot = await getDocs(q);
      
      if (!querySnapshot.empty) {
        setLoading(false);
        setErrorMsg('Este CPF já está cadastrado em outra conta.');
        return;
      }

      setLoading(false);
      
      // BYPASS: Indo direto para o Passo 2
      navigation.navigate('SignupStep2Address', { 
        registrationData: { 
          ...(route.params?.registrationData || {}),
          ...formData,
          intentType
        } 
      });
    } catch (error) {
      setLoading(false);
      setErrorMsg('Erro ao salvar dados. Verifique sua conexão.');
      console.error('Signup Step 1 Error:', error.message);
    }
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
             <View style={[styles.progressLine, { width: '25%' }]} />
          </View>
          <Text style={styles.title}>Crie sua conta</Text>
          <Text style={styles.subtitle}>Passo 1: Dados Pessoais</Text>
          
          {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}

          <View style={styles.inputContainer}>
            <User color={COLORS.textSecondary} size={20} style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              placeholder="Nome Completo" 
              placeholderTextColor={COLORS.textSecondary} 
              value={formData.fullName}
              onChangeText={(txt) => handleFieldChange('fullName', txt)}
            />
          </View>

          <View style={styles.inputRow}>
            <View style={[styles.inputContainer, { flex: 1, marginRight: 10 }]}>
              <CreditCard color={COLORS.textSecondary} size={20} style={styles.inputIcon} />
              <TextInput 
                style={styles.input} 
                placeholder="CPF" 
                placeholderTextColor={COLORS.textSecondary} 
                keyboardType="numeric" 
                value={formData.cpf}
                onChangeText={(txt) => handleFieldChange('cpf', txt)}
              />
            </View>
            <View style={[styles.inputContainer, { flex: 1 }]}>
              <TextInput 
                style={styles.input} 
                placeholder="RG" 
                placeholderTextColor={COLORS.textSecondary} 
                value={formData.rg}
                onChangeText={(txt) => handleFieldChange('rg', txt)}
              />
            </View>
          </View>

          <View style={styles.inputContainer}>
            <TextInput 
              style={styles.input} 
              placeholder="Data de Nascimento (DD/MM/AAAA)" 
              placeholderTextColor={COLORS.textSecondary} 
              keyboardType="numeric"
              value={formData.birthDate}
              onChangeText={(txt) => handleFieldChange('birthDate', txt)}
              maxLength={10}
            />
          </View>

          <View style={styles.inputContainer}>
            <Phone color={COLORS.textSecondary} size={20} style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              placeholder="Telefone / WhatsApp (DD + número)" 
              placeholderTextColor={COLORS.textSecondary} 
              keyboardType="phone-pad" 
              value={formData.phone}
              onChangeText={(txt) => handleFieldChange('phone', txt)}
            />
          </View>

          <TouchableOpacity 
            style={styles.primaryButton} 
            onPress={handleNext}
            disabled={loading}
          >
            {loading ? (
                <ActivityIndicator color="#FFFFFF" />
            ) : (
                <Text style={styles.buttonText}>PRÓXIMO PASSO</Text>
            )}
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
  inputRow: { flexDirection: 'row', marginBottom: 5 },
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
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});
