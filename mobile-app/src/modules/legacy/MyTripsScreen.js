import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { ArrowLeft, MapPin } from 'lucide-react-native';

export default function MyTripsScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Minhas Viagens</Text>
        <View style={{ width: 24 }} />
      </View>
      
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.emptyContainer}>
          <View style={styles.iconCircle}>
            <MapPin color={COLORS.primary} size={32} />
          </View>
          <Text style={styles.emptyText}>Sua estrada está livre!</Text>
          <Text style={styles.emptySubtext}>As viagens que você realizar como parceiro aparecerão aqui.</Text>
        </View>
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
    padding: 20,
    backgroundColor: COLORS.card
  },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  content: { flexGrow: 1, justifyContent: 'center', padding: 20 },
  emptyContainer: { alignItems: 'center' },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 106, 5, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  emptyText: { color: '#FFF', fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  emptySubtext: { color: COLORS.textSecondary, fontSize: 14, textAlign: 'center', lineHeight: 20 }
});
