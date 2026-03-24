import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet, Text, View, TextInput, TouchableOpacity, SafeAreaView,
  ScrollView, Alert, ActivityIndicator, Switch, KeyboardAvoidingView, Platform
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ArrowLeft, Camera, User, Phone, Mail, MapPin, Globe, Lock, Shield, Clock } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import { Image } from 'react-native';

const GENEROS = ['Masculino', 'Feminino', 'Outro', 'Prefiro não informar'];
const IDIOMAS = ['Português (Brasil)', 'English', 'Español'];

function Campo({ label, value, onChange, placeholder, keyboard, error }) {
  return (
    <View style={{ marginBottom: 14 }}>
      <Text style={sty.label}>{label}</Text>
      <TextInput
        style={[sty.input, error && { borderColor: '#FF4444' }]}
        value={value} onChangeText={onChange}
        placeholder={placeholder} placeholderTextColor={COLORS.textSecondary}
        keyboardType={keyboard || 'default'}
      />
      {error ? <Text style={sty.errorMsg}>{error}</Text> : null}
    </View>
  );
}

function Seletor({ label, value, options, onSelect }) {
  const [open, setOpen] = useState(false);
  return (
    <View style={{ marginBottom: 14, zIndex: 1 }}>
      <Text style={sty.label}>{label}</Text>
      <TouchableOpacity style={sty.selectBtn} onPress={() => setOpen(!open)}>
        <Text style={value ? { color: '#FFF', fontSize: 15 } : { color: COLORS.textSecondary, fontSize: 15 }}>{value || `Selecionar`}</Text>
      </TouchableOpacity>
      {open && (
        <View style={sty.dropdown}>
          {options.map(op => (
            <TouchableOpacity key={op} style={sty.dropOpt} onPress={() => { onSelect(op); setOpen(false); }}>
              <Text style={{ color: value === op ? COLORS.primary : '#FFF', fontSize: 14 }}>{op}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

export default function EditProfileScreen({ navigation }) {
  const [original, setOriginal] = useState({});
  const [nome, setNome]         = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail]       = useState('');
  const [cidade, setCidade]     = useState('');
  const [cep, setCep]           = useState('');
  const [endereco, setEndereco] = useState('');
  const [numero, setNumero]     = useState('');
  const [bairro, setBairro]     = useState('');
  const [genero, setGenero]     = useState('');
  const [idioma, setIdioma]     = useState('Português (Brasil)');
  const [twoFA, setTwoFA]       = useState(false);
  const [errors, setErrors]     = useState({});
  const [avatar, setAvatar]     = useState(null);
  const [loading, setLoading]   = useState(false);
  const dirty = nome !== original.name || telefone !== original.phone || email !== original.email || cep !== original.cep || !!avatar;

  const changeAvatar = async () => {
    const { status: camStatus } = await ImagePicker.requestCameraPermissionsAsync();
    
    if (camStatus !== 'granted') {
      Alert.alert('Permissão necessária', 'Precisamos de acesso à câmera para atualizar sua foto de perfil com autenticidade.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: false,
      aspect: [1, 1],
      quality: 0.5,
    });

    if (!result.canceled) {
      const now = new Date();
      setAvatar({
        uri: result.assets[0].uri,
        timestamp: `${now.toLocaleDateString('pt-BR')} às ${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`,
        location: 'São Paulo, SP'
      });
    }
  };

  useEffect(() => {
    AsyncStorage.getItem('user').then(s => {
      if (s) {
        const u = JSON.parse(s);
        setOriginal(u);
        setNome(u.name || '');
        setTelefone(u.phone || '');
        setEmail(u.email || '');
        setCidade(u.city || '');
        setCep(u.cep || '');
        setEndereco(u.address || '');
        setNumero(u.number || '');
        setBairro(u.neighborhood || '');
      }
    });
  }, []);

  const fetchAddressByCep = async (v) => {
    const cleanCep = v.replace(/[^0-9]/g, '');
    setCep(cleanCep);
    if (cleanCep.length === 8) {
      try {
        const res = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
        const json = await res.json();
        if (!json.erro) {
          setEndereco(json.logradouro);
          setBairro(json.bairro);
          setCidade(`${json.localidade}, ${json.uf}`);
        }
      } catch (e) {
        console.log('Erro ao buscar CEP');
      }
    }
  };

  const handleBack = () => {
    if (dirty) {
      Alert.alert('Sair sem salvar?', 'Você tem alterações não salvas. Deseja descartar?', [
        { text: 'Continuar editando', style: 'cancel' },
        { text: 'Descartar', style: 'destructive', onPress: () => navigation.goBack() }
      ]);
    } else {
      navigation.goBack();
    }
  };

  const validate = () => {
    const e = {};
    if (!nome || nome.length < 3) e.nome = 'Nome deve ter no mínimo 3 caracteres.';
    if (!telefone) e.telefone = 'Telefone obrigatório.';
    if (!email || !/\S+@\S+\.\S+/.test(email)) e.email = 'E-mail inválido.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    const updated = { ...original, name: nome, phone: telefone, email, city: cidade };
    await AsyncStorage.setItem('user', JSON.stringify(updated));
    setOriginal(updated);
    setLoading(false);
    Alert.alert('Perfil atualizado!', 'Suas informações foram salvas com sucesso.', [
      { text: 'OK', onPress: () => navigation.goBack() }
    ]);
  };

  return (
    <SafeAreaView style={sty.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <View style={sty.header}>
          <TouchableOpacity onPress={handleBack}><ArrowLeft color="#FFF" size={26} /></TouchableOpacity>
          <Text style={sty.headerTitle}>Editar Perfil</Text>
          <View style={{ width: 26 }} />
        </View>

        <ScrollView contentContainerStyle={sty.scroll} showsVerticalScrollIndicator={false}>

          {/* Avatar */}
          <View style={sty.avatarSection}>
            <View style={sty.avatar}>
              {avatar ? <Image source={{ uri: avatar.uri || avatar }} style={{ width: '100%', height: '100%', borderRadius: 43 }} /> : <User color="#FFF" size={40} />}
            </View>
            <TouchableOpacity style={sty.changeAvatarBtn} onPress={changeAvatar}>
              <Camera color={COLORS.primary} size={16} />
              <Text style={sty.changeAvatarText}>Alterar foto</Text>
            </TouchableOpacity>
            {avatar?.timestamp && (
              <View style={sty.metaBadge}>
                <Clock color={COLORS.primary} size={10} />
                <Text style={sty.metaText}>{avatar.timestamp}</Text>
                <MapPin color={COLORS.primary} size={10} style={{ marginLeft: 8 }} />
                <Text style={sty.metaText}>{avatar.location}</Text>
              </View>
            )}
          </View>

          <Text style={sty.sectionTitle}>Dados Pessoais</Text>
          <Campo label="Nome *" value={nome} onChange={v => { setNome(v); setErrors(e => ({ ...e, nome: null })); }} placeholder="Seu nome completo" error={errors.nome} />
          <Seletor label="Gênero" value={genero} options={GENEROS} onSelect={setGenero} />
          <Campo label="Telefone / WhatsApp *" value={telefone} onChange={v => { setTelefone(v); setErrors(e => ({ ...e, telefone: null })); }} placeholder="(11) 99999-9999" keyboard="phone-pad" error={errors.telefone} />
          <Campo label="E-mail *" value={email} onChange={v => { setEmail(v); setErrors(e => ({ ...e, email: null })); }} placeholder="email@exemplo.com" keyboard="email-address" error={errors.email} />
          <Campo label="Cidade / Estado" value={cidade} onChange={setCidade} placeholder="São Paulo, SP" />
          
          <Text style={sty.sectionTitle}>Endereço Operacional</Text>
          <Campo label="CEP" value={cep} onChange={fetchAddressByCep} placeholder="00000-000" keyboard="numeric" />
          <Campo label="Endereço" value={endereco} onChange={setEndereco} placeholder="Rua, Avenida..." />
          <View style={sty.row}>
            <View style={{ flex: 1 }}>
              <Campo label="Número" value={numero} onChange={setNumero} placeholder="123" />
            </View>
            <View style={{ width: 15 }} />
            <View style={{ flex: 2 }}>
              <Campo label="Bairro" value={bairro} onChange={setBairro} placeholder="Centro" />
            </View>
          </View>
          
          <Seletor label="Idioma" value={idioma} options={IDIOMAS} onSelect={setIdioma} />

          <Text style={sty.sectionTitle}>Segurança</Text>
          <TouchableOpacity style={sty.actionRow} onPress={() => Alert.alert('Alterar Senha', 'Você receberá um link para redefinir sua senha.')}>
            <Lock color={COLORS.primary} size={18} />
            <Text style={sty.actionLabel}>Alterar senha</Text>
          </TouchableOpacity>
          <View style={sty.toggleRow}>
            <Shield color={COLORS.primary} size={18} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={sty.actionLabel}>Verificação em duas etapas</Text>
              <Text style={{ color: COLORS.textSecondary, fontSize: 12 }}>Aumenta a segurança da sua conta</Text>
            </View>
            <Switch value={twoFA} onValueChange={setTwoFA} trackColor={{ false: 'rgba(255,255,255,0.1)', true: COLORS.primary }} thumbColor="#FFF" />
          </View>

          <TouchableOpacity style={[sty.saveBtn, loading && { opacity: 0.7 }]} onPress={handleSave} disabled={loading}>
            {loading ? <ActivityIndicator color="#FFF" /> : <Text style={sty.saveBtnText}>Salvar Alterações</Text>}
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const sty = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 16, backgroundColor: COLORS.card, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.06)' },
  headerTitle: { color: '#FFF', fontSize: 17, fontWeight: 'bold' },
  scroll: { padding: 20, paddingBottom: 40 },
  avatarSection: { alignItems: 'center', marginBottom: 24 },
  avatar: { width: 86, height: 86, borderRadius: 43, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  changeAvatarBtn: { flexDirection: 'row', alignItems: 'center' },
  changeAvatarText: { color: COLORS.primary, fontSize: 14, marginLeft: 6 },
  metaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,107,0,0.1)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginTop: 10,
  },
  metaText: {
    color: COLORS.textSecondary,
    fontSize: 9,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  sectionTitle: { color: '#FFF', fontSize: 15, fontWeight: 'bold', marginBottom: 14, marginTop: 8 },
  label: { color: COLORS.textSecondary, fontSize: 12, marginBottom: 6 },
  input: { backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: SIZES.radius, paddingHorizontal: 15, height: 52, color: '#FFF', fontSize: 15, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  errorMsg: { color: '#FF4444', fontSize: 12, marginTop: 4 },
  selectBtn: { backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: SIZES.radius, paddingHorizontal: 15, height: 52, justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  dropdown: { backgroundColor: '#1e1e40', borderRadius: SIZES.radius, borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)', marginTop: 4, overflow: 'hidden' },
  dropOpt: { paddingHorizontal: 15, paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  actionRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: SIZES.radius, paddingHorizontal: 16, paddingVertical: 16, marginBottom: 12 },
  toggleRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: SIZES.radius, paddingHorizontal: 16, paddingVertical: 14, marginBottom: 20 },
  actionLabel: { color: '#FFF', fontSize: 15, marginLeft: 12, flex: 1 },
  saveBtn: { backgroundColor: COLORS.primary, height: 58, borderRadius: SIZES.radius, alignItems: 'center', justifyContent: 'center' },
  saveBtnText: { color: '#FFF', fontSize: 17, fontWeight: 'bold' },
});
