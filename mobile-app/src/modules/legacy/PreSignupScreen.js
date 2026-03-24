import React, { useState } from 'react';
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
  ActivityIndicator,
  Alert
} from 'react-native';
import { auth, db } from '../services/firebaseConfig';
import { 
  createUserWithEmailAndPassword, 
  sendEmailVerification,
  signInWithEmailAndPassword 
} from 'firebase/auth';
import { doc, setDoc, getDocs, collection, query, where } from 'firebase/firestore';
import { cadastrarNovoUsuario } from '../services/authService';
import { COLORS, SIZES } from '../constants/theme';
import { Mail, Lock, Eye, EyeOff, ArrowLeft, CreditCard, Phone, User, Calendar } from 'lucide-react-native';
import { validateEmail, maskCPF, maskPhone, maskDate, isAdult } from '../utils/validators';

export default function PreSignupScreen({ navigation, route }) {
  const { intentType } = route.params || { intentType: 'LT' };
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [cpf, setCpf] = useState('');
  const [phone, setPhone] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [idNumber, setIdNumber] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleCpfChange = (text) => setCpf(maskCPF(text));
  const handlePhoneChange = (text) => setPhone(maskPhone(text));
  const handleDateChange = (text) => setBirthDate(maskDate(text));

  const handleNext = async () => {
    const cleanCpf = cpf.replace(/\D/g, '');
    const cleanPhone = phone.replace(/\D/g, '');

    // 1. Validação de Campos Obrigatórios
    if (!fullName || !cpf || !phone || !birthDate || !idNumber || !email || !password) {
      Alert.alert('Campos Incompletos', 'Por favor, preencha todos os campos do checklist.');
      return;
    }

    // 2. Regra de Menoridade (+18)
    if (!isAdult(birthDate)) {
      Alert.alert('Cadastro Negado', 'Desculpe, mas é necessário ser maior de 18 anos para realizar locações na plataforma.');
      return;
    }

    if (!validateEmail(email)) {
      Alert.alert('Erro', 'Por favor, digite um e-mail válido.');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Senha Fraca', 'A senha deve ter pelo menos 6 caracteres.');
      return;
    }

    setLoading(true);

    // 0. Validação de Senha (Local)
    if (password !== confirmPassword) {
      setLoading(false);
      Alert.alert('Erro de Senha', 'As senhas digitadas não coincidem. Por favor, verifique.');
      return;
    }

    try {
      console.log('[LOG] Chamando authService para cadastro multi-perfil...');
      const resultado = await cadastrarNovoUsuario({
        nome: fullName,
        cpf: cleanCpf,
        telefone: cleanPhone,
        nascimento: birthDate,
        email: email,
        senha: password,
        isLocador: intentType === 'LC',
        isParceiro: intentType === 'PR'
      });

      if (resultado.sucesso) {
        setLoading(false);
        console.log('--- CADASTRO REALIZADO COM SUCESSO ---');
        Alert.alert(
          "Conta Criada!", 
          "Verifique seu e-mail para ativar seu perfil e ter acesso total.",
          [{ text: "OK", onPress: () => navigation.navigate('ActivityHub') }]
        );
      } else {
        throw new Error(resultado.erro);
      }

    } catch (error) {
      setLoading(false);
      console.error('REGISTRATION_UI_ERROR:', error.message);
      
      let msg = "Não conseguimos completar o cadastro.";
      if (error.message === 'auth/email-already-in-use') msg = "Este e-mail já está cadastrado.";
      if (error.message === 'auth/invalid-email') msg = "E-mail inválido.";
      if (error.message === 'auth/weak-password') msg = "Senha muito fraca.";

      Alert.alert('Erro no Cadastro', msg + " (" + error.message + ")");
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
             <View style={[styles.progressLine, { width: '20%' }]} />
          </View>
          
          <Text style={styles.title}>Cadastro LocaBuild</Text>
          <Text style={styles.subtitle}>Siga as regras para seu acesso 🏗️</Text>

          {/* Nome */}
          <View style={styles.inputContainer}>
            <User color={COLORS.textSecondary} size={20} style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              placeholder="Nome Completo" 
              placeholderTextColor={COLORS.textSecondary} 
              value={fullName}
              onChangeText={setFullName}
            />
          </View>

          {/* CPF */}
          <View style={styles.inputContainer}>
            <CreditCard color={COLORS.textSecondary} size={20} style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              placeholder="CPF (apenas números)" 
              placeholderTextColor={COLORS.textSecondary} 
              keyboardType="numeric"
              maxLength={14}
              value={cpf}
              onChangeText={handleCpfChange}
            />
          </View>

          {/* Data de Nascimento */}
          <View style={styles.inputContainer}>
            <Calendar color={COLORS.textSecondary} size={20} style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              placeholder="Data de Nascimento (DD/MM/AAAA)" 
              placeholderTextColor={COLORS.textSecondary} 
              keyboardType="numeric"
              maxLength={10}
              value={birthDate}
              onChangeText={handleDateChange}
            />
          </View>

          {/* Telefone */}
          <View style={styles.inputContainer}>
            <Phone color={COLORS.textSecondary} size={20} style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              placeholder="WhatsApp com DDD" 
              placeholderTextColor={COLORS.textSecondary} 
              keyboardType="phone-pad"
              maxLength={15}
              value={phone}
              onChangeText={handlePhoneChange}
            />
          </View>

          {/* RG/CNH */}
          <View style={styles.inputContainer}>
            <CreditCard color={COLORS.textSecondary} size={20} style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              placeholder="Número RG ou CNH" 
              placeholderTextColor={COLORS.textSecondary} 
              value={idNumber}
              onChangeText={setIdNumber}
            />
          </View>

          {/* E-mail */}
          <View style={styles.inputContainer}>
            <Mail color={COLORS.textSecondary} size={20} style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              placeholder="E-mail de Acesso" 
              placeholderTextColor={COLORS.textSecondary} 
              keyboardType="email-address" 
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          {/* Senha */}
          <View style={styles.inputContainer}>
            <Lock color={COLORS.textSecondary} size={20} style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              placeholder="Senha (mín. 6 caracteres)" 
              placeholderTextColor={COLORS.textSecondary} 
              secureTextEntry={!showPassword} 
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff color={COLORS.primary} size={20} /> : <Eye color={COLORS.textSecondary} size={20} />}
            </TouchableOpacity>
          </View>

          <View style={styles.inputContainer}>
            <Lock color={COLORS.textSecondary} size={20} style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              placeholder="Confirme sua Senha" 
              placeholderTextColor={COLORS.textSecondary} 
              secureTextEntry={!showConfirmPassword} 
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
            <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                {showConfirmPassword ? <EyeOff color={COLORS.primary} size={20} /> : <Eye color={COLORS.textSecondary} size={20} />}
            </TouchableOpacity>
          </View>

          <TouchableOpacity 
            style={styles.primaryButton} 
            onPress={handleNext}
            disabled={loading}
          >
            {loading ? (
                <ActivityIndicator color="#FFFFFF" />
            ) : (
                <Text style={styles.buttonText}>CADASTRAR E VALIDAR</Text>
            )}
          </TouchableOpacity>

          <Text style={styles.footerText}>
            Enviaremos o link de validação após este passo.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  backButton: { padding: 20 },
  content: { paddingHorizontal: SIZES.padding, paddingBottom: 40 },
  logoContainer: { alignItems: 'center', marginBottom: 10 },
  logo: { width: 100, height: 100 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#FFFFFF', textAlign: 'center' },
  subtitle: { fontSize: 15, color: COLORS.primary, marginBottom: 20, textAlign: 'center' },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
    paddingHorizontal: 15,
    marginBottom: 10,
    height: 55,
  },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, color: '#FFFFFF', fontSize: 15 },
  progressWrapper: { height: 4, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 2, marginBottom: 20 },
  progressLine: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 2 },
  primaryButton: {
    backgroundColor: COLORS.primary,
    height: 60,
    borderRadius: SIZES.radius,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 15,
  },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  footerText: { color: COLORS.textSecondary, fontSize: 12, marginTop: 20, textAlign: 'center' },
});
