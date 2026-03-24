import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  Platform, 
  Alert, 
  Image,
  ActivityIndicator 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SIZES } from '../../core/theme';
import { authService, userService } from '../../core/api/api';
import { auth } from '../../core/firebaseConfig';
import { useAuth } from './AuthContext';
import { signInWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ArrowLeft, Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react-native';

const LoginScreen = ({ navigation }) => {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }

    setLoading(true);
    try {
      // 1. Firebase Login
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const fbUser = userCredential.user;

      if (!fbUser.emailVerified) {
        setLoading(false);
        Alert.alert(
          'E-mail não verificado', 
          'Você precisa confirmar seu e-mail antes de acessar o App.',
          [
            { text: 'Ir para Verificação', onPress: () => navigation.navigate('EmailVerification') },
            { text: 'OK', style: 'cancel' }
          ]
        );
        return;
      }

      // 2. Get Firebase ID Token for Backend Verification (if needed by backend)
      const idToken = await fbUser.getIdToken();
      console.log('Firebase ID Token synchronized');

      // 3. Backend Login/Sync
      try {
        const response = await authService.login(email, password); // Or send idToken if backend supports it
        const { access_token, user: userData } = response.data;
        
        // 4. Update Auth Context and Navigate
        await signIn(access_token, userData);
        
        // Check profile completeness
        const profileResponse = await userService.getProfile(fbUser.uid);
        const profileData = profileResponse.data;
        
        if (profileData.address && (profileData.verificationStatus === 'APPROVED' || profileData.verificationStatus === 'PENDING')) {
          navigation.navigate('ActivityHub');
        } else if (!profileData.address) {
          navigation.navigate('SignupStep2Address');
        } else {
          navigation.navigate('SignupStep3Verification');
        }
      } catch (apiError) {
        console.error('Backend Sync Error:', apiError.message);
        // If backend fails but Firebase succeeded, we still have a problem for a "Real Auth" flow
        // but for now we'll allow entering if the user was already authenticated or if we want to be resilient
        Alert.alert(
          'Erro de Sincronização',
          'O login no Firebase foi bem-sucedido, mas não conseguimos sincronizar com o servidor. Deseja continuar em modo limitado?',
          [
            { text: 'Tentar Novamente', onPress: () => handleLogin() },
            { text: 'Continuar', onPress: () => navigation.navigate('ActivityHub') }
          ]
        );
      }
    } catch (error) {
      console.error('Login error detail:', error);
      let msg = 'Verifique suas credenciais.';
      
      // Se for erro do Firebase
      if (error.code) {
        if (error.code === 'auth/user-not-found') msg = 'Usuário não encontrado.';
        else if (error.code === 'auth/wrong-password') msg = 'Senha incorreta.';
        else if (error.code === 'auth/invalid-email') msg = 'E-mail inválido.';
        else if (error.code === 'auth/too-many-requests') msg = 'Muitas tentativas. Tente novamente em alguns minutos.';
        
        // Sempre anexa o código técnico para depuração
        msg += `\n(Código: ${error.code})`;
      } 
      // Se for erro da API (backend)
      else if (error.response) {
        msg = `Erro Servidor: ${error.response.data?.message || error.response.status}`;
      }
      
      Alert.alert('Erro de Login', msg);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      Alert.alert('E-mail necessário', 'Por favor, digite seu e-mail no campo acima para receber o link de recuperação.');
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      Alert.alert(
        'E-mail Enviado', 
        `Enviamos um link de recuperação para: ${email}\nVerifique sua caixa de entrada e spam.`
      );
    } catch (error) {
      console.error('Password reset error:', error);
      let msg = 'Não foi possível enviar o e-mail de recuperação.';
      if (error.code === 'auth/user-not-found') msg = 'Este e-mail não está cadastrado.';
      if (error.code === 'auth/invalid-email') msg = 'E-mail inválido.';
      Alert.alert('Erro', msg);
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

        <View style={styles.content}>
          <View style={styles.logoContainer}>
            <Image 
              source={require('../../assets/logo_oficial.png')} 
              style={styles.logo} 
              resizeMode="contain"
            />
          </View>
          <Text style={styles.title}>Bem-vindo de volta</Text>
          <Text style={styles.subtitle}>Faça login para continuar</Text>

          <View style={styles.inputContainer}>
            <Mail color={COLORS.textSecondary} size={20} style={styles.inputIcon} />
            <TextInput 
              style={styles.input}
              placeholder="Email"
              placeholderTextColor={COLORS.textSecondary}
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={styles.inputContainer}>
            <Lock color={COLORS.textSecondary} size={20} style={styles.inputIcon} />
            <TextInput 
              style={styles.input}
              placeholder="Senha"
              placeholderTextColor={COLORS.textSecondary}
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff color={COLORS.primary} size={20} /> : <Eye color={COLORS.textSecondary} size={20} />}
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.forgotPassword} onPress={handleForgotPassword}>
            <Text style={styles.forgotPasswordText}>Esqueceu a senha?</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.loginButton, loading && { opacity: 0.7 }]} 
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
                <ActivityIndicator color="#FFFFFF" />
            ) : (
                <>
                    <Text style={styles.loginButtonText}>Entrar</Text>
                    <ArrowRight color="#FFFFFF" size={20} style={{ marginLeft: 10 }} />
                </>
            )}
          </TouchableOpacity>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Não tem uma conta? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('AboutCreateAccount')}>
              <Text style={[styles.footerText, { color: COLORS.primary, fontWeight: 'bold' }]}>
                Cadastre-se
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  backButton: {
    padding: 20,
  },
  content: {
    flex: 1,
    padding: SIZES.padding,
    justifyContent: 'center',
  },
  logoContainer: {
    width: 348,
    height: 157,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 40,
    marginBottom: 20,
  },
  logo: {
    width: 328,
    height: 137,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    marginBottom: 40,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
    paddingHorizontal: 15,
    marginBottom: 15,
    height: 60,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 30,
  },
  forgotPasswordText: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  loginButton: {
    backgroundColor: COLORS.primary,
    height: 60,
    borderRadius: SIZES.radius,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  footerText: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
});

export default LoginScreen;
