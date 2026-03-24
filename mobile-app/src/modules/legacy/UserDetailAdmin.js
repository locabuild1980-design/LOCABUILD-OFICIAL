import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
  Alert,
  Linking
} from 'react-native';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../services/firebaseConfig';
import { COLORS, SPACING, FONT_SIZE } from '../constants/theme';
import { 
  ArrowLeft, 
  User, 
  FileText, 
  Phone, 
  Calendar, 
  CheckCircle2, 
  XCircle, 
  ExternalLink 
} from 'lucide-react-native';

const UserDetailAdmin = ({ route, navigation }) => {
  const { userId } = route.params;
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    const fetchUserDetail = async () => {
      try {
        const docRef = doc(db, "users", userId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setUserData(docSnap.data());
        }
      } catch (error) {
        console.error("Error fetching user detail:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUserDetail();
  }, [userId]);

  const handleStatusUpdate = async (newStatus) => {
    Alert.alert(
      newStatus === 'aprovado' ? 'Aprovar Usuário' : 'Reprovar Usuário',
      `Deseja realmente alterar o status deste usuário para ${newStatus.toUpperCase()}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Confirmar', 
          onPress: async () => {
            try {
              setActionLoading(true);
              const userRef = doc(db, "users", userId);
              await updateDoc(userRef, {
                "seguranca.tipoUsuario": newStatus,
                "metadados.ultimoAcesso": new Date().toISOString()
              });
              
              setUserData(prev => ({
                ...prev,
                seguranca: { ...prev.seguranca, tipoUsuario: newStatus }
              }));
              
              Alert.alert('Sucesso', `Usuário ${newStatus} com sucesso!`);
            } catch (error) {
              Alert.alert('Erro', 'Não foi possível atualizar o status.');
            } finally {
              setActionLoading(false);
            }
          }
        }
      ]
    );
  };

  const openWhatsApp = () => {
    if (userData?.pessoal?.telefone) {
      const phone = userData.pessoal.telefone;
      Linking.openURL(`whatsapp://send?phone=55${phone}`);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Verificar Cadastro</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Status Badge */}
        <View style={styles.statusSection}>
          <View style={[
            styles.statusBadge, 
            { 
              backgroundColor: userData?.seguranca?.tipoUsuario === 'aprovado' ? '#10B98120' : '#F59E0B20',
              borderColor: userData?.seguranca?.tipoUsuario === 'aprovado' ? '#10B981' : '#F59E0B',
            }
          ]}>
            <Text style={styles.statusText}>
              {userData?.seguranca?.tipoUsuario?.toUpperCase() || 'PENDENTE'}
            </Text>
          </View>
        </View>

        {/* Pessoal Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Dados Pessoais</Text>
          
          <View style={styles.infoRow}>
            <User size={20} color={COLORS.primary} style={styles.icon} />
            <View>
              <Text style={styles.label}>Nome Completo</Text>
              <Text style={styles.value}>{userData?.pessoal?.nome}</Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <FileText size={20} color={COLORS.primary} style={styles.icon} />
            <View>
              <Text style={styles.label}>CPF</Text>
              <Text style={styles.value}>{userData?.pessoal?.cpf}</Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <Calendar size={20} color={COLORS.primary} style={styles.icon} />
            <View>
              <Text style={styles.label}>Data de Nascimento</Text>
              <Text style={styles.value}>{userData?.pessoal?.nascimento}</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.infoRow} onPress={openWhatsApp}>
            <Phone size={20} color={COLORS.primary} style={styles.icon} />
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>Telefone (WhatsApp)</Text>
              <Text style={styles.value}>{userData?.pessoal?.telefone}</Text>
            </View>
            <ExternalLink size={16} color={COLORS.primary} />
          </TouchableOpacity>
          
          <View style={styles.infoRow}>
            <FileText size={20} color={COLORS.primary} style={styles.icon} />
            <View>
              <Text style={styles.label}>RG / CNH</Text>
              <Text style={styles.value}>{userData?.pessoal?.documentoIdentidade}</Text>
            </View>
          </View>
        </View>

        {/* Security Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Segurança</Text>
          <Text style={styles.label}>E-mail</Text>
          <Text style={styles.value}>{userData?.seguranca?.email}</Text>
          <Text style={[styles.label, { marginTop: SPACING.sm }]}>UID do Firebase</Text>
          <Text style={styles.idValue}>{userId}</Text>
        </View>

        {/* Actions */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity 
            style={[styles.actionButton, styles.approveButton]}
            onPress={() => handleStatusUpdate('aprovado')}
            disabled={actionLoading}
          >
            {actionLoading ? <ActivityIndicator color="#FFF" /> : (
              <>
                <CheckCircle2 size={24} color="#FFF" />
                <Text style={styles.actionButtonText}>APROVAR</Text>
              </>
            )}
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.actionButton, styles.rejectButton]}
            onPress={() => handleStatusUpdate('reprovado')}
            disabled={actionLoading}
          >
            <XCircle size={24} color="#FFF" />
            <Text style={styles.actionButtonText}>REPROVAR</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  headerTitle: {
    fontSize: FONT_SIZE.lg,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  scrollContent: {
    padding: SPACING.lg,
  },
  statusSection: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  statusBadge: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  statusText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: FONT_SIZE.sm,
  },
  section: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: FONT_SIZE.md,
    fontWeight: 'bold',
    marginBottom: SPACING.lg,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  icon: {
    marginRight: SPACING.md,
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  value: {
    color: '#FFFFFF',
    fontSize: FONT_SIZE.md,
    fontWeight: '600',
  },
  idValue: {
    color: COLORS.textTertiary,
    fontSize: 10,
    marginTop: 2,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  actionButton: {
    flex: 0.48,
    height: 60,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  approveButton: {
    backgroundColor: '#10B981',
  },
  rejectButton: {
    backgroundColor: COLORS.error,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginLeft: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  }
});

export default UserDetailAdmin;
