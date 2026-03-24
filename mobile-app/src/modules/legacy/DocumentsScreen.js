import React, { useState } from 'react';
import { 
  StyleSheet, Text, View, TouchableOpacity, SafeAreaView, 
  ScrollView, Alert, StatusBar, ActivityIndicator 
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { 
  ArrowLeft, Mail, Phone, Camera, FileText, CheckCircle, 
  AlertCircle, Clock, RefreshCw, ChevronRight, ShieldCheck
} from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';

const STATUS = { approved: 'approved', pending: 'pending', rejected: 'rejected', missing: 'missing' };

function DocItem({ icon: Icon, title, desc, status, onAction, rejReason }) {
  const color = status === 'approved' ? '#4CAF50' : status === 'rejected' ? '#FF4444' : status === 'pending' ? '#FFC107' : COLORS.textSecondary;
  const label = status === 'approved' ? 'Verificado' : status === 'rejected' ? 'Rejeitado' : status === 'pending' ? 'Em análise' : 'Pendente';
  const StatusIcon = status === 'approved' ? CheckCircle : status === 'rejected' ? AlertCircle : status === 'pending' ? Clock : AlertCircle;
  
  return (
    <TouchableOpacity 
      style={styles.docCard} 
      onPress={onAction}
      disabled={status === 'approved' || status === 'pending'}
    >
      <View style={[styles.docIcon, { backgroundColor: `${color}15` }]}>
        <Icon color={color} size={22} />
      </View>
      <View style={{ flex: 1, marginLeft: 16 }}>
        <Text style={styles.docTitle}>{title}</Text>
        <Text style={styles.docDesc}>{desc}</Text>
        
        {rejReason && status === 'rejected' && (
          <View style={styles.rejContainer}>
            <AlertCircle color="#FF4444" size={12} />
            <Text style={styles.rejReason}>{rejReason}</Text>
          </View>
        )}

        <View style={styles.statusRow}>
           <StatusIcon color={color} size={14} />
           <Text style={[styles.statusText, { color }]}>{label}</Text>
        </View>
      </View>
      
      {status !== 'approved' && status !== 'pending' && (
        <ChevronRight color={COLORS.textSecondary} size={20} />
      )}
    </TouchableOpacity>
  );
}

export default function DocumentsScreen({ navigation }) {
  const [loading, setLoading] = useState(false);
  const [docs, setDocs] = useState({
    email:    STATUS.approved,
    phone:    STATUS.approved,
    document: STATUS.rejected,
    selfie:   STATUS.pending,
    address:  STATUS.missing,
  });

  const pickImage = async (type) => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permissão negada', 'Precisamos de acesso à câmera para verificar seus documentos.');
      return;
    }

    let result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setLoading(true);
      // Simula upload para o backend
      setTimeout(() => {
        setDocs(d => ({ ...d, [type]: STATUS.pending }));
        setLoading(false);
        Alert.alert('Sucesso', 'Documento enviado para análise da nossa equipe de segurança.');
      }, 1500);
    }
  };

  const nivel = Object.values(docs).filter(s => s === 'approved').length;
  const pct = Math.round((nivel / 5) * 100);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Verificação de Identidade</Text>
        <ShieldCheck color={COLORS.primary} size={24} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Verification Hub */}
        <View style={styles.levelCard}>
          <View style={styles.levelHeader}>
            <View>
              <Text style={styles.levelLabel}>Nível de Confiança</Text>
              <Text style={styles.levelPct}>{pct}% Verificado</Text>
            </View>
            <View style={styles.badgeContainer}>
               <Text style={styles.badgeText}>{nivel < 5 ? 'BRONZE' : 'OURO'}</Text>
            </View>
          </View>
          
          <View style={styles.progressBg}>
            <View style={[styles.progressFill, { width: `${pct}%` }]} />
          </View>
          
          <Text style={styles.levelHint}>Complete os 5 itens para desbloquear limites maiores e selo de verificado.</Text>
        </View>

        <Text style={styles.sectionTitle}>Checklist de Segurança</Text>
        
        <DocItem icon={Mail} title="E-mail" desc="Proteção da sua conta" status={docs.email} />
        <DocItem icon={Phone} title="Telefone" desc="Autenticação em duas etapas" status={docs.phone} />
        
        <DocItem
          icon={FileText} title="Documento com Foto" desc="RG, CNH ou Passaporte (Frente e Verso)"
          status={docs.document} rejReason="A foto está desfocada ou cortada."
          onAction={() => pickImage('document')}
        />
        
        <DocItem 
          icon={Camera} title="Selfie de Verificação" desc="Foto do seu rosto com o documento ao lado" 
          status={docs.selfie} 
          onAction={() => pickImage('selfie')} 
        />
        
        <DocItem 
          icon={FileText} title="Comprovante de Residência" desc="Conta recente (últimos 90 dias)" 
          status={docs.address} 
          onAction={() => pickImage('address')} 
        />

        <View style={styles.securityBox}>
          <ShieldCheck color="#4CAF50" size={20} />
          <Text style={styles.securityText}>
            Seus dados são criptografados de ponta a ponta e usados apenas para fins de conformidade jurídica.
          </Text>
        </View>

        {loading && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color={COLORS.primary} />
            <Text style={styles.loadingText}>Processando imagem...</Text>
          </View>
        )}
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
    paddingHorizontal: 20, 
    paddingVertical: 15, 
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  headerTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.background, alignItems: 'center', justifyContent: 'center' },
  
  scroll: { padding: 20, paddingBottom: 40 },
  
  levelCard: { 
    backgroundColor: COLORS.card, 
    borderRadius: 24, 
    padding: 24, 
    marginBottom: 25,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  levelHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 },
  levelLabel: { color: COLORS.textSecondary, fontSize: 12, fontWeight: '600', textTransform: 'uppercase' },
  levelPct: { color: '#FFF', fontSize: 24, fontWeight: 'bold', marginTop: 4 },
  badgeContainer: { backgroundColor: COLORS.primary, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 8 },
  badgeText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },
  
  progressBg: { width: '100%', height: 10, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 5, marginBottom: 15, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 5 },
  levelHint: { color: COLORS.textSecondary, fontSize: 12, lineHeight: 18 },
  
  sectionTitle: { color: '#FFF', fontSize: 15, fontWeight: 'bold', marginBottom: 15, marginLeft: 5 },
  
  docCard: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: COLORS.card, 
    borderRadius: 20, 
    padding: 16, 
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.03)',
  },
  docIcon: { width: 50, height: 50, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  docTitle: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },
  docDesc: { color: COLORS.textSecondary, fontSize: 11, marginTop: 2 },
  
  statusRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  statusText: { fontSize: 12, fontWeight: 'bold', marginLeft: 6 },
  
  rejContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 10, backgroundColor: 'rgba(255,68,68,0.1)', padding: 8, borderRadius: 8 },
  rejReason: { color: '#FF4444', fontSize: 11, marginLeft: 6, flex: 1 },
  
  securityBox: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: 'rgba(76, 175, 80, 0.05)', 
    borderRadius: 15, 
    padding: 16, 
    marginTop: 20,
    borderWidth: 1,
    borderColor: 'rgba(76, 175, 80, 0.1)',
  },
  securityText: { color: COLORS.textSecondary, fontSize: 11, marginLeft: 12, flex: 1, lineHeight: 16 },
  
  loadingOverlay: { 
    position: 'absolute', 
    top: 0, left: 0, right: 0, bottom: 0, 
    backgroundColor: 'rgba(0,0,0,0.7)', 
    alignItems: 'center', 
    justifyContent: 'center',
    borderRadius: 20,
  },
  loadingText: { color: '#FFF', marginTop: 15, fontWeight: 'bold' },
});
