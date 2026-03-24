import React, { useState, useEffect } from 'react';
import {
  StyleSheet, Text, View, ScrollView, TouchableOpacity,
  SafeAreaView, Image, ActivityIndicator, Alert, Clipboard,
  Dimensions
} from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { ArrowLeft, CheckCircle2, Copy, Clock, ShieldCheck, CreditCard } from 'lucide-react-native';
import { paymentService } from '../../core/api/paymentService';

const { width } = Dimensions.get('window');

export default function CheckoutScreen({ navigation, route }) {
  // Dados passados pela tela de Seleção de Logística
  const { equipmentId, amount, name, logisticsType, logisticsPrice } = route.params || { 
    equipmentId: '1', amount: 150.00, name: 'Equipamento Exemplo', logisticsType: 'pool', logisticsPrice: 25.00
  };

  // Caução simulada (geralmente 3x a diária ou valor fixo dependendo do equipamento)
  const depositAmount = (amount - logisticsPrice) * 2; 

  const [loading, setLoading] = useState(false);
  const [pixData, setPixData] = useState(null); 
  const [status, setStatus] = useState('PENDING'); 
  const [secondsLeft, setSecondsLeft] = useState(600); 

  // ... (useEffects mantidos)

  // Timer regressivo
  useEffect(() => {
    if (status !== 'PENDING') return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [status]);

  // Polling para checar se pagou a cada 5s
  useEffect(() => {
    if (!pixData || status !== 'PENDING') return;
    
    const checkStatus = async () => {
      try {
        const response = await paymentService.getStatus(pixData.paymentId);
        if (response.status === 'PAID') {
          setStatus('PAID');
          Alert.alert('Pagamento Confirmado! 🎉', 'Seu aluguel foi reservado com sucesso.');
        }
      } catch (e) {
        console.log('Erro ao checar status:', e);
      }
    };

    const interval = setInterval(checkStatus, 5000);
    return () => clearInterval(interval);
  }, [pixData, status]);

  const generatePix = async () => {
    setLoading(true);
    try {
      // Mock de ID de pedido real aqui
      const response = await paymentService.createPix(amount, `ORD_${Date.now()}`);
      setPixData(response);
    } catch (error) {
      // Se a API falhar, usamos um mock para demonstração se você preferir
      Alert.alert('Erro na API', 'Não foi possível gerar a cobrança agora. Tente novamente mais tarde.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (pixData?.qrCodeLink) {
      Clipboard.setString(pixData.qrCodeLink);
      Alert.alert('Copiado!', 'Código PIX copiado para a área de transferência.');
    }
  };

  const formatTime = (seconds) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  };

  if (status === 'PAID') {
    return (
      <SafeAreaView style={styles.successContainer}>
        <CheckCircle2 color="#4CAF50" size={80} />
        <Text style={styles.successTitle}>Pagamento Recebido!</Text>
        <Text style={styles.successText}>Obrigado por escolher a LocaBuild.</Text>
        <TouchableOpacity 
          style={styles.primaryBtn} 
          onPress={() => navigation.navigate('MainTabs')}
        >
          <Text style={styles.primaryBtnText}>Voltar para Home</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFFFFF" size={26} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pagamento PIX</Text>
        <View style={{ width: 26 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Resumo Detalhado */}
        <View style={styles.summaryCard}>
          <Text style={styles.equipmentName}>{name}</Text>
          <View style={styles.divider} />
          
          <View style={styles.breakdownRow}>
             <Text style={styles.breakdownLabel}>Valor do Aluguel</Text>
             <Text style={styles.breakdownValue}>R$ {(amount - logisticsPrice).toFixed(2).replace('.', ',')}</Text>
          </View>
          
          <View style={styles.breakdownRow}>
             <Text style={styles.breakdownLabel}>Frete ({logisticsType === 'pool' ? 'LocaBuild Pool' : logisticsType})</Text>
             <Text style={styles.breakdownValue}>+ R$ {logisticsPrice.toFixed(2).replace('.', ',')}</Text>
          </View>

          <View style={styles.breakdownRow}>
             <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={styles.breakdownLabel}>Caução Reembolsável</Text>
                <TouchableOpacity onPress={() => Alert.alert('Sobre a Caução', 'Este valor é bloqueado como garantia e devolvido integralmente após a devolução do equipamento em bom estado.')}>
                   <Info color={COLORS.textSecondary} size={12} style={{ marginLeft: 5 }} />
                </TouchableOpacity>
             </View>
             <Text style={[styles.breakdownValue, { color: '#FFD700' }]}>R$ {depositAmount.toFixed(2).replace('.', ',')}</Text>
          </View>

          <View style={[styles.divider, { backgroundColor: COLORS.primary, height: 2, opacity: 0.3 }]} />

          <View style={styles.totalRow}>
             <Text style={styles.totalLabel}>Total Imediato</Text>
             <Text style={styles.totalValue}>R$ {(amount + depositAmount).toFixed(2).replace('.', ',')}</Text>
          </View>
        </View>

        {loading ? (
          <View style={styles.qrLoading}>
            <ActivityIndicator size="large" color={COLORS.primary} />
            <Text style={styles.loadingText}>Gerando QR Code...</Text>
          </View>
        ) : pixData ? (
          <View style={styles.qrContainer}>
            <Text style={styles.qrTitle}>Pague com PIX</Text>
            
            {/* Exibição do QR Code (Base64 vindo do backend) */}
            <View style={styles.qrWrapper}>
               <Image 
                 source={{ uri: `data:image/png;base64,${pixData.qrCode}` }} 
                 style={styles.qrImage} 
                 resizeMode="contain"
               />
            </View>

            <View style={styles.timerRow}>
              <Clock color={COLORS.primary} size={18} />
              <Text style={styles.timerText}>Vence em {formatTime(secondsLeft)}</Text>
            </View>

            <TouchableOpacity style={styles.copyBtn} onPress={copyToClipboard}>
              <View style={styles.copyIconBox}>
                <Copy color={COLORS.primary} size={20} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.copyLabel}>PIX Copia e Cola</Text>
                <Text style={styles.copySubLabel} numberOfLines={1}>{pixData.qrCodeLink}</Text>
              </View>
            </TouchableOpacity>

            <View style={styles.infoBox}>
              <ShieldCheck color={COLORS.textSecondary} size={16} />
              <Text style={styles.infoText}>Segurança LocaBuild (Split Ativo): seu valor está seguro até a retirada.</Text>
            </View>
          </View>
        ) : (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>Erro ao carregar PIX.</Text>
            <TouchableOpacity style={styles.retryBtn} onPress={generatePix}>
              <Text style={styles.retryText}>Tentar Novamente</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Rodapé informando formas de pagamento */}
        <View style={styles.footerInfo}>
           <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>
              <CreditCard color={COLORS.textSecondary} size={14} />
              <Text style={styles.footerLabel}>Pagamento Instantâneo via Banco Central</Text>
           </View>
           <Text style={styles.footerDesc}>O processamento do PIX é imediato e sua reserva será confirmada segundos após o pagamento.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 16, backgroundColor: COLORS.card,
    borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  headerTitle: { color: '#FFFFFF', fontSize: 17, fontWeight: 'bold' },
  scroll: { padding: 20 },

  summaryCard: {
    backgroundColor: COLORS.card, borderRadius: SIZES.radius,
    padding: 20, alignItems: 'center', marginBottom: 25,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)',
  },
  summaryLabel: { color: COLORS.textSecondary, fontSize: 14, marginBottom: 8 },
  totalValue: { color: COLORS.primary, fontSize: 32, fontWeight: 'bold' },
  totalLabel: { color: '#FFF', fontSize: 16, fontWeight: '900' },
  divider: { width: '100%', height: 1, backgroundColor: 'rgba(255,255,255,0.08)', marginVertical: 15 },
  equipmentName: { color: '#FFFFFF', fontSize: 17, fontWeight: 'bold' },

  breakdownRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginBottom: 10 },
  breakdownLabel: { color: COLORS.textSecondary, fontSize: 13 },
  breakdownValue: { color: '#FFF', fontSize: 13, fontWeight: 'bold' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', alignItems: 'center' },

  qrContainer: { alignItems: 'center' },
  qrTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold', marginBottom: 20 },
  qrWrapper: {
    width: width * 0.7, height: width * 0.7,
    backgroundColor: '#FFFFFF', borderRadius: 20,
    padding: 15, justifyContent: 'center', alignItems: 'center',
    marginBottom: 20,
  },
  qrImage: { width: '100%', height: '100%' },
  
  timerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 25 },
  timerText: { color: COLORS.textSecondary, fontSize: 15, marginLeft: 8 },

  copyBtn: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: COLORS.card, borderRadius: SIZES.radius,
    padding: 15, borderStyle: 'solid', borderWidth: 1, borderColor: 'rgba(255,107,0,0.2)',
    width: '100%', marginBottom: 20,
  },
  copyIconBox: {
    width: 44, height: 44, borderRadius: 12,
    backgroundColor: 'rgba(255,107,0,0.1)',
    justifyContent: 'center', alignItems: 'center', marginRight: 15,
  },
  copyLabel: { color: '#FFFFFF', fontSize: 13, fontWeight: 'bold' },
  copySubLabel: { color: COLORS.textSecondary, fontSize: 11, marginTop: 2 },

  infoBox: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10 },
  infoText: { color: COLORS.textSecondary, fontSize: 12, marginLeft: 8, flex: 1, lineHeight: 18 },

  successContainer: { flex: 1, backgroundColor: COLORS.background, justifyContent: 'center', alignItems: 'center', padding: 30 },
  successTitle: { color: '#FFFFFF', fontSize: 24, fontWeight: 'bold', marginTop: 25 },
  successText: { color: COLORS.textSecondary, fontSize: 16, marginTop: 10, textAlign: 'center', marginBottom: 40 },
  qrLoading: { marginTop: 50, alignItems: 'center' },
  loadingText: { color: COLORS.textSecondary, marginTop: 15 },
  
  primaryBtn: {
    backgroundColor: COLORS.primary, height: 55, borderRadius: SIZES.radius,
    paddingHorizontal: 30, justifyContent: 'center', alignItems: 'center',
    width: '100%',
  },
  primaryBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});
