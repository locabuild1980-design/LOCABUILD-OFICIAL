import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  SafeAreaView, 
  ScrollView, 
  Image, 
  ActivityIndicator,
  Alert
} from 'react-native';
import { auth } from '../services/firebaseConfig';
import { userService } from '../services/api';
import { COLORS, SIZES } from '../constants/theme';
import { ArrowLeft, Mail, RefreshCw, CheckCircle, LogOut } from 'lucide-react-native';

export default function EmailVerificationScreen({ navigation, route }) {
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(false);
  const registrationData = route.params?.registrationData || {};

  // Check verification on mount and periodically
  useEffect(() => {
    const interval = setInterval(() => {
      checkVerification(true);
    }, 5000); // Check every 5 seconds
    
    return () => clearInterval(interval);
  }, []);

  const checkVerification = async (silent = false) => {
    if (!silent) setChecking(true);
    try {
      console.log('--- CHECKING VERIFICATION ---');
      console.log('User logged in:', !!auth.currentUser);
      if (auth.currentUser) {
        console.log('Email:', auth.currentUser.email);
        console.log('Verified Before Reload:', auth.currentUser.emailVerified);
        
        await auth.currentUser.reload();
        
        const isVerified = auth.currentUser.emailVerified; 
        console.log('Verified After Reload:', isVerified);

        if (isVerified) {
          console.log('Verification Success - Navigating to ActivityHub');
          navigation.navigate('ActivityHub');
        } else if (!silent) {
          Alert.alert(
            'Ainda não confirmado', 
            'Acesse seu e-mail e clique no link que enviamos. Se já clicou, aguarde uns segundos e tente novamente.'
          );
        }
      }
    } catch (error) {
      console.error('ERROR CHECKING VERIFICATION:', error);
      if (!silent) Alert.alert('Erro', 'Erro ao verificar e-mail: ' + error.message);
    } finally {
      if (!silent) setChecking(false);
    }
  };

  const resendEmail = async () => {
    setLoading(true);
    try {
      if (auth.currentUser) {
        await auth.currentUser.sendEmailVerification();
        Alert.alert('E-mail Enviado', 'Um novo link de confirmação foi enviado para o seu e-mail.');
      }
    } catch (error) {
      Alert.alert('Erro', 'Ocorreu um erro ao reenviar o e-mail. Tente novamente mais tarde.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await auth.signOut();
      navigation.navigate('Login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleLogout}>
          <LogOut color="#FFFFFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Verificação</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.iconContainer}>
          <View style={styles.iconCircle}>
            <Mail color={COLORS.primary} size={60} />
          </View>
        </View>

        <Text style={styles.title}>Verifique seu E-mail</Text>
        <Text style={styles.description}>
          Enviamos um link de confirmação para:{"\n"}
          <Text style={styles.emailText}>{auth.currentUser?.email || 'seu e-mail'}</Text>
        </Text>

        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            Por favor, clique no link enviado para ativar sua conta e continuar o cadastro.
          </Text>
        </View>

        <TouchableOpacity 
          style={styles.primaryButton} 
          onPress={() => checkVerification()}
          disabled={checking}
        >
          {checking ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <View style={styles.buttonContent}>
              <CheckCircle color="#FFFFFF" size={20} style={{ marginRight: 10 }} />
              <Text style={styles.buttonText}>Já verifiquei!</Text>
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.secondaryButton} 
          onPress={resendEmail}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={COLORS.primary} />
          ) : (
            <View style={styles.buttonContent}>
              <RefreshCw color={COLORS.primary} size={18} style={{ marginRight: 10 }} />
              <Text style={styles.secondaryButtonText}>Reenviar E-mail</Text>
            </View>
          )}
        </TouchableOpacity>

        <Text style={styles.footerText}>
          Não recebeu? Verifique sua pasta de spans ou lixeira.
        </Text>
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
    paddingHorizontal: 10,
    paddingVertical: 15,
  },
  backButton: { padding: 10 },
  headerTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
  content: { padding: 30, alignItems: 'center' },
  iconContainer: {
    marginTop: 40,
    marginBottom: 30,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 106, 5, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 106, 5, 0.3)',
  },
  title: { fontSize: 26, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 15, textAlign: 'center' },
  description: { fontSize: 16, color: COLORS.textSecondary, textAlign: 'center', lineHeight: 24, marginBottom: 30 },
  emailText: { color: COLORS.primary, fontWeight: 'bold' },
  infoBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 20,
    borderRadius: 15,
    width: '100%',
    marginBottom: 40,
  },
  infoText: { color: '#FFFFFF', textAlign: 'center', fontSize: 15, lineHeight: 22 },
  primaryButton: {
    backgroundColor: COLORS.primary,
    height: 60,
    borderRadius: SIZES.radius,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  buttonContent: { flexDirection: 'row', alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
  secondaryButton: {
    height: 60,
    borderRadius: SIZES.radius,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  secondaryButtonText: { color: COLORS.primary, fontSize: 16, fontWeight: 'bold' },
  footerText: { color: COLORS.textSecondary, fontSize: 14, marginTop: 30, textAlign: 'center' },
});
