import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  SafeAreaView, 
  ScrollView, 
  Image 
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { ArrowLeft, Truck, HardHat, Construction } from 'lucide-react-native';

export default function IntentChoiceScreen({ navigation }) {
  const handleChoice = (intent) => {
    //LT = locatário, LC = locador, PC = parceiro
    navigation.navigate('SignupStep1', { intentType: intent });
  };

  const OptionButton = ({ title, desc, icon: Icon, onPress }) => (
    <TouchableOpacity style={styles.optionButton} onPress={onPress}>
      <View style={styles.iconCircle}>
        <Icon color="#F96A05" size={32} />
      </View>
      <View style={styles.optionTextContainer}>
        <Text style={styles.optionTitle}>{title}</Text>
        <Text style={styles.optionDesc}>{desc}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFFFFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>LocaBuild</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.logoContainer}>
          <Image 
            source={require('../../assets/logo_oficial.png')} 
            style={styles.logo} 
            resizeMode="contain"
          />
        </View>

        <Text style={styles.title}>Quero me Cadastrar...</Text>
        <Text style={styles.subtitle}>Escolha como deseja usar a plataforma</Text>

        <View style={styles.optionsGrid}>
          <OptionButton 
            title="Como Locatário"
            desc="Quero alugar máquinas e equipamentos para minha obra"
            icon={HardHat}
            onPress={() => handleChoice('LT')}
          />
          
          <OptionButton 
            title="Como Locador"
            desc="Tenho equipamentos e quero alugar para terceiros"
            icon={Construction}
            onPress={() => handleChoice('LC')}
          />

          <OptionButton 
            title="Como Parceiro"
            desc="Tenho veículo e quero fazer fretes de equipamentos"
            icon={Truck}
            onPress={() => handleChoice('PC')}
          />
        </View>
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
  content: { padding: 25, alignItems: 'center' },
  logoContainer: {
    marginBottom: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 180,
    height: 180,
  },
  title: { fontSize: 24, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 10 },
  subtitle: { fontSize: 16, color: COLORS.textSecondary, marginBottom: 30, textAlign: 'center' },
  optionsGrid: { width: '100%' },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(249, 106, 5, 0.1)',
    padding: 20,
    borderRadius: SIZES.radius,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#F96A05',
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  optionTextContainer: { flex: 1 },
  optionTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
  optionDesc: { color: COLORS.textSecondary, fontSize: 13, marginTop: 4 },
});
