import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

const IS_PRODUCTION = false;
const API_URL = IS_PRODUCTION ? 'https://api.locabuild.com.br' : 'http://192.168.1.15:3000';

const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor
apiClient.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor for Global Error Handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const { response } = error;

    if (response) {
      // Server responded with a status code outside of 2xx
      switch (response.status) {
        case 401:
          // Unauthorized - could trigger a logout or refresh token logic
          console.warn('Sessão expirada. Por favor, faça login novamente.');
          // Alert.alert('Sessão Expirada', 'Por favor, faça login novamente.');
          break;
        case 403:
          Alert.alert('Acesso Negado', 'Você não tem permissão para realizar esta ação.');
          break;
        case 404:
          console.error('Recurso não encontrado:', response.config.url);
          break;
        case 500:
          Alert.alert('Erro no Servidor', 'Ocorreu um erro interno. Tente novamente mais tarde.');
          break;
        default:
          console.error(`Status de erro ${response.status}:`, response.data?.message || error.message);
      }
    } else if (error.request) {
      // Request was made but no response was received
      console.error('Erro de conexão:', error.message);
      Alert.alert('Erro de Conexão', 'Não foi possível conectar ao servidor. Verifique sua internet.');
    } else {
      // Something else happened
      console.error('Erro:', error.message);
    }

    return Promise.reject(error);
  }
);

export default apiClient;
