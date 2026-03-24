import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, SafeAreaView, ScrollView, KeyboardAvoidingView, Platform, Alert, Image } from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { ArrowLeft, User, Mail, Lock, Phone, Briefcase } from 'lucide-react-native';
import { authService } from '../../core/api/api';
import { useAuth } from './AuthContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function RegisterScreen({ navigation }) {
  const { signIn } = useAuth();
  const [role, setRole] = useState('locatario'); // 'locatario' or 'locador'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [cpfCnpj, setCpfCnpj] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password || !phone || !cpfCnpj) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    setLoading(true);
    try {
      const response = await authService.register({
        name,
        email,
        password,
        phone,
        document: cpfCnpj,
        role: role.toUpperCase(), // LOCADOR ou LOCATARIO
      });
      
      const { access_token, user: userData } = response.data;
      await signIn(access_token, userData);
      
      Alert.alert('Sucesso', 'Bem-vindo à LocaBuild!', [
        { text: 'OK', onPress: () => {} }
      ]);
    } catch (error) {
      Alert.alert('Erro no Cadastro', error.response?.data?.message || 'Algo deu errado. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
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
          <Text style={styles.title}>Criar Conta</Text>
          <Text style={styles.subtitle}>Escolha seu perfil e preencha os dados</Text>

          <View style={styles.roleContainer}>
            <TouchableOpacity 
              style={[styles.roleButton, role === 'locatario' && styles.activeRole]}
              onPress={() => setRole('locatario')}
            >
              <Text style={[styles.roleText, role === 'locatario' && styles.activeRoleText]}>Quero Locar</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.roleButton, role === 'locador' && styles.activeRole]}
              onPress={() => setRole('locador')}
            >
              <Text style={[styles.roleText, role === 'locador' && styles.activeRoleText]}>Quero Alugar</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.inputContainer}>
            <User color={COLORS.textSecondary} size={20} style={styles.inputIcon} />
            <TextInput 
              style={styles.input}
              placeholder="Nome Completo"
              placeholderTextColor={COLORS.textSecondary}
              value={name}
              onChangeText={setName}
            />
          </View>

          <View style={styles.inputContainer}>
            <Mail color={COLORS.textSecondary} size={20} style={styles.inputIcon} />
            <TextInput 
              style={styles.input}
              placeholder="Email"
              placeholderTextColor={COLORS.textSecondary}
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputContainer}>
            <Phone color={COLORS.textSecondary} size={20} style={styles.inputIcon} />
            <TextInput 
              style={styles.input}
              placeholder="Telefone / WhatsApp"
              placeholderTextColor={COLORS.textSecondary}
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
            />
          </View>

          <View style={styles.inputContainer}>
            <Briefcase color={COLORS.textSecondary} size={20} style={styles.inputIcon} />
            <TextInput 
              style={styles.input}
              placeholder="CPF ou CNPJ"
              placeholderTextColor={COLORS.textSecondary}
              value={cpfCnpj}
              onChangeText={setCpfCnpj}
            />
          </View>

          <View style={styles.inputContainer}>
            <Lock color={COLORS.textSecondary} size={20} style={styles.inputIcon} />
            <TextInput 
              style={styles.input}
              placeholder="Senha"
              placeholderTextColor={COLORS.textSecondary}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </View>

          <TouchableOpacity 
            style={[styles.registerButton, loading && { opacity: 0.7 }]} 
            onPress={handleRegister}
            disabled={loading}
          >
            <Text style={styles.registerButtonText}>{loading ? 'Cadastrando...' : 'Cadastrar'}</Text>
          </TouchableOpacity>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Já tem uma conta? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={[styles.footerText, { color: COLORS.primary, fontWeight: 'bold' }]}>
                Faça Login
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  backButton: { padding: 20, marginTop: Platform.OS === 'ios' ? 0 : 20 },
  content: { padding: SIZES.padding, paddingBottom: 40 },
  logoContainer: {
    width: 348,
    height: 157,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 10,
  },
  logo: {
    width: 328,
    height: 137,
  },
  title: { fontSize: 28, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 8, textAlign: 'center' },
  subtitle: { fontSize: 16, color: COLORS.textSecondary, marginBottom: 30, textAlign: 'center' },
  roleContainer: { flexDirection: 'row', backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 6, marginBottom: 25 },
  roleButton: { flex: 1, paddingVertical: 12, alignItems: 'center', borderRadius: SIZES.radius - 4 },
  activeRole: { backgroundColor: COLORS.primary },
  roleText: { color: COLORS.textSecondary, fontWeight: 'bold' },
  activeRoleText: { color: '#FFFFFF' },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: SIZES.radius, paddingHorizontal: 15, marginBottom: 15, height: 60 },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, color: '#FFFFFF', fontSize: 16 },
  registerButton: { backgroundColor: COLORS.primary, height: 60, borderRadius: SIZES.radius, alignItems: 'center', justifyContent: 'center', marginTop: 20, marginBottom: 30 },
  registerButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
  footer: { flexDirection: 'row', justifyContent: 'center' },
  footerText: { color: COLORS.textSecondary, fontSize: 14 },
});
