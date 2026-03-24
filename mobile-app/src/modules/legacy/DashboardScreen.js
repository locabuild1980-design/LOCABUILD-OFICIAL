import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
  Dimensions
} from 'react-native';
import { Wallet, Construction, Truck, Lock, ChevronRight, Activity } from 'lucide-react-native';
import { auth, db } from '../services/firebaseConfig';
import { doc, onSnapshot } from 'firebase/firestore';
import { COLORS, SPACING, FONT_SIZE } from '../constants/theme';

const { width } = Dimensions.get('window');

export default function DashboardScreen({ navigation }) {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    // Lógica Regra de Ouro: onSnapshot para atualização em tempo real
    const unsub = onSnapshot(doc(db, "users", user.uid), (doc) => {
      if (doc.exists()) {
        setUserData(doc.data());
      }
      setLoading(false);
    });

    return () => unsub();
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  const userType = userData?.seguranca?.tipoUsuario || 'pendente';
  const isApproved = userType === 'aprovado' || userType === 'admin';

  // Conteúdo Baseado no Perfil
  const getDashboardData = () => {
    switch (userType) {
      case 'locador':
        return {
          label1: 'Ganhos Acumulados',
          value1: 'R$ 0,00',
          label2: 'Máquinas Alugadas',
          value2: '0',
          actionText: 'CADASTRAR EQUIPAMENTO',
          icon: Construction
        };
      case 'parceiro':
        return {
          label1: 'Ganhos Fretes',
          value1: 'R$ 0,00',
          label2: 'Rotas Concluídas',
          value2: '0',
          actionText: 'VER FRETES PRÓXIMOS',
          icon: Truck
        };
      default: // locatário ou pendente
        return {
          label1: 'Contratos Ativos',
          value1: '0',
          label2: 'Crédito LocaBuild',
          value2: 'R$ 0,00',
          actionText: 'BUSCAR MÁQUINAS',
          icon: Construction
        };
    }
  };

  const dashboard = getDashboardData();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* HEADER DE BOAS VINDAS */}
      <View style={styles.header}>
        <Text style={styles.textoOla}>Olá, {userData?.pessoal?.nome?.split(' ')[0] || 'Josias'}! 👋</Text>
        <View style={styles.profileBadge}>
          <Text style={styles.statusLabel}>
            PERFIL: {userType.toUpperCase()}
          </Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* CARDS DE RESUMO FINANCEIRO */}
        <View style={styles.row}>
          <View style={styles.cardInfo}>
            <Wallet color={COLORS.primary} size={24} />
            <Text style={styles.cardLabel}>{dashboard.label1}</Text>
            <Text style={styles.cardValue}>{dashboard.value1}</Text>
          </View>

          <View style={styles.cardInfo}>
            <Activity color={COLORS.primary} size={24} />
            <Text style={styles.cardLabel}>{dashboard.label2}</Text>
            <Text style={styles.cardValue}>{dashboard.value2}</Text>
          </View>
        </View>

        {/* ÁREA DE CONTEÚDO / BLOQUEIO */}
        {!isApproved ? (
          <View style={styles.lockContainer}>
            <View style={styles.lockCircle}>
              <Lock color={COLORS.primary} size={40} />
            </View>
            <Text style={styles.lockTitle}>Cadastro em Análise</Text>
            <Text style={styles.lockSubtitle}>
              Seus documentos foram enviados com sucesso. Nossa equipe está verificando seu CPF para liberar o painel completo.
            </Text>
            <TouchableOpacity style={styles.supportButton}>
              <Text style={styles.supportButtonText}>Falar com Suporte</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {/* BOTÃO DE AÇÃO PRINCIPAL (LARANJA) */}
            <TouchableOpacity 
              style={styles.botaoPrincipal}
              onPress={() => {
                if (userType === 'locador') navigation.navigate('RegisterEquipment');
                else navigation.navigate('Home');
              }}
            >
              <Text style={styles.textoBotao}>{dashboard.actionText}</Text>
              <ChevronRight color="#FFF" size={20} />
            </TouchableOpacity>

            {/* LISTA DE ATIVIDADES RECENTES */}
            <Text style={styles.tituloSecao}>Atividades Recentes</Text>
            <View style={styles.listaVazia}>
              <Text style={styles.textoVazio}>Nenhuma atividade registrada ainda.</Text>
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: COLORS.background 
  },
  header: { 
    padding: SPACING.lg,
    paddingTop: SPACING.xl
  },
  textoOla: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    color: '#FFF',
    marginBottom: 8
  },
  profileBadge: {
    backgroundColor: 'rgba(255, 102, 0, 0.1)',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 102, 0, 0.3)'
  },
  statusLabel: { 
    color: COLORS.primary, 
    fontSize: 12, 
    fontWeight: '800' 
  },
  scrollContent: { 
    padding: SPACING.lg 
  },
  row: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginBottom: SPACING.lg 
  },
  cardInfo: { 
    backgroundColor: COLORS.surface, 
    width: (width - 60) / 2, 
    padding: 18, 
    borderRadius: 16, 
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  cardLabel: { 
    color: COLORS.textSecondary, 
    fontSize: 12, 
    marginTop: 10 
  },
  cardValue: { 
    color: '#FFF', 
    fontSize: 20, 
    fontWeight: 'bold',
    marginTop: 4
  },
  lockContainer: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 102, 0, 0.2)',
    marginTop: 10
  },
  lockCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 102, 0, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20
  },
  lockTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10
  },
  lockSubtitle: {
    color: COLORS.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 25
  },
  supportButton: {
    borderWidth: 1,
    borderColor: COLORS.primary,
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 12
  },
  supportButtonText: {
    color: COLORS.primary,
    fontWeight: 'bold'
  },
  botaoPrincipal: { 
    backgroundColor: COLORS.primary, 
    height: 60, 
    borderRadius: 16, 
    flexDirection: 'row',
    justifyContent: 'center', 
    alignItems: 'center', 
    marginTop: 10,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5
  },
  textoBotao: { 
    color: '#FFF', 
    fontWeight: 'bold', 
    fontSize: 16,
    marginRight: 8
  },
  tituloSecao: { 
    color: '#FFF', 
    fontSize: 18, 
    fontWeight: 'bold', 
    marginTop: 35, 
    marginBottom: 15 
  },
  listaVazia: { 
    padding: 40, 
    alignItems: 'center', 
    borderStyle: 'dashed', 
    borderWidth: 1, 
    borderColor: '#333', 
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.02)'
  },
  textoVazio: { 
    color: COLORS.textTertiary,
    fontSize: 14
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background
  }
});
