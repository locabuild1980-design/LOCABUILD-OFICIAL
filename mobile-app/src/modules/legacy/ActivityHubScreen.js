import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  ScrollView, 
  Image,
  StatusBar
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { auth } from '../services/firebaseConfig';
import { COLORS, SIZES } from '../constants/theme';
import { 
  PlusCircle, 
  Search, 
  Truck, 
  User, 
  LogOut, 
  ChevronRight,
  ShieldCheck,
  Activity
} from 'lucide-react-native';

export default function ActivityHubScreen({ navigation }) {
  const user = auth.currentUser;

  const handleLogout = async () => {
    try {
      await auth.signOut();
      navigation.navigate('Welcome');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const HubButton = ({ title, subtitle, icon: Icon, onPress, color = COLORS.primary }) => (
    <TouchableOpacity style={styles.hubButton} onPress={onPress}>
      <View style={[styles.iconContainer, { backgroundColor: `${color}15` }]}>
        <Icon color={color} size={32} />
      </View>
      <View style={styles.buttonTextContainer}>
        <Text style={styles.buttonTitle}>{title}</Text>
        <Text style={styles.buttonSubtitle}>{subtitle}</Text>
      </View>
      <ChevronRight color="rgba(255,255,255,0.3)" size={24} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Olá, 👋</Text>
          <Text style={styles.userName}>{user?.displayName || user?.email?.split('@')[0] || 'Usuário'}</Text>
        </View>
        <TouchableOpacity style={styles.profileButton} onPress={() => navigation.navigate('Profile')}>
           <User color="#FFFFFF" size={24} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Verification Banner */}
        {user && !user.emailVerified && (
          <TouchableOpacity 
            style={styles.verificationBanner}
            onPress={() => navigation.navigate('EmailVerification')}
          >
            <ShieldCheck color="#FFD700" size={20} />
            <Text style={styles.verificationText}>E-mail não verificado. Clique aqui.</Text>
          </TouchableOpacity>
        )}

        <Text style={styles.sectionTitle}>O que você deseja fazer hoje?</Text>

        <View style={styles.grid}>
          <HubButton 
            title="Meu Dashboard"
            subtitle="Veja seus ganhos, contratos e status da conta."
            icon={Activity}
            onPress={() => navigation.navigate('Dashboard')}
            color={COLORS.primary}
          />

          <HubButton 
            title="Quero Alugar um Equipamento"
            subtitle="Encontre as melhores máquinas para sua obra."
            icon={Search}
            onPress={() => navigation.navigate('Home')}
            color={COLORS.primary}
          />

          <HubButton 
            title="Quero Cadastrar meu Equipamento"
            subtitle="Anuncie suas máquinas e comece a lucrar."
            icon={PlusCircle}
            onPress={() => navigation.navigate('RegisterEquipment')}
            color={COLORS.primary}
          />

          <HubButton 
            title="Quero ser Parceiro LocaBuild"
            subtitle="Cadastre seu veículo e faça entregas logísticas."
            icon={Truck}
            onPress={() => navigation.navigate('VehicleRegistration')}
            color={COLORS.primary}
          />

          {/* Admin Panel ACCESS (Visible only to Josias) */}
          {(user?.email === 'josiaslmd195@gmail.com' || user?.email === 'josiasalmeida@locabuild.com.br') && (
            <HubButton 
              title="Painel do Administrador"
              subtitle="Gerencie usuários, CPFs e aprove cadastros."
              icon={ShieldCheck}
              onPress={() => navigation.navigate('AdminDashboard')}
              color={COLORS.error}
            />
          )}
        </View>

        {/* Footer Info or Promotion */}
        <View style={styles.promoCard}>
           <Image 
              source={require('../../assets/logo_oficial.png')} 
              style={styles.promoLogo}
              resizeMode="contain"
           />
           <View style={styles.promoTextContainer}>
             <Text style={styles.promoTitle}>LocaBuild Pro</Text>
             <Text style={styles.promoSubtitle}>Gestão completa para sua frota e obras em um só lugar.</Text>
           </View>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <LogOut color="#ff4444" size={20} style={{ marginRight: 10 }} />
          <Text style={styles.logoutText}>Sair da Conta</Text>
        </TouchableOpacity>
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
    paddingHorizontal: 25,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  greeting: { color: COLORS.textSecondary, fontSize: 16 },
  userName: { color: '#FFFFFF', fontSize: 22, fontWeight: 'bold' },
  profileButton: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: COLORS.card,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  scrollContent: { padding: 25 },
  verificationBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.3)',
  },
  verificationText: { color: '#FFD700', marginLeft: 10, fontSize: 13, fontWeight: 'bold' },
  sectionTitle: { fontSize: 18, color: '#FFFFFF', fontWeight: 'bold', marginBottom: 20 },
  grid: { gap: 15 },
  hubButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonTextContainer: { flex: 1, marginLeft: 15 },
  buttonTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
  buttonSubtitle: { color: COLORS.textSecondary, fontSize: 13, lineHeight: 18 },
  promoCard: {
    backgroundColor: 'rgba(255, 106, 5, 0.05)',
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 30,
    borderWidth: 1,
    borderColor: 'rgba(255, 106, 5, 0.15)',
  },
  promoLogo: { width: 40, height: 40, marginRight: 15 },
  promoTitle: { color: COLORS.primary, fontWeight: 'bold', fontSize: 16 },
  promoSubtitle: { color: COLORS.textSecondary, fontSize: 12, marginTop: 2 },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
    marginBottom: 20,
    padding: 15,
  },
  logoutText: { color: '#ff4444', fontSize: 16, fontWeight: 'bold' },
});
