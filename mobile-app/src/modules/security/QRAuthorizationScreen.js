import React, { useState } from 'react';
import {
  StyleSheet, Text, View, TextInput, TouchableOpacity,
  SafeAreaView, Alert, ScrollView, Image, Share
} from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { ArrowLeft, ShieldAlert, CheckCircle, Share2, Trash2, Clock } from 'lucide-react-native';
import QRCode from 'react-native-qrcode-svg';
import { authorizationService } from '../../core/api/api';

export default function QRAuthorizationScreen({ route, navigation }) {
  const { pedidoId } = route.params;
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    horario: '',
    responsabilidade: false
  });
  const [qrToken, setQrToken] = useState(null);

  const handleGenerate = async () => {
    if (!formData.nome || !formData.responsabilidade) {
      Alert.alert('Erro', 'Preencha o nome e aceite o termo de responsabilidade.');
      return;
    }

    setLoading(true);
    try {
      const resp = await authorizationService.create({
        pedidoId,
        nomeAutorizado: formData.nome,
        telefone: formData.telefone,
        tipo: 'retirada'
      });
      setQrToken(resp.data.qrToken);
      setStep(2);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível gerar a autorização.');
    } finally {
      setLoading(false);
    }
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `LocaBuild - Autorização de Retirada\nToken: ${qrToken}\nUse este QR Code para retirar o equipamento nas próximas 24h.`,
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={26} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Autorização de Terceiro</Text>
        <View style={{ width: 26 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {step === 1 ? (
          <View style={styles.content}>
            <View style={styles.alertBox}>
              <ShieldAlert color="#FFC107" size={32} />
              <View style={styles.alertTextContent}>
                <Text style={styles.alertTitle}>Atenção Locatário</Text>
                <Text style={styles.alertText}>
                  Ao autorizar um terceiro, você assume total responsabilidade por danos, 
                  extravios ou uso indevido do equipamento. Recomendamos usar nossos parceiros logísticos oficiais.
                </Text>
              </View>
            </View>

            <View style={[styles.card, { marginTop: 20 }]}>
              <Text style={styles.label}>Nome Completo do Terceiro *</Text>
              <TextInput 
                style={styles.input} 
                placeholder="Ex: João da Silva" 
                placeholderTextColor={COLORS.textSecondary}
                value={formData.nome}
                onChangeText={(v) => setFormData({...formData, nome: v})}
              />

              <Text style={styles.label}>Telefone (Opcional)</Text>
              <TextInput 
                style={styles.input} 
                placeholder="(00) 00000-0000" 
                placeholderTextColor={COLORS.textSecondary}
                keyboardType="phone-pad"
                value={formData.telefone}
                onChangeText={(v) => setFormData({...formData, telefone: v})}
              />

              <TouchableOpacity 
                style={styles.checkboxContainer} 
                onPress={() => setFormData({...formData, responsabilidade: !formData.responsabilidade})}
              >
                <View style={[styles.checkbox, formData.responsabilidade && styles.checkboxActive]}>
                  {formData.responsabilidade && <CheckCircle color="#FFF" size={14} />}
                </View>
                <Text style={styles.checkboxText}>Declaro que assumo total responsabilidade pela retirada.</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity 
              style={[styles.mainBtn, (!formData.nome || !formData.responsabilidade) && styles.btnDisabled]} 
              onPress={handleGenerate}
              disabled={loading}
            >
              <Text style={styles.mainBtnText}>Gerar QR Code de Autorização</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.qrContent}>
            <Text style={styles.qrTitle}>QR Code de Autorização</Text>
            <View style={styles.qrWrapper}>
              {qrToken && (
                <QRCode 
                  value={qrToken}
                  size={200}
                  color={COLORS.primary}
                  backgroundColor="#FFF"
                />
              )}
            </View>
            
            <View style={styles.validityBox}>
              <Clock color={COLORS.primary} size={16} />
              <Text style={styles.validityText}>Válido por 24 horas</Text>
            </View>

            <Text style={styles.instruction}>
              Peça para a pessoa autorizada escanear este QR Code no aplicativo LocaBuild ao chegar no local.
            </Text>

            <TouchableOpacity style={styles.shareBtn} onPress={handleShare}>
              <Share2 color="#FFF" size={20} />
              <Text style={styles.shareBtnText}>Enviar para Terceiro</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cancelBtn} onPress={() => setStep(1)}>
              <Trash2 color="#EF4444" size={18} />
              <Text style={styles.cancelBtnText}>Cancelar Autorização</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', 
    paddingHorizontal: 20, paddingVertical: 15, backgroundColor: COLORS.card 
  },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  scroll: { padding: 20 },
  alertBox: { 
    flexDirection: 'row', backgroundColor: 'rgba(255, 193, 7, 0.1)', 
    padding: 20, borderRadius: SIZES.radius, borderWidth: 1, borderColor: 'rgba(255, 193, 7, 0.2)'
  },
  alertTextContent: { flex: 1, marginLeft: 15 },
  alertTitle: { color: '#FFC107', fontSize: 16, fontWeight: 'bold', marginBottom: 5 },
  alertText: { color: COLORS.textSecondary, fontSize: 12, lineHeight: 18 },
  card: { backgroundColor: COLORS.card, padding: 20, borderRadius: SIZES.radius },
  label: { color: '#FFF', fontSize: 14, fontWeight: 'bold', marginBottom: 10, marginTop: 15 },
  input: { 
    backgroundColor: COLORS.background, height: 50, borderRadius: 5, 
    paddingHorizontal: 15, color: '#FFF', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' 
  },
  checkboxContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 20 },
  checkbox: { 
    width: 24, height: 24, borderRadius: 6, borderWidth: 2, 
    borderColor: COLORS.primary, marginRight: 12, alignItems: 'center', justifyContent: 'center' 
  },
  checkboxActive: { backgroundColor: COLORS.primary },
  checkboxText: { color: COLORS.textSecondary, fontSize: 12, flex: 1 },
  mainBtn: { 
    backgroundColor: COLORS.primary, height: 60, borderRadius: SIZES.radius, 
    alignItems: 'center', justifyContent: 'center', marginTop: 30 
  },
  btnDisabled: { opacity: 0.5 },
  mainBtnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  qrContent: { alignItems: 'center', paddingTop: 20 },
  qrTitle: { color: '#FFF', fontSize: 22, fontWeight: 'bold', marginBottom: 30 },
  qrWrapper: { 
    padding: 25, backgroundColor: '#FFF', borderRadius: 20, 
    elevation: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.3, shadowRadius: 10
  },
  validityBox: { flexDirection: 'row', alignItems: 'center', marginTop: 25 },
  validityText: { color: COLORS.primary, fontSize: 14, fontWeight: 'bold', marginLeft: 8 },
  instruction: { color: COLORS.textSecondary, fontSize: 14, textAlign: 'center', marginTop: 20, lineHeight: 22, paddingHorizontal: 20 },
  shareBtn: { 
    width: '100%', height: 60, backgroundColor: COLORS.primary, borderRadius: SIZES.radius, 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 40 
  },
  shareBtnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginLeft: 10 },
  cancelBtn: { 
    flexDirection: 'row', alignItems: 'center', marginTop: 25, padding: 10 
  },
  cancelBtnText: { color: '#EF4444', fontSize: 14, fontWeight: 'bold', marginLeft: 8 },
});
