export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Equipment: undefined;
  Logistics: undefined;
  Profile: undefined;
};

export type AppStackParamList = {
  Auth: undefined;
  Main: undefined;
  EquipmentDetail: { id: string };
  RegisterEquipment: undefined;
  Checkout: { equipmentId: string, amount: number, name: string, logisticsType: string, logisticsPrice: number };
  Tracking: { orderId: string };
  LogisticsSelection: { equipmentId: string, basePrice: number, name: string };
  PartnerDashboard: undefined;
  AdminDashboard: undefined;
  AdminRentals: undefined;
  AdminFinancial: undefined;
  AdminIntelligence: undefined;
  AdminUserManagement: undefined;
  VehicleRegistration: undefined;
  ProfileHub: undefined;
  EditProfile: undefined;
  Documents: undefined;
  Payments: undefined;
  Activities: undefined;
  Reviews: undefined;
  TermsOfUse: undefined;
  PrivacyPolicy: undefined;
  PlatformRules: undefined;
  Support: undefined;
  Inspection: { type: 'checkin' | 'checkout', orderId: string };
  QRAuthorization: { pedidoId: string };
  QRScanner: undefined;
  AuthorizedRegistration: { token: string, pedidoId: string };
  PoolOffer: { poolData?: any };
  RouteExecution: { poolId: string };
  Search: undefined;
  LessorGuide: undefined;
  LesseeGuide: undefined;
  PartnerGuide: undefined;
  AntiFraud: undefined;
  RentalAgreement: undefined;
  ChatList: undefined;
  ChatRoom: { chatId: string, title: string };
  UserRanking: { userId: string };
};
