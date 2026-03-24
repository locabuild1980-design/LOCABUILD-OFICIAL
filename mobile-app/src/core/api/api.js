import apiClient from './apiClient';

export const api = apiClient;

export const authService = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (data) => api.post('/auth/register', data),
};

export const userService = {
  updateFcmToken: (userId, fcmToken) => api.patch(`/users/${userId}/fcm-token`, { fcmToken }),
  getProfile: (userId) => api.get(`/users/${userId}`),
  uploadVerificationDocs: (userId, formData) => api.post(`/users/${userId}/verification`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  registerVehicle: (userId, formData) => api.post(`/users/${userId}/vehicles`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  updateStatus: (userId, status) => api.patch(`/users/${userId}/status`, { status }),
};

export const vehicleService = {
  register: (data) => api.post('/vehicles', data),
  listByPartner: (partnerId) => api.get('/vehicles', { params: { partnerId } }),
};

export const inspectionService = {
  submit: (data) => api.post('/inspections', data), // Handles both checkin and checkout
};

export const authorizationService = {
  create: (data) => api.post('/authorizations', data),
  validate: (token) => api.post('/authorizations/validate', { token }),
  registerPerson: (data) => api.post('/authorizations/person', data),
};

export const logisticsService = {
  listPools: () => api.get('/logistics/pools'),
  acceptPool: (poolId) => api.post(`/logistics/pools/${poolId}/accept`),
  startRoute: (poolId) => api.post(`/logistics/pools/${poolId}/start`),
  updateStop: (poolId, stopId, update) => api.patch(`/logistics/pools/${poolId}/stops/${stopId}`, update),
};

export const chatService = {
  getConversations: () => api.get('/chat/conversations'),
  getMessages: (chatId) => api.get(`/chat/conversations/${chatId}/messages`),
  sendMessage: (chatId, text) => api.post(`/chat/conversations/${chatId}/messages`, { text }),
};

export const equipmentService = {
  list: (category) => api.get('/equipments', { params: { category } }),
  // GET /equipamentos?lat=&lng=&raio=&categoria=&ordenar=&precoMin=&precoMax=
  search: (params) => api.get('/equipments/search', { params }),
  get: (id) => api.get(`/equipments/${id}`),
  create: (data) => api.post('/equipments', data),
  updateStatus: (id, status) => api.patch(`/equipments/${id}/status`, { status }),
};

export const pedidoService = {
  // POST /pedidos — cria pedido com status aguardando_aprovacao
  create: (data) => api.post('/pedidos', data),
  get: (id) => api.get(`/pedidos/${id}`),
  aprovar: (id) => api.post(`/pedidos/${id}/aprovar`),
  recusar: (id) => api.post(`/pedidos/${id}/recusar`),
  prorrogar: (id, dias) => api.post(`/pedidos/${id}/prorrogacao`, { dias }),
  checkin: (id, data) => api.post(`/pedidos/${id}/checkin`, data),
  checkout: (id, data) => api.post(`/pedidos/${id}/checkout`, data),
};

export const poolService = {
  listAvailable: () => api.get('/pools', { params: { status: 'AGUARDANDO_PARCEIRO' } }),
  get: (id) => api.get(`/pools/${id}`),
  claim: (id) => api.patch(`/pools/${id}/claim`), // Assign to current user (logistics partner)
};

export const orderService = {
  create: (data) => api.post('/orders', data),
  get: (id) => api.get(`/orders/${id}`),
  getMyOrders: (userId) => api.get('/orders/my', { params: { userId } }),
  updateStatus: (id, status, userId) => api.patch(`/orders/${id}/status`, { status, userId }),
  createInspection: (id, data) => api.post(`/orders/${id}/inspections`, data),
  getEarnings: (userId) => api.get('/orders/earnings', { params: { userId } }),
  createAuthorization: (orderId, data) => api.post(`/orders/${orderId}/authorizations`, data),
  uploadInspectionPhoto: (orderId, formData) => api.post(`/orders/${orderId}/inspections/upload`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  validateQR: (token) => api.post('/qr/validate', { token }),
};

export const transportService = {
  // POST /transport-offers/:id/response { acao: "aceitar"|"recusar" }
  responderOferta: (offerId, acao) => api.post(`/transport-offers/${offerId}/response`, { acao }),
  // POST /transportes/:id/iniciar-rota
  iniciarRota: (pedidoId) => api.post(`/transportes/${pedidoId}/iniciar-rota`),
  // POST /transportes/:id/cheguei { tipo: "coleta"|"entrega" }
  marcarChegada: (pedidoId, tipo) => api.post(`/transportes/${pedidoId}/cheguei`, { tipo }),
  // GET /transportes/:id/rastreamento
  rastreamento: (pedidoId) => api.get(`/transportes/${pedidoId}/rastreamento`),
};

export const notificationService = {
  // GET /notifications?categoria=&somente_acoes=true
  listar: (params) => api.get('/notifications', { params }),
  // POST /notifications/:id/read
  marcarLida: (id) => api.post(`/notifications/${id}/read`),
  // POST /notifications/mark-all-read
  marcarTodasLidas: (userId) => api.post('/notifications/mark-all-read', { userId }),
};

export const adminService = {
  getOverview: () => api.get('/admin/overview'),
  getRentals: () => api.get('/admin/rentals'),
  getUsers: () => api.get('/admin/users'),
  getFinancial: () => api.get('/admin/financial'),
};
