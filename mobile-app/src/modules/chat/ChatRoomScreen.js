import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, FlatList, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import { ArrowLeft, Send, Image, Info } from 'lucide-react-native';

const MessageBubble = ({ text, time, isMe }) => (
  <View style={[styles.bubbleContainer, isMe ? styles.myBubbleContainer : styles.otherBubbleContainer]}>
    <View style={[styles.bubble, isMe ? styles.myBubble : styles.otherBubble]}>
      <Text style={styles.messageText}>{text}</Text>
      <Text style={[styles.messageTime, isMe ? styles.myTime : styles.otherTime]}>{time}</Text>
    </View>
  </View>
);

export default function ChatRoomScreen({ route, navigation }) {
  const { title } = route.params;
  const [message, setMessage] = useState('');
  
  const [messages, setMessages] = useState([
    { id: '1', text: 'Bom dia! Tudo certo para a entrega hoje?', time: '09:00', isMe: false },
    { id: '2', text: 'Bom dia. Sim, estamos finalizando a limpeza da betoneira.', time: '09:05', isMe: true },
    { id: '3', text: 'Obrigado. Me mande uma foto quando o transportador chegar.', time: '09:10', isMe: false },
  ]);

  const handleSend = () => {
    if (!message.trim()) return;
    setMessages([...messages, { id: Date.now().toString(), text: message, time: '14:32', isMe: true }]);
    setMessage('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle} numberOfLines={1}>{title}</Text>
          <Text style={styles.headerStatus}>Online</Text>
        </View>
        <TouchableOpacity>
           <Info color="#FFF" size={20} />
        </TouchableOpacity>
      </View>

      <FlatList 
        data={messages}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.messageList}
        renderItem={({ item }) => <MessageBubble {...item} />}
      />

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={90}
      >
        <View style={styles.inputArea}>
           <TouchableOpacity style={styles.attachBtn}>
              <Image color={COLORS.textSecondary} size={22} />
           </TouchableOpacity>
           <TextInput 
             style={styles.input}
             placeholder="Digite sua mensagem..."
             placeholderTextColor={COLORS.textSecondary}
             value={message}
             onChangeText={setMessage}
             multiline
           />
           <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
              <Send color="#FFF" size={20} />
           </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', 
    paddingHorizontal: 20, paddingVertical: 15, backgroundColor: COLORS.card, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)'
  },
  headerInfo: { flex: 1, marginLeft: 15 },
  headerTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  headerStatus: { color: '#00C853', fontSize: 10, fontWeight: 'bold' },
  messageList: { padding: 20 },
  bubbleContainer: { marginBottom: 15, maxWidth: '80%' },
  myBubbleContainer: { alignSelf: 'flex-end' },
  otherBubbleContainer: { alignSelf: 'flex-start' },
  bubble: { padding: 12, borderRadius: 15 },
  myBubble: { backgroundColor: COLORS.primary, borderBottomRightRadius: 2 },
  otherBubble: { backgroundColor: COLORS.card, borderBottomLeftRadius: 2 },
  messageText: { color: '#FFF', fontSize: 14, lineHeight: 20 },
  messageTime: { fontSize: 9, marginTop: 4, alignSelf: 'flex-end' },
  myTime: { color: 'rgba(255,255,255,0.7)' },
  otherTime: { color: COLORS.textSecondary },
  inputArea: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, 
    padding: 10, paddingHorizontal: 20, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)' 
  },
  input: { flex: 1, color: '#FFF', fontSize: 14, minHeight: 40, maxHeight: 100, paddingHorizontal: 15 },
  attachBtn: { padding: 5 },
  sendBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', marginLeft: 10 }
});
