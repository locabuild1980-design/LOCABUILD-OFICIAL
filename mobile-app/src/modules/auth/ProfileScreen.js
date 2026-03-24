import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  SafeAreaView, 
  Alert, 
  StatusBar, 
  Image, 
  ActivityIndicator 
} from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { 
  User, CreditCard, Shield, HelpCircle, LogOut, 
  ChevronRight, MapPin, FileText, CheckCircle2, 
  Camera, Briefcase, Lock, ClipboardList, BookOpen 
} from 'lucide-react-native';
import { auth, db } from '../../core/firebaseConfig';
import { useAuth } from './AuthContext';
import { doc, onSnapshot, updateDoc } from 'firebase/firestore';
import * as ImagePicker from 'expo-image-picker';

export default function ProfileScreen({ navigation }) {
  const { signOut } = useAuth();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) {
      setLoading(false);
      return;
    }

    // Regra de Ouro: Sincronização em tempo real com Firestore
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

  const pickImage = async () => {
    const { status } = await ImagePicker.requestImageLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permissão necessária', 'Precisamos de acesso à galeria para mudar sua foto.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
      base64: true,
    });

    if (!result.canceled) {
      updateProfilePhoto(result.assets[0].uri);
    }
  };

  const updateProfilePhoto = async (uri) => {
    setUploading(true);
    try {
      const user = auth.currentUser;
      if (user) {
        // No futuro aqui usaremos Firebase Storage. 
        // Por enquanto, salvamos a URI local ou simulamos o sucesso.
        await updateDoc(doc(db, "users", user.uid), {
          "pessoal.fotoUrl": uri
        });
        Alert.alert('Sucesso', 'Sua foto de perfil foi atualizada!');
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível atualizar a foto.');
    } finally {
      setUploading(false);
    }
  };

  const menuItems = [
    { id: 'meus_pedidos', label: 'Meus Pedidos', icon: ClipboardList, screen: 'MyOrders' },
    { id: 'minhas_viagens', label: 'Minhas Viagens', icon: MapPin, screen: 'MyTrips' },
    { id: 'documentos', label: 'Meus Documentos', icon: FileText, screen: 'Documents' },
    { id: 'carteira', label: 'Minha Carteira', icon: CreditCard, screen: 'Wallet' },
    { id: 'pagamento', label: 'Métodos de Pagamento', icon: CreditCard, screen: 'Payments' },
    { id: 'seguranca', label: 'Segurança e Senha', icon: Lock, screen: 'Security' },
    { id: 'ajuda', label: 'Centro de Ajuda', icon: HelpCircle, screen: 'Help' },
    { id: 'guia', label: 'Guia do Usuário', icon: BookOpen, screen: 'UserGuide' },
    { id: 'privacidade', label: 'Termos de Privacidade', icon: Shield, screen: 'PrivacyTerms' },
  ];

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  const verifStatus = userData?.seguranca?.tipoUsuario || 'pendente';

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.content}>
        
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <TouchableOpacity style={styles.avatarPlaceholder} onPress={pickImage} disabled={uploading}>
            <View style={styles.avatarInner}>
              {userData?.pessoal?.fotoUrl ? (
                <Image source={{ uri: userData.pessoal.fotoUrl }} style={styles.avatarImage} />
              ) : (
                <User color={COLORS.primary} size={40} />
              )}
              {uploading && <ActivityIndicator style={styles.uploadLoader} color={COLORS.primary} />}
            </View>
            <View style={styles.editBadge}>
               <Camera color="#FFF" size={14} />
            </View>
          </TouchableOpacity>
          
          <Text style={styles.userName}>{userData?.pessoal?.nome || 'Usuário LocaBuild'}</Text>
          <Text style={styles.userEmail}>{auth.currentUser?.email}</Text>
          
          <TouchableOpacity 
            style={[
              styles.statusBadge, 
              { backgroundColor: verifStatus === 'aprovado' ? '#4CAF5020' : '#FF6B0020' }
            ]}
            onPress={() => navigation.navigate('Documents')}
          >
            <Shield color={verifStatus === 'aprovado' ? '#4CAF50' : '#FF6B00'} size={12} />
            <Text style={[
              styles.statusBadgeText, 
              { color: verifStatus === 'aprovado' ? '#4CAF50' : '#FF6B00' }
            ]}>
              {verifStatus === 'aprovado' ? 'CONTA VERIFICADA' : 'PENDENTE DE VERIFICAÇÃO'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          <Text style={styles.sectionTitle}>Ajustes e Conta</Text>
          {menuItems.map((item) => {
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
                <Text style={styles.menuLabel}>{item.label}</Text>
                <ChevronRight color={COLORS.textSecondary} size={18} />
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Logout */}
        <TouchableOpacity 
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <View style={styles.logoutIcon}>
            <LogOut color="#EF4444" size={20} />
          </View>
          <Text style={styles.logoutLabel}>Sair da Conta</Text>
        </TouchableOpacity>

        <View style={styles.legalFooter}>
          <Image 
            source={require('../../assets/logo_oficial.png')} 
            style={styles.footerLogo} 
            resizeMode="contain"
          />
          <Text style={styles.legalLabel}>LOCABUILD TECNOLOGIA LTDA.</Text>
          <Text style={styles.legalInfo}>Proprietário: JOSIAS ALMEIDA SILVA</Text>
          <Text style={styles.legalInfo}>CNPJ: 65.796.097/0001-36</Text>
          <Text style={styles.legalVersion}>v1.1.0 - Premium Edition</Text>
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
    paddingTop: 40,
    paddingBottom: 30,
    backgroundColor: COLORS.card,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  avatarPlaceholder: {
    width: 90,
    height: 90,
    borderRadius: 45,
    padding: 3,
    backgroundColor: COLORS.primary,
    marginBottom: 15,
  },
  avatarInner: {
    flex: 1,
    borderRadius: 42,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  uploadLoader: {
    position: 'absolute',
  },
  editBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#4CAF50',
    borderWidth: 2,
    borderColor: COLORS.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userName: { color: '#FFFFFF', fontSize: 22, fontWeight: 'bold' },
  userEmail: { color: COLORS.textSecondary, fontSize: 13, marginTop: 4 },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 50,
    marginTop: 15,
  },
  statusBadgeText: { fontSize: 10, fontWeight: '900', marginLeft: 6, letterSpacing: 0.5 },
  
  menuContainer: { paddingHorizontal: 20, marginTop: 25 },
  sectionTitle: { color: COLORS.textSecondary, fontSize: 12, fontWeight: 'bold', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 1 },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.04)',
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 107, 0, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  menuLabel: { flex: 1, color: '#FFFFFF', fontSize: 15, fontWeight: '500' },
  
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    marginHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 16,
    backgroundColor: 'rgba(239, 68, 68, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.2)',
  },
  logoutIcon: { marginRight: 10 },
  logoutLabel: { color: '#EF4444', fontSize: 15, fontWeight: 'bold' },
  
  legalFooter: {
    marginTop: 50,
    alignItems: 'center',
    padding: 20,
    paddingBottom: 40,
  },
  footerLogo: {
    width: 180,
    height: 90,
    marginBottom: 10,
    opacity: 0.6,
  },
  legalLabel: { color: '#FFFFFF', fontSize: 11, fontWeight: 'bold', opacity: 0.4 },
  legalInfo: { color: COLORS.textSecondary, fontSize: 10, marginTop: 2, opacity: 0.5 },
  legalVersion: { color: COLORS.primary, fontSize: 10, marginTop: 12, fontWeight: 'bold', opacity: 0.6 },
});
