import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, Text, View, ScrollView, TouchableOpacity, 
  SafeAreaView, Alert, StatusBar, Image, ActivityIndicator 
} from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { 
  User, CreditCard, Shield, HelpCircle, LogOut, 
  ChevronRight, MapPin, FileText, CheckCircle2, 
  Camera, Briefcase, Lock, ClipboardList, BookOpen,
  Truck, HardHat, Settings, Star, Info
} from 'lucide-react-native';
import { auth, db } from '../../core/firebaseConfig';
import { useAuth } from '../auth/AuthContext';
import { doc, onSnapshot } from 'firebase/firestore';
import * as ImagePicker from 'expo-image-picker';

export default function ProfileHubScreen({ navigation }) {
  const { signOut } = useAuth();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) {
      setLoading(false);
      return;
    }

    const unsub = onSnapshot(doc(db, "users", user.uid), (docSnap) => {
      if (docSnap.exists()) {
        setUserData(docSnap.data());
      }
      setLoading(false);
    });

    return () => unsub();
  }, []);

  const handleLogout = async () => {
    Alert.alert('Sair', 'Deseja realmente sair da conta?', [
      { text: 'Cancelar', style: 'cancel' },
      { 
        text: 'Sair', 
        onPress: async () => {
          try {
            await auth.signOut();
            await signOut();
          } catch (error) {
            Alert.alert('Erro', 'Não foi possível sair agora.');
          }
        }
      }
    ]);
  };

  const role = userData?.role || 'LOCATARIO'; // LOCADOR, LOCATARIO, PARCEIRO

  const sections = [
    {
      title: 'Minha Atividade',
      items: [
        { id: 'edit_profile', label: 'Meus Dados / Perfil', icon: User, screen: 'EditProfile' },
        { id: 'activities', label: 'Minhas Atividades / Hub', icon: ClipboardList, screen: 'Activities' },
        { id: 'equipments', label: 'Meus Equipamentos', icon: HardHat, screen: 'MyEquipments', show: role === 'LOCADOR' || role === 'ADMIN' },
        { id: 'vehicles', label: 'Meus Veículos', icon: Truck, screen: 'MyVehicles', show: role === 'PARCEIRO' || role === 'ADMIN' },
        { id: 'reviews', label: 'Avaliações e Feedback', icon: Star, screen: 'Reviews' },
      ]
    },
    {
      title: 'Segurança e Finanças',
      items: [
        { id: 'verifications', label: 'Documentos e Verificação', icon: Shield, screen: 'Documents', badge: userData?.verificationStatus },
        { id: 'payments', label: 'Formas de Pagamento', icon: CreditCard, screen: 'Payments' },
      ]
    },
    {
      title: 'Suporte e Legal',
      items: [
        { id: 'support', label: 'Suporte LocaBuild', icon: HelpCircle, screen: 'Support' },
        { id: 'terms', label: 'Termos de Uso', icon: BookOpen, screen: 'TermsOfUse' },
        { id: 'privacy', label: 'Política de Privacidade', icon: Shield, screen: 'PrivacyPolicy' },
        { id: 'rules', label: 'Regras da Plataforma', icon: Info, screen: 'PlatformRules' },
      ]
    }
  ];

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        
        {/* Profile Header (Figma Style) */}
        <View style={styles.profileHeader}>
          <Image 
            source={require('../../assets/logo_oficial.png')} 
            style={styles.headerLogo} 
            resizeMode="contain"
          />
          <TouchableOpacity style={styles.avatarContainer} onPress={() => navigation.navigate('EditProfile')}>
            <View style={styles.avatarInner}>
              {userData?.avatarUrl ? (
                <Image source={{ uri: userData.avatarUrl }} style={styles.avatarImage} />
              ) : (
                <User color={COLORS.primary} size={40} />
              )}
            </View>
            <View style={styles.editBadge}>
              <Settings color="#FFF" size={12} />
            </View>
          </TouchableOpacity>
          
          <Text style={styles.userName}>{userData?.name || 'Usuário LocaBuild'}</Text>
          <Text style={styles.userRole}>{role === 'LOCADOR' ? 'Locador Profissional' : role === 'PARCEIRO' ? 'Parceiro Logístico' : 'Locatário'}</Text>
          
          <View style={styles.statsRow}>
             <View style={styles.statBox}>
                <Text style={styles.statValue}>4.9</Text>
                <Text style={styles.statLabel}>Nota</Text>
             </View>
             <View style={[styles.statBox, styles.statDivider]}>
                <Text style={styles.statValue}>{userData?.counters?.activities || 0}</Text>
                <Text style={styles.statLabel}>Atividades</Text>
             </View>
             <View style={styles.statBox}>
                <Text style={styles.statValue}>{userData?.city || 'Brasil'}</Text>
                <Text style={styles.statLabel}>Cidade</Text>
             </View>
          </View>
        </View>

        {/* Menu Sections */}
        {sections.map((section, idx) => (
          <View key={idx} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            {section.items.map((item) => {
              if (item.show === false) return null;
              const Icon = item.icon;
              return (
                <TouchableOpacity 
                  key={item.id} 
                  style={styles.menuItem}
                  onPress={() => item.screen && navigation.navigate(item.screen)}
                >
                  <View style={styles.iconBox}>
                    <Icon color={COLORS.primary} size={20} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.menuLabel}>{item.label}</Text>
                    {item.badge && (
                      <Text style={[styles.badgeText, { color: item.badge === 'APPROVED' ? '#4CAF50' : '#FF6B00' }]}>
                        {item.badge === 'APPROVED' ? 'Verificado' : 'Pendente de Ação'}
                      </Text>
                    )}
                  </View>
                  <ChevronRight color={COLORS.textSecondary} size={18} />
                </TouchableOpacity>
              );
            })}
          </View>
        ))}

        {/* Logout */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <LogOut color="#EF4444" size={20} />
          <Text style={styles.logoutLabel}>Encerrar Sessão</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>LocaBuild v1.1.0 - Intermediação Digital</Text>
          <Text style={styles.footerSubtext}>CNPJ: 65.796.097/0001-36</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { paddingBottom: 40 },
  profileHeader: {
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 30,
    backgroundColor: COLORS.card,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerLogo: { width: 120, height: 40, marginBottom: 20 },
  avatarContainer: {
    width: 100, height: 100, borderRadius: 50, padding: 3,
    backgroundColor: COLORS.primary, marginBottom: 15
  },
  avatarInner: {
    flex: 1, borderRadius: 47, backgroundColor: COLORS.background,
    alignItems: 'center', justifyContent: 'center', overflow: 'hidden'
  },
  avatarImage: { width: '100%', height: '100%' },
  editBadge: {
    position: 'absolute', bottom: 5, right: 5, width: 26, height: 26,
    borderRadius: 13, backgroundColor: '#545454', alignItems: 'center',
    justifyContent: 'center', borderWidth: 2, borderColor: COLORS.card
  },
  userName: { color: '#FFF', fontSize: 22, fontWeight: 'bold' },
  userRole: { color: COLORS.primary, fontSize: 13, fontWeight: '600', marginTop: 4 },
  statsRow: { flexDirection: 'row', marginTop: 25, width: '100%', paddingHorizontal: 30 },
  statBox: { flex: 1, alignItems: 'center' },
  statDivider: { borderLeftWidth: 1, borderRightWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  statValue: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  statLabel: { color: COLORS.textSecondary, fontSize: 11, marginTop: 2 },
  section: { marginTop: 25, paddingHorizontal: 20 },
  sectionTitle: { color: COLORS.textSecondary, fontSize: 12, fontWeight: 'bold', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1 },
  menuItem: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card,
    borderRadius: SIZES.radius, padding: 15, marginBottom: 8,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)'
  },
  iconBox: {
    width: 40, height: 40, borderRadius: 10, backgroundColor: 'rgba(249,106,5,0.1)',
    alignItems: 'center', justifyContent: 'center', marginRight: 15
  },
  menuLabel: { color: '#FFF', fontSize: 15, fontWeight: '500' },
  badgeText: { fontSize: 11, fontWeight: 'bold', marginTop: 2 },
  logoutButton: {
    margin: 20, marginTop: 30, height: 60, borderRadius: SIZES.radius,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: 'rgba(239,68,68,0.1)', borderWidth: 1, borderColor: 'rgba(239,68,68,0.2)'
  },
  logoutLabel: { color: '#EF4444', fontSize: 16, fontWeight: 'bold', marginLeft: 10 },
  footer: { alignItems: 'center', marginTop: 20 },
  footerText: { color: COLORS.textSecondary, fontSize: 11, fontWeight: 'bold' },
  footerSubtext: { color: COLORS.textSecondary, fontSize: 10, marginTop: 4, opacity: 0.6 }
});
