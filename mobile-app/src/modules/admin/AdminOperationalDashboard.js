import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, ScrollView, FlatList } from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { ArrowLeft, AlertTriangle, Truck, Clock, ShieldCheck, Search, Filter } from 'lucide-react-native';

const MetricBox = ({ label, value, color }) => (
  <View style={styles.metricItem}>
    <Text style={styles.metricLabel}>{label}</Text>
    <Text style={[styles.metricValue, { color }]}>{value}</Text>
  </View>
);

const OrderItem = ({ id, client, equipment, status, delay }) => (
  <View style={styles.orderCard}>
     <View style={styles.orderHeader}>
        <Text style={styles.orderId}>#{id}</Text>
        <View style={[styles.statusBadge, { backgroundColor: delay ? 'rgba(255,82,82,0.1)' : 'rgba(0,200,83,0.1)' }]}>
           <Text style={[styles.statusText, { color: delay ? '#FF5252' : '#00C853' }]}>
             {delay ? 'ATRASADO' : status}
           </Text>
        </View>
     </View>
     <Text style={styles.orderClient}>{client}</Text>
     <Text style={styles.orderEquip}>{equipment}</Text>
     {delay && (
       <View style={styles.delayBox}>
          <AlertTriangle color="#FF5252" size={14} />
          <Text style={styles.delayText}>+ {delay}h de atraso na devolução</Text>
       </View>
     )}
  </View>
);

export default function AdminOperationalDashboard({ navigation }) {
  const operations = [
    { id: 'LB-1045', client: 'João Silva', equipment: 'Betoneira 120L', status: 'EM CURSO', delay: '4' },
    { id: 'LB-1046', client: 'Construtora Norte', equipment: 'Compactador Sapo', status: 'ENTREGUE', delay: null },
    { id: 'LB-1047', client: 'Mário Souza', equipment: 'Gerador 10kVA', status: 'COLETA PENDENTE', delay: null },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Gestão Operacional</Text>
        <TouchableOpacity>
           <Filter color="#FFF" size={20} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.metricsGrid}>
           <MetricBox label="LOCAÇÕES ATIVAS" value="42" color="#FFF" />
           <MetricBox label="EM TRANSPORTE" value="18" color={COLORS.primary} />
           <MetricBox label="ATRASOS CRÍTICOS" value="05" color="#FF5252" />
        </View>

        <View style={styles.riskAlert}>
           <AlertTriangle color="#FFC107" size={24} />
           <View style={{ marginLeft: 15, flex: 1 }}>
              <Text style={styles.riskTitle}>Alerta de Risco Operacional</Text>
              <Text style={styles.riskSub}>3 coletas em Itinga ultrapassaram o tempo médio de espera.</Text>
           </View>
        </View>

        <View style={styles.sectionHeader}>
           <Text style={styles.sectionTitle}>Monitoramento de Contratos</Text>
           <TouchableOpacity><Text style={styles.viewAll}>Ver Todos</Text></TouchableOpacity>
        </View>

        {operations.map(item => (
          <OrderItem key={item.id} {...item} />
        ))}

        <View style={styles.sectionHeader}>
           <Text style={styles.sectionTitle}>Incidentes Reportados</Text>
           <View style={styles.badgeCount}><Text style={styles.badgeText}>2</Text></View>
        </View>

        <View style={styles.incidentBox}>
           <View style={styles.incidentHeader}>
              <View style={styles.incidentType}>
                 <ShieldAlert color="#FF5252" size={14} />
                 <Text style={styles.incidentTypeText}>QUEBRA TÉCNICA</Text>
              </View>
              <Text style={styles.incidentTime}>HÁ 12 MIN</Text>
           </View>
           <Text style={styles.incidentMsg}>Compactador #LB-1049 parou de funcionar na obra Cabula.</Text>
           <TouchableOpacity style={styles.actionBtn}>
              <Text style={styles.actionBtnText}>Acompanhar no Chat</Text>
           </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', 
    padding: 20, backgroundColor: COLORS.card 
  },
  headerTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  scroll: { padding: 20 },
  metricsGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25 },
  metricItem: { backgroundColor: COLORS.card, padding: 15, borderRadius: 12, width: '31%', alignItems: 'center' },
  metricLabel: { color: COLORS.textSecondary, fontSize: 8, fontWeight: 'bold', marginBottom: 5 },
  metricValue: { fontSize: 20, fontWeight: 'bold' },
  riskAlert: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,193,7,0.05)', padding: 20, borderRadius: 12, marginBottom: 30, borderWidth: 1, borderColor: 'rgba(255,193,7,0.2)' },
  riskTitle: { color: '#FFC107', fontSize: 14, fontWeight: 'bold' },
  riskSub: { color: COLORS.textSecondary, fontSize: 12, marginTop: 4 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  sectionTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  viewAll: { color: COLORS.primary, fontSize: 12, fontWeight: 'bold' },
  orderCard: { backgroundColor: COLORS.card, padding: 20, borderRadius: 12, marginBottom: 15 },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  orderId: { color: COLORS.textSecondary, fontSize: 12, fontWeight: 'bold' },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  statusText: { fontSize: 10, fontWeight: 'bold' },
  orderClient: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  orderEquip: { color: COLORS.textSecondary, fontSize: 13, marginTop: 4 },
  delayBox: { flexDirection: 'row', alignItems: 'center', marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)' },
  delayText: { color: '#FF5252', fontSize: 11, fontWeight: 'bold', marginLeft: 8 },
  badgeCount: { backgroundColor: '#FF5252', borderRadius: 10, paddingHorizontal: 8, paddingVertical: 2, marginLeft: 10 },
  badgeText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },
  incidentBox: { backgroundColor: COLORS.card, padding: 20, borderRadius: 12, marginBottom: 15, borderLeftWidth: 4, borderLeftColor: '#FF5252' },
  incidentHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  incidentType: { flexDirection: 'row', alignItems: 'center' },
  incidentTypeText: { color: '#FF5252', fontSize: 10, fontWeight: 'bold', marginLeft: 5 },
  incidentTime: { color: COLORS.textSecondary, fontSize: 10 },
  incidentMsg: { color: '#FFF', fontSize: 13, lineHeight: 18 },
  actionBtn: { backgroundColor: 'rgba(255,255,255,0.05)', padding: 12, borderRadius: 8, alignItems: 'center', marginTop: 15 },
  actionBtnText: { color: '#FFF', fontSize: 12, fontWeight: 'bold' }
});
