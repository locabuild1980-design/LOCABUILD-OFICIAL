import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  Platform,
  Alert,
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { ArrowLeft, Camera, Check, AlertTriangle, ShieldCheck, ChevronRight } from 'lucide-react-native';

const CHECKLIST_ITEMS = [
  { id: 1, label: 'Nível de Combustível/Bateria', type: 'status' },
  { id: 2, label: 'Integridade da Estrutura (Danos Visíveis)', type: 'check' },
  { id: 3, label: 'Funcionamento do Painel Digital', type: 'check' },
  { id: 4, label: 'Vazamentos de Óleo/Hidráulico', type: 'check' },
  { id: 5, label: 'Condição dos Pneus/Lagartas', type: 'status' },
];

const InspectionScreen = ({ navigation }) => {
  const [completedItems, setCompletedItems] = useState([]);
  const [photos, setPhotos] = useState([]);

  const toggleCheck = (id) => {
    if (completedItems.includes(id)) {
      setCompletedItems(prev => prev.filter(item => item !== id));
    } else {
      setCompletedItems(prev => [...prev, id]);
    }
  };

  const handleFinish = () => {
    if (completedItems.length < CHECKLIST_ITEMS.length || photos.length < 2) {
      Alert.alert(
        'Vistoria Incompleta',
        'Por favor, preencha todo o checklist e tire pelo menos 2 fotos para garantir a segurança da locação.'
      );
    } else {
      Alert.alert(
        'Vistoria Enviada!',
        'A vistoria foi registrada com sucesso e enviada para o locador. O seguro já está ativo.',
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Vistoria Digital (Check-in)</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Info do Equipamento */}
        <View style={styles.infoCard}>
          <ShieldCheck color={COLORS.primary} size={24} />
          <View style={{ marginLeft: 15, flex: 1 }}>
            <Text style={styles.infoTitle}>Garantia LocaBuild</Text>
            <Text style={styles.infoSub}>Preencha a vistoria para ativar o seguro contra danos e roubos.</Text>
          </View>
        </View>

        {/* Upload de Fotos */}
        <Text style={styles.sectionTitle}>Fotos do Equipamento</Text>
        <Text style={styles.sectionSub}>Tire fotos de todos os ângulos da máquina.</Text>
        
        <View style={styles.photoContainer}>
          <TouchableOpacity style={styles.photoBox}>
            <Camera color={COLORS.textSecondary} size={28} />
            <Text style={styles.photoLabel}>Frente</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.photoBox}>
            <Camera color={COLORS.textSecondary} size={28} />
            <Text style={styles.photoLabel}>Lados</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.photoBox}>
            <Camera color={COLORS.textSecondary} size={28} />
            <Text style={styles.photoLabel}>Painel</Text>
          </TouchableOpacity>
        </View>

        {/* Checklist */}
        <Text style={[styles.sectionTitle, { marginTop: 30 }]}>Checklist de Integridade</Text>
        <View style={styles.checklistContainer}>
          {CHECKLIST_ITEMS.map((item) => (
            <TouchableOpacity 
              key={item.id} 
              style={styles.checkItem}
              onPress={() => toggleCheck(item.id)}
            >
              <View style={[
                styles.checkBtn,
                completedItems.includes(item.id) && styles.checkBtnActive
              ]}>
                {completedItems.includes(item.id) && <Check color="#FFF" size={12} />}
              </View>
              <Text style={[
                styles.checkLabel,
                completedItems.includes(item.id) && styles.textCompleted
              ]}>
                {item.label}
              </Text>
              {completedItems.includes(item.id) ? (
                <Check color={COLORS.primary} size={18} />
              ) : (
                <ChevronRight color="rgba(255,255,255,0.1)" size={18} />
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Alerta de Dano */}
        <TouchableOpacity style={styles.reportDano}>
          <AlertTriangle color="#F59E0B" size={18} />
          <Text style={styles.reportText}>Relatar avaria ou dano existente</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.finishBtn} onPress={handleFinish}>
          <Text style={styles.finishText}>Finalizar Vistoria e Receber</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 0 : 20,
    paddingBottom: 20,
    backgroundColor: COLORS.card,
  },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  content: { padding: 20 },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    padding: 18,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
    marginBottom: 30,
  },
  infoTitle: { color: COLORS.primary, fontSize: 14, fontWeight: 'bold' },
  infoSub: { color: COLORS.textSecondary, fontSize: 12, marginTop: 4, lineHeight: 18 },
  sectionTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  sectionSub: { color: COLORS.textSecondary, fontSize: 13, marginTop: 4, marginBottom: 20 },
  photoContainer: { flexDirection: 'row', justifyContent: 'space-between' },
  photoBox: {
    width: '31%',
    aspectRatio: 1,
    backgroundColor: COLORS.card,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: 'rgba(255,255,255,0.2)',
  },
  photoLabel: { color: COLORS.textSecondary, fontSize: 11, marginTop: 8, fontWeight: 'bold' },
  checklistContainer: { marginTop: 10 },
  checkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    padding: 18,
    borderRadius: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  checkBtn: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
    marginRight: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkBtnActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  checkLabel: { flex: 1, color: COLORS.textSecondary, fontSize: 14 },
  textCompleted: { color: '#FFF', fontWeight: 'bold' },
  reportDano: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  reportText: { color: '#F59E0B', fontSize: 14, fontWeight: 'bold', marginLeft: 8 },
  finishBtn: {
    backgroundColor: COLORS.primary,
    height: 55,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  finishText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
});

export default InspectionScreen;
