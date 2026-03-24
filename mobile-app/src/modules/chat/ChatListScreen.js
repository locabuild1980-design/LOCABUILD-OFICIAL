import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, FlatList } from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { ArrowLeft, MessageSquare, Search, Clock, ChevronRight } from 'lucide-react-native';

const ChatItem = ({ title, lastMessage, time, unread, onPress }) => (
  <TouchableOpacity style={styles.chatCard} onPress={onPress}>
    <View style={styles.avatar}>
       <MessageSquare color={COLORS.primary} size={20} />
       {unread > 0 && <View style={styles.unreadBadge}><Text style={styles.unreadText}>{unread}</Text></View>}
    </View>
    <View style={styles.chatInfo}>
       <View style={styles.chatHeader}>
          <Text style={styles.chatTitle}>{title}</Text>
          <Text style={styles.chatTime}>{time}</Text>
       </View>
       <Text style={styles.lastMessage} numberOfLines={1}>{lastMessage}</Text>
    </View>
    <ChevronRight color="rgba(255,255,255,0.1)" size={18} />
  </TouchableOpacity>
);

export default function ChatListScreen({ navigation }) {
  const chats = [
    { id: '1', title: 'Pedido #LB-1045 (Locador)', lastMessage: 'O equipamento já está pronto para retirada.', time: '14:20', unread: 1 },
    { id: '2', title: 'Frete Pool #P-88 (Logística)', lastMessage: 'Estou chegando na primeira parada.', time: 'Ontem', unread: 0 },
    { id: '3', title: 'Suporte LocaBuild', lastMessage: 'Olá! Como podemos ajudar hoje?', time: 'Sex', unread: 0 },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Mensagens</Text>
        <TouchableOpacity>
           <Search color="#FFF" size={20} />
        </TouchableOpacity>
      </View>

      <FlatList 
        data={chats}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <ChatItem 
            {...item} 
            onPress={() => navigation.navigate('ChatRoom', { chatId: item.id, title: item.title })}
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>Nenhuma conversa iniciada.</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', 
    padding: 20, backgroundColor: COLORS.card 
  },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  list: { padding: 20 },
  chatCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, padding: 15, borderRadius: 12, marginBottom: 12 },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: 'rgba(255,255,255,0.05)', alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  unreadBadge: { position: 'absolute', top: 0, right: 0, backgroundColor: COLORS.primary, width: 18, height: 18, borderRadius: 9, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: COLORS.card },
  unreadText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },
  chatInfo: { flex: 1 },
  chatHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  chatTitle: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },
  chatTime: { color: COLORS.textSecondary, fontSize: 11 },
  lastMessage: { color: COLORS.textSecondary, fontSize: 12 },
  empty: { color: COLORS.textSecondary, textAlign: 'center', marginTop: 100 }
});
