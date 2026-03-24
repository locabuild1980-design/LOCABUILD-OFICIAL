import { api } from './api';

export interface PixPaymentResponse {
  paymentId: string;
  qrCode: string; // Base64 do QR Code para exibir
  qrCodeLink: string; // Link "Copia e Cola"
  amount: number;
  status: 'PENDING' | 'PAID' | 'EXPIRED' | 'CANCELLED';
  expiresAt: string;
}

export interface PaymentStatusResponse {
  status: 'PENDING' | 'PAID' | 'EXPIRED' | 'CANCELLED';
  paidAt?: string;
  transactionId?: string;
}

export interface SplitRequest {
  orderId: string;
  amount: number;
  partnerId: string; // UID do parceiro logístico ou locador
  splitPercentage: number; // Porcentagem que o parceiro recebe (ex: 70)
}

export const paymentService = {
  /**
   * Gera uma cobrança via PIX
   */
  createPix: async (amount: number, orderId: string): Promise<PixPaymentResponse> => {
    const response = await api.post('/payments/pix', { amount, orderId });
    return response.data;
  },

  /**
   * Consulta o status de um pagamento específico
   */
  getStatus: async (paymentId: string): Promise<PaymentStatusResponse> => {
    const response = await api.get(`/payments/${paymentId}/status`);
    return response.data;
  },

  /**
   * Cria um pagamento com divisão de valores (Split)
   * Ideal para separar a comissão da LocaBuild do valor do locador/logística
   */
  createSplitPayment: async (data: SplitRequest) => {
    const response = await api.post('/payments/split', data);
    return response.data;
  },

  /**
   * Lista métodos de pagamento salvos do usuário (se houver integração com cartão)
   */
  listSavedMethods: async () => {
    const response = await api.get('/payments/methods');
    return response.data;
  },

  /**
   * Solicita estorno de um pagamento
   */
  refund: async (paymentId: string, amount?: number) => {
    const response = await api.post(`/payments/${paymentId}/refund`, { amount });
    return response.data;
  },

  /**
   * Bloqueia um valor de caução (Security Deposit)
   */
  holdDeposit: async (orderId: string, amount: number) => {
    const response = await api.post('/payments/deposit/hold', { orderId, amount });
    return response.data;
  },

  /**
   * Libera a caução após a devolução do equipamento sem danos
   */
  releaseDeposit: async (depositId: string) => {
    const response = await api.post(`/payments/deposit/${depositId}/release`);
    return response.data;
  }
};
