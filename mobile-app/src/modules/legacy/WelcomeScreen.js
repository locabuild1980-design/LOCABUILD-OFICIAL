import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, StatusBar, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SIZES } from '../constants/theme';
const { width: SCREEN_WIDTH } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.content}>
        <View style={styles.logoWrapper}>
          <Image 
            source={require('../../assets/logo_oficial.png')} 
            style={styles.logoImage}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.title}>
          Transforme ferramentas paradas em renda
        </Text>
        
        <Text style={styles.descriptionOne}>
          Encontre o equipamento ideal para sua obra, perto de você
        </Text>

        <Text style={styles.descriptionTwo}>
          Conectamos quem tem com quem precisa
        </Text>

        <Text style={styles.tagline}>
          Simple. Seguro. Inteligente.
        </Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.buttonText}>Entrar</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.secondaryButton}
            onPress={() => navigation.navigate('AboutCreateAccount')}
          >
            <Text style={styles.buttonText}>Cadastrar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SIZES.padding,
  },
  logoWrapper: {
    width: SCREEN_WIDTH,
    height: 320,
    marginTop: -30,
    marginBottom: -70, // Limite para aproximação máxima do conteúdo
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoImage: {
    width: SCREEN_WIDTH * 1.1, // Ligeiramente maior que a tela para preencher bem
    height: 320,
  },
  title: {
    fontSize: 20,
    fontWeight: '600', // SemiBold
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 15,
  },
  descriptionOne: {
    fontSize: 16,
    fontWeight: '300', // Light
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 10,
  },
  descriptionTwo: {
    fontSize: 20,
    fontWeight: '500', // Medium
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 15,
  },
  tagline: {
    fontSize: 20,
    fontWeight: '600', // SemiBold
    color: '#F96A05',
    textAlign: 'center',
    marginBottom: 40,
  },
  buttonContainer: {
    width: '100%',
    paddingHorizontal: 30,
  },
  primaryButton: {
    backgroundColor: '#F96A05',
    paddingVertical: 18,
    borderRadius: 5.1,
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: '#666666',
    paddingVertical: 18,
    borderRadius: 5.1,
    alignItems: 'center',
  },
});

export default WelcomeScreen;
