import React, { useState } from 'react';
import {
  StyleSheet, Text, View, TextInput, TouchableOpacity,
  SafeAreaView, Alert, ScrollView, Image, ActivityIndicator
} from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { ArrowLeft, Camera, User, FileText, CheckCircle } from 'lucide-react-native';
import { authorizationService } from '../../core/api/api';

export default function AuthorizedRegistrationScreen({ route, navigation }) {
  const { token, pedidoId } = route.params;
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    cpf: '',
    rg: '',
    telefone: '',
    selfie: null,
    documento: null
  });

  const handleSubmit = async () => {
    if (!formData.nome || !formData.cpf || !formData.rg) {
      Alert.alert('Erro', 'Preencha todos os campos obrigatórios.');
      return;
    }

    setLoading(true);
    try {
      await authorizationService.registerPerson({
        token,
        pedidoId,
        ...formData,
        fotoRosto: 'mock_selfie_url',
        fotoDocumento: 'mock_doc_url'
      });

      Alert.alert('Sucesso! 🎉', 'Cadastro realizado. Agora você pode prosseguir com o check-in.', [
        { text: 'Iniciar Check-in', onPress: () => navigation.navigate('Inspection', { type: 'checkin', orderId: pedidoId }) }
      ]);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar os dados.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Cadastro de Terceiro</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.welcomeTitle}>Seja bem-vindo!</Text>
        <Text style={styles.welcomeSub}>Para sua segurança e do locador, precisamos validar sua identidade.</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Nome Completo *</Text>
          <TextInput 
            style={styles.input} 
            placeholderTextColor={COLORS.textSecondary}
            value={formData.nome}
            onChangeText={(v) => setFormData({...formData, nome: v})}
          />

          <View style={styles.row}>
            <View style={{ flex: 1, marginRight: 10 }}>
              <Text style={styles.label}>CPF *</Text>
              <TextInput 
                style={styles.input} 
                placeholder="000.000.000-00"
                placeholderTextColor={COLORS.textSecondary}
                keyboardType="numeric"
                value={formData.cpf}
                onChangeText={(v) => setFormData({...formData, cpf: v})}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>RG *</Text>
              <TextInput 
                style={styles.input} 
                placeholder="00.000.000-0"
                placeholderTextColor={COLORS.textSecondary}
                value={formData.rg}
                onChangeText={(v) => setFormData({...formData, rg: v})}
              />
            </View>
          </View>

          <Text style={styles.label}>Telefone Celular</Text>
          <TextInput 
            style={styles.input} 
            placeholder="(00) 00000-0000"
            placeholderTextColor={COLORS.textSecondary}
            keyboardType="phone-pad"
            value={formData.telefone}
            onChangeText={(v) => setFormData({...formData, telefone: v})}
          />
        </View>

        <View style={styles.mediaGrid}>
           <TouchableOpacity style={styles.mediaBtn}>
              <View style={styles.mediaIcon}>
                <User color={COLORS.primary} size={30} />
              </View>
              <Text style={styles.mediaLabel}>Tirar Selfie</Text>
           </TouchableOpacity>
           <TouchableOpacity style={styles.mediaBtn}>
              <View style={styles.mediaIcon}>
                <FileText color={COLORS.primary} size={30} />
              </View>
              <Text style={styles.mediaLabel}>Foto Documento</Text>
           </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} disabled={loading}>
          {loading ? <ActivityIndicator color="#FFF" /> : (
            <Text style={styles.submitBtnText}>Continuar e Validar</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { padding: 20, backgroundColor: COLORS.card, alignItems: 'center' },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  scroll: { padding: 25, paddingBottom: 50 },
  welcomeTitle: { color: '#FFF', fontSize: 24, fontWeight: 'bold', textAlign: 'center' },
  welcomeSub: { color: COLORS.textSecondary, fontSize: 14, textAlign: 'center', marginTop: 10, marginBottom: 30 },
  card: { backgroundColor: COLORS.card, padding: 20, borderRadius: SIZES.radius },
  label: { color: '#FFF', fontSize: 13, fontWeight: 'bold', marginBottom: 8, marginTop: 15 },
  input: { 
    backgroundColor: COLORS.background, height: 50, borderRadius: 5, 
    paddingHorizontal: 15, color: '#FFF', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' 
  },
  row: { flexDirection: 'row' },
  mediaGrid: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 25 },
  mediaBtn: { 
    flex: 1, backgroundColor: COLORS.card, padding: 20, borderRadius: SIZES.radius, 
    alignItems: 'center', marginHorizontal: 5, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)'
  },
  mediaIcon: { width: 50, height: 50, borderRadius: 25, backgroundColor: 'rgba(249,106,5,0.1)', alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  mediaLabel: { color: '#FFF', fontSize: 12, fontWeight: 'bold' },
  submitBtn: { 
    backgroundColor: COLORS.primary, height: 60, borderRadius: SIZES.radius, 
    alignItems: 'center', justifyContent: 'center', marginTop: 40 
  },
  submitBtnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' }
});
