import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, ScrollView, Image, Dimensions } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { ArrowLeft } from 'lucide-react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function AboutCreateAccountScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <ArrowLeft color="#FFFFFF" size={28} />
      </TouchableOpacity>
      
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.logoWrapper}>
          <Image 
            source={require('../../assets/logo_oficial.png')} 
            style={styles.logoImage}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.subtitle}>
          Conectamos locadores, locatários e parceiros para transformar ferramentas paradas em renda extra.
        </Text>

        <Text style={styles.description}>
          Nossa plataforma garante segurança e confiança em todas as transações, facilitando a intermediação de equipamentos de construção.
        </Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={() => navigation.navigate('PreSignup')}
          >
            <Text style={styles.buttonText}>Quero criar minha conta</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.secondaryButton}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.secondaryButtonText}>Já tenho uma conta</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  backButton: {
    padding: 20,
  },
  content: {
    padding: SIZES.padding,
    alignItems: 'center',
  },
  logoWrapper: {
    width: SCREEN_WIDTH,
    height: 320,
    marginTop: -30,
    marginBottom: -70, // Sincronizado com a WelcomeScreen
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoImage: {
    width: SCREEN_WIDTH * 1.1,
    height: 320,
  },
  subtitle: {
    fontSize: 18,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 26,
  },
  description: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
  },
  buttonContainer: {
    width: '100%',
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 18,
    borderRadius: SIZES.radius,
    alignItems: 'center',
    marginBottom: 15,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  secondaryButton: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  secondaryButtonText: {
    color: COLORS.textSecondary,
    fontSize: 16,
  },
});
