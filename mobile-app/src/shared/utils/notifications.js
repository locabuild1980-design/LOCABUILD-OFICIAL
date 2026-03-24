import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';
import { userService } from './api';

// Configuração de como o app lida com notificações em primeiro plano
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function registerForPushNotificationsAsync() {
  let token;

  if (Platform.OS === 'web') {
    return null;
  }

  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== 'granted') {
      console.log('Falha ao obter permissão para notificações push!');
      return null;
    }
    
    // Obtém o token do dispositivo
    try {
        const { data: expoToken } = await Notifications.getExpoPushTokenAsync({
            projectId: 'dc2e880c-322a-4634-9403-1930424ad358'
        });
        token = expoToken;
        console.log('Expo Push Token:', token);
    } catch (e) {
        console.error('Erro ao obter token do Expo:', e);
        try {
            token = (await Notifications.getDevicePushTokenAsync()).data;
            console.log('Fallback FCM Token:', token);
        } catch (err) {
            console.error('Falha crítica ao obter qualquer token:', err);
        }
    }
  } else {
    console.log('Notificações push só funcionam em dispositivos físicos');
  }

  if (Platform.OS === 'android') {
    Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  return token;
}

export const setupNotifications = async (userId) => {
    const token = await registerForPushNotificationsAsync();
    if (token && userId) {
        try {
            // Envia o token para o backend para salvar no perfil do usuário
            await userService.updateFcmToken(userId, token);
            console.log('Token FCM sincronizado com o servidor');
        } catch (error) {
            console.error('Erro ao sincronizar token com servidor:', error);
        }
    }
};
