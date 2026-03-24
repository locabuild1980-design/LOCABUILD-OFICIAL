import React, { useState, useEffect } from 'react';
import {
  StyleSheet, Text, View, TouchableOpacity, SafeAreaView,
  ScrollView, Alert, Image
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  User, FileText, CreditCard, Package, Activity, Truck,
  Star, HelpCircle, BookOpen, Shield, BookMarked,
  ChevronRight, LogOut, AlertCircle, MapPin, Edit3
} from 'lucide-react-native';

const MenuItem = ({ icon: Icon, label, onPress, badge, badgeColor = '#FF4444', color }) => (
  <TouchableOpacity style={sty.menuItem} onPress={onPress} activeOpacity={0.75}>
    <View style={[sty.menuIcon, color && { backgroundColor: `${color}18` }]}>
      <Icon color={color || COLORS.primary} size={20} />
    </View>
    <Text style={sty.menuLabel}>{label}</Text>
    <View style={{ flexDirection: 'row', alignItems: 'center', /* gap removed for RN Web compat */ }}>
      {badge ? <View style={[sty.badge, { backgroundColor: badgeColor }]}><Text style={sty.badgeText}>{badge}</Text></View> : null}
      <ChevronRight color={COLORS.textSecondary} size={18} />
    </View>
  </TouchableOpacity>
);

