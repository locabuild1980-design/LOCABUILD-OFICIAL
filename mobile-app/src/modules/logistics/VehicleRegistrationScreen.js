import React, { useState, useEffect } from 'react';
import {
  StyleSheet, Text, View, TextInput, TouchableOpacity,
  SafeAreaView, ScrollView, Alert, ActivityIndicator,
  KeyboardAvoidingView, Platform, Image, Switch
} from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import {
  ArrowLeft, Truck, CreditCard, Palette, Calendar, 
  Fuel, Clipboard, User, Package, HelpCircle, Camera, Plus, X
} from 'lucide-react-native';
import { vehicleService } from '../../core/api/api';
import { auth } from '../../core/firebaseConfig';
import * as ImagePicker from 'expo-image-picker';

// ─── Catálogos ───────────────────────────────────────────────────────────────
const CORES = ['Branco', 'Preto', 'Prata', 'Cinza', 'Vermelho', 'Azul', 'Outra'];
const COMBUSTIVEIS = ['Diesel', 'Gasolina', 'Flex', 'Elétrico', 'GNV'];
const ANOS = Array.from({ length: 45 }, (_, i) => (2025 - i).toString());

// ─── Componentes de UI Reutilizáveis ──────────────────────────────────────────
function Field({ label, value, onChangeText, placeholder, keyboardType, multiline, error }) {
  return (
    <View style={styles.fieldContainer}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        style={[styles.input, multiline && styles.multiline, error && styles.inputError]}
        placeholder={placeholder}
        placeholderTextColor={COLORS.textSecondary}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType || 'default'}
        multiline={multiline}
      />
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

function Selector({ label, value, options, onSelect, error }) {
  const [open, setOpen] = useState(false);
  return (
    <View style={styles.fieldContainer}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TouchableOpacity
        style={[styles.input, error && styles.inputError]}
        onPress={() => setOpen(!open)}
      >
        <Text style={[styles.inputValue, !value && { color: COLORS.textSecondary }]}>
          {value || `Selecionar ${label}`}
        </Text>
      </TouchableOpacity>
      {error && <Text style={styles.errorText}>{error}</Text>}
      {open && (
        <View style={styles.dropdown}>
          {options.map((opt) => (
            <TouchableOpacity
              key={opt}
              style={styles.option}
              onPress={() => { onSelect(opt); setOpen(false); }}
            >
              <Text style={styles.optionText}>{opt}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

export default function VehicleRegistrationScreen({ navigation }) {
  const [loading, setLoading] = useState(false);
  const [brandModel, setBrandModel] = useState('');
  const [plate, setPlate] = useState('');
  const [color, setColor] = useState('');
  const [year, setYear] = useState('');
  const [fuelType, setFuelType] = useState('');
  const [renavam, setRenavam] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [cargoAccessories, setCargoAccessories] = useState('');
  const [document, setDocument] = useState(null);
  const [errors, setErrors] = useState({});

  const handlePickDocument = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });

    if (!result.canceled) {
      setDocument(result.assets[0].uri);
      setErrors({ ...errors, document: null });
    }
  };

  const validate = () => {
    const e = {};
    if (brandModel.length < 3) e.brandModel = 'Informe marca e modelo.';
    if (!plate) e.plate = 'Placa obrigatória.';
    if (!color) e.color = 'Selecione a cor.';
    if (!year) e.year = 'Selecione o ano.';
    if (!fuelType) e.fuelType = 'Selecione o combustível.';
    if (renavam.length !== 11) e.renavam = 'RENAVAM deve ter 11 dígitos.';
    if (ownerName.length < 5) e.ownerName = 'Informe o nome do proprietário.';
    
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleRegister = async () => {
    if (!validate()) return;

    setLoading(true);
    try {
      const vehicleData = {
        partner_user_id: auth.currentUser.uid,
        brand_model: brandModel,
        plate: plate.toUpperCase(),
        color,
        year: parseInt(year),
        fuel_type: fuelType,
        renavam,
        owner_name: ownerName,
        cargo_accessories: cargoAccessories,
        document_url: document,
        status: 'pending_review'
      };

      await vehicleService.register(vehicleData);

      Alert.alert('Sucesso! 🚚', 'Seu veículo foi enviado para análise e em breve estará ativo.', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      Alert.alert('Erro', error.response?.data?.message || 'Falha ao cadastrar veículo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <ArrowLeft color="#FFFFFF" size={26} />
          </TouchableOpacity>
          <View style={styles.logoContainer}>
            <Image 
              source={require('../../assets/logo_oficial.png')} 
              style={styles.logo} 
              resizeMode="contain"
            />
          </View>
          <View style={{ width: 26 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scroll}>
          <Text style={styles.title}>Seja um Transportador</Text>
          <Text style={styles.subtitle}>Cadastre seu veículo para começar a faturar com o Pool LocaBuild.</Text>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Dados do Veículo</Text>

            <Field 
              label="Marca / Modelo *" 
              value={brandModel} 
              onChangeText={setBrandModel} 
              placeholder="Ex: Ford Cargo 2428" 
              error={errors.brandModel}
            />

            <View style={styles.row}>
               <View style={{ flex: 1, marginRight: 10 }}>
                  <Field 
                    label="Placa *" 
                    value={plate} 
                    onChangeText={setPlate} 
                    placeholder="ABC1D23" 
                    error={errors.plate}
                  />
               </View>
               <View style={{ flex: 1 }}>
                  <Selector 
                    label="Ano *" 
                    value={year} 
                    options={ANOS} 
                    onSelect={setYear} 
                    error={errors.year}
                  />
               </View>
            </View>

            <View style={styles.row}>
               <View style={{ flex: 1, marginRight: 10 }}>
                  <Selector 
                    label="Cor *" 
                    value={color} 
                    options={CORES} 
                    onSelect={setColor} 
                    error={errors.color}
                  />
               </View>
               <View style={{ flex: 1 }}>
                  <Selector 
                    label="Combustível *" 
                    value={fuelType} 
                    options={COMBUSTIVEIS} 
                    onSelect={setFuelType} 
                    error={errors.fuelType}
                  />
               </View>
            </View>

            <Field 
              label="RENAVAM *" 
              value={renavam} 
              onChangeText={setRenavam} 
              placeholder="11 dígitos" 
              keyboardType="number-pad"
              error={errors.renavam}
            />

            <Field 
              label="Nome do Proprietário (CRLV) *" 
              value={ownerName} 
              onChangeText={setOwnerName} 
              placeholder="Nome completo conforme documento" 
              error={errors.ownerName}
            />

            <Field 
              label="Acessórios para Carga" 
              value={cargoAccessories} 
              onChangeText={setCargoAccessories} 
              placeholder="Ex: Rampa, guincho, cintos de segurança..." 
              multiline
            />

            <Text style={styles.fieldLabel}>Documento do Veículo (CRLV)</Text>
            <TouchableOpacity style={styles.uploadBtn} onPress={handlePickDocument}>
              {document ? (
                <Image source={{ uri: document }} style={styles.uploadedImg} />
              ) : (
                <>
                  <Camera color={COLORS.primary} size={24} />
                  <Text style={styles.uploadText}>Anexar CRLV (Foto ou PDF)</Text>
                </>
              )}
            </TouchableOpacity>

            <View style={styles.infoBox}>
               <Clipboard color={COLORS.primary} size={16} />
               <Text style={styles.infoText}>O envio do documento é essencial para validação da sua conta de parceiro.</Text>
            </View>
          </View>

          <TouchableOpacity 
            style={[styles.registerBtn, loading && { opacity: 0.7 }]} 
            onPress={handleRegister}
            disabled={loading}
          >
            {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.registerBtnText}>Cadastrar Veículo</Text>}
          </TouchableOpacity>

          <TouchableOpacity style={styles.supportRow}>
            <HelpCircle color={COLORS.textSecondary} size={16} />
            <Text style={styles.supportText}>Fale conosco</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', 
    paddingHorizontal: 20, paddingVertical: 15, backgroundColor: COLORS.card 
  },
  logoContainer: { width: 140, height: 40, justifyContent: 'center', alignItems: 'center' },
  logo: { width: '100%', height: '100%' },
  scroll: { padding: 20, paddingBottom: 40 },
  title: { color: '#FFF', fontSize: 24, fontWeight: 'bold', textAlign: 'center' },
  subtitle: { color: COLORS.textSecondary, fontSize: 13, textAlign: 'center', marginTop: 8, marginBottom: 25 },
  card: { backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 20, marginBottom: 20 },
  cardTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 20 },
  row: { flexDirection: 'row' },
  fieldContainer: { marginBottom: 15 },
  fieldLabel: { color: COLORS.textSecondary, fontSize: 12, marginBottom: 6 },
  input: { 
    backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: SIZES.radius, 
    paddingHorizontal: 15, height: 50, color: '#FFF', fontSize: 15,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', justifyContent: 'center'
  },
  multiline: { height: 80, paddingTop: 12 },
  inputError: { borderColor: '#FF4444' },
  inputValue: { color: '#FFF', fontSize: 15 },
  errorText: { color: '#FF4444', fontSize: 11, marginTop: 4 },
  dropdown: { 
    backgroundColor: '#1A1845', borderRadius: 8, marginTop: 4, 
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', maxHeight: 200, overflow: 'scroll'
  },
  option: { padding: 12, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  optionText: { color: '#FFF', fontSize: 14 },
  uploadBtn: { 
    height: 120, borderStyle: 'dashed', borderWidth: 1.5, borderColor: COLORS.primary,
    borderRadius: 10, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255,107,0,0.05)',
    overflow: 'hidden'
  },
  uploadedImg: { width: '100%', height: '100%' },
  uploadText: { color: COLORS.primary, fontSize: 13, marginTop: 10 },
  infoBox: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,107,0,0.1)',
    padding: 12, borderRadius: 8, marginTop: 20
  },
  infoText: { color: COLORS.textSecondary, fontSize: 11, marginLeft: 8, flex: 1 },
  registerBtn: { 
    backgroundColor: COLORS.primary, height: 60, borderRadius: SIZES.radius,
    justifyContent: 'center', alignItems: 'center'
  },
  registerBtnText: { color: '#FFF', fontSize: 17, fontWeight: 'bold' },
  supportRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 20 },
  supportText: { color: COLORS.textSecondary, fontSize: 13, marginLeft: 6, textDecorationLine: 'underline' }
});