export default function AccountScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const isParceiro = user?.role === 'PARTNER';
  const isLocador = user?.role === 'OWNER' || isParceiro;

  useEffect(() => {
    AsyncStorage.getItem('user').then(s => s && setUser(JSON.parse(s)));
  }, []);

  const handleLogout = () => {
    Alert.alert('Sair da conta', 'Tem certeza que deseja encerrar sua sessão?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Sair', style: 'destructive', onPress: async () => {
          await AsyncStorage.clear();
          navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] });
        }
      }
    ]);
  };

  const nome = user?.name || 'Usuário';
  const cidade = user?.city || 'São Paulo, SP';

  return (
    <SafeAreaView style={sty.container}>
      <View style={sty.header}>
        <Image 
          source={require('../../assets/logo_oficial.png')} 
          style={sty.headerLogo} 
          resizeMode="contain"
        />
        <TouchableOpacity style={sty.notificationBtn} onPress={() => navigation.navigate('Notifications')}>
           <Bell color="#FFFFFF" size={24} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={sty.scroll} showsVerticalScrollIndicator={false}>

        {/* ── Card do Usuário ── */}
        <View style={sty.profileCard}>
          <View style={sty.avatarWrap}>
            <View style={sty.avatar}>
              <User color="#FFFFFF" size={36} />
            </View>
            <TouchableOpacity style={sty.editAvatar} onPress={() => navigation.navigate('EditProfile')}>
              <Edit3 color="#FFFFFF" size={12} />
            </TouchableOpacity>
          </View>
          <View style={{ flex: 1, marginLeft: 16 }}>
            <Text style={sty.userName}>{nome}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 2 }}>
              <MapPin color={COLORS.textSecondary} size={13} />
              <Text style={sty.userCity}>{cidade}</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
              <Star color={COLORS.primary} size={14} />
              <Text style={sty.userRating}> 4.8  •  12 avaliações</Text>
            </View>
          </View>
        </View>

        {/* ── Contadores Rápidos ── */}
        <View style={sty.counters}>
          {isLocador && (
            <View style={sty.counterItem}>
              <Text style={sty.counterNum}>3</Text>
              <Text style={sty.counterLabel}>Equipamentos</Text>
            </View>
          )}
          <View style={sty.counterItem}>
            <Text style={sty.counterNum}>8</Text>
            <Text style={sty.counterLabel}>Atividades</Text>
          </View>
          <View style={sty.counterItem}>
            <Text style={sty.counterNum}>4.8</Text>
            <Text style={sty.counterLabel}>Avaliação</Text>
          </View>
        </View>

        {/* ── Grupo: Perfil ── */}
        <Text style={sty.groupTitle}>PERFIL</Text>
        <View style={sty.group}>
          <MenuItem icon={User}       label="Meus Dados / Editar Perfil"    onPress={() => navigation.navigate('EditProfile')} />
          <MenuItem icon={FileText}   label="Documentos e Verificação"       onPress={() => navigation.navigate('Documents')} badge="!" badgeColor="#FF4444" />
          <MenuItem icon={CreditCard} label="Formas de Pagamento"            onPress={() => navigation.navigate('Payments')} />
        </View>

        {/* ── Grupo: Gestão ── */}
        <Text style={sty.groupTitle}>GESTÃO</Text>
        <View style={sty.group}>
          {isLocador && (
            <MenuItem icon={Package} label="Meus Equipamentos" onPress={() => navigation.navigate('MyEquipments')} color="#7C3AED" />
          )}
          <MenuItem icon={Activity} label="Minhas Atividades" onPress={() => navigation.navigate('Activities')} color="#059669" />
          {isParceiro && (
            <MenuItem icon={Truck} label="Meus Veículos" onPress={() => navigation.navigate('MyVehicles')} color="#D97706" />
          )}
          <MenuItem icon={Star} label="Avaliações" onPress={() => navigation.navigate('Reviews')} color="#F59E0B" />
        </View>

        {/* ── Grupo: Ajuda ── */}
        <Text style={sty.groupTitle}>AJUDA</Text>
        <View style={sty.group}>
          <MenuItem icon={HelpCircle}  label="Suporte LocaBuild"     onPress={() => navigation.navigate('Support')} />
          <MenuItem icon={BookOpen}    label="Termos de Uso"          onPress={() => navigation.navigate('Terms')} color={COLORS.textSecondary} />
          <MenuItem icon={Shield}      label="Política de Privacidade" onPress={() => navigation.navigate('Privacy')} color={COLORS.textSecondary} />
          <MenuItem icon={BookMarked}  label="Regras da Plataforma"   onPress={() => navigation.navigate('PlatformRules')} color={COLORS.textSecondary} />
        </View>

        {/* ── Sair ── */}
        <TouchableOpacity style={sty.logoutBtn} onPress={handleLogout} activeOpacity={0.8}>
          <LogOut color="#FF4444" size={20} />
          <Text style={sty.logoutText}>Sair da conta</Text>
        </TouchableOpacity>

        <Image 
          source={require('../../assets/logo_oficial.png')} 
          style={sty.footerLogo} 
          resizeMode="contain"
        />
        <Text style={sty.version}>LocaBuild v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const sty = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    paddingHorizontal: 20, paddingVertical: 12,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  headerLogo: { width: 180, height: 50 },
  headerTitle: { color: '#FFFFFF', fontSize: 22, fontWeight: 'bold' },
  scroll: { padding: 20, paddingBottom: 40 },

  // Profile Card
  profileCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: COLORS.card, borderRadius: SIZES.radius * 1.5,
    padding: 20, marginBottom: 16,
  },
  avatarWrap: { position: 'relative' },
  avatar: {
    width: 70, height: 70, borderRadius: 35,
    backgroundColor: COLORS.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  editAvatar: {
    position: 'absolute', bottom: 0, right: 0,
    backgroundColor: '#333', borderRadius: 10, padding: 4,
    borderWidth: 2, borderColor: COLORS.background,
  },
  userName: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
  userCity: { color: COLORS.textSecondary, fontSize: 13, marginLeft: 4 },
  userRating: { color: COLORS.textSecondary, fontSize: 13 },

  // Counters
  counters: {
    flexDirection: 'row', backgroundColor: COLORS.card,
    borderRadius: SIZES.radius, marginBottom: 20,
    overflow: 'hidden',
  },
  counterItem: {
    flex: 1, alignItems: 'center', paddingVertical: 16,
    borderRightWidth: 1, borderRightColor: 'rgba(255,255,255,0.06)',
  },
  counterNum: { color: COLORS.primary, fontSize: 22, fontWeight: 'bold' },
  counterLabel: { color: COLORS.textSecondary, fontSize: 11, marginTop: 2 },

  // Groups
  groupTitle: {
    color: COLORS.textSecondary, fontSize: 11, fontWeight: 'bold',
    letterSpacing: 1.2, marginBottom: 8, marginLeft: 4,
  },
  group: {
    backgroundColor: COLORS.card, borderRadius: SIZES.radius,
    marginBottom: 20, overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 15,
    borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  menuIcon: {
    width: 36, height: 36, borderRadius: 10, marginRight: 14,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: 'rgba(255,107,0,0.12)',
  },
  menuLabel: { color: '#FFFFFF', fontSize: 15, flex: 1 },
  badge: {
    paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8,
  },
  badgeText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },

  // Logout
  logoutBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: 'rgba(255,68,68,0.08)',
    borderRadius: SIZES.radius, padding: 16, marginTop: 4, marginBottom: 20,
  },
  logoutText: { color: '#FF4444', fontSize: 16, fontWeight: 'bold', marginLeft: 10 },
  footerLogo: { width: 160, height: 50, alignSelf: 'center', marginTop: 30, opacity: 0.5 },
  version: { color: COLORS.textSecondary, fontSize: 12, textAlign: 'center', marginTop: 8 },
});
