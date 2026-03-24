import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import AuthNavigator from './AuthNavigator';
import MainTabNavigator from './MainTabNavigator';
import EquipmentDetailScreen from '../../modules/equipment/EquipmentDetailScreen';
import RegisterEquipmentScreen from '../../modules/equipment/RegisterEquipmentScreen';
import CheckoutScreen from '../../modules/rental/CheckoutScreen';
import TrackingScreen from '../../modules/logistics/TrackingScreen';
import LogisticsSelectionScreen from '../../modules/rental/LogisticsSelectionScreen';
import PartnerDashboardScreen from '../../modules/logistics/PartnerDashboardScreen';
import AdminDashboardScreen from '../../modules/admin/AdminDashboardScreen';
import AdminOperationalDashboard from '../../modules/admin/AdminOperationalDashboard';
import AdminFinancialDashboard from '../../modules/admin/AdminFinancialDashboard';
import AdminIntelligenceDashboard from '../../modules/admin/AdminIntelligenceDashboard';
import AdminUserManagementScreen from '../../modules/admin/AdminUserManagementScreen';
import VehicleRegistrationScreen from '../../modules/logistics/VehicleRegistrationScreen';
import ProfileHubScreen from '../../modules/profile/ProfileHubScreen';
import SearchScreen from '../../modules/search/SearchScreen';
import InspectionFlowScreen from '../../modules/inspection/InspectionFlowScreen';
import QRAuthorizationScreen from '../../modules/security/QRAuthorizationScreen';
import AuthorizedRegistrationScreen from '../../modules/security/AuthorizedRegistrationScreen';
import ActivitiesScreen from '../../modules/activity/ActivitiesScreen';
import ChatListScreen from '../../modules/chat/ChatListScreen';
import ChatRoomScreen from '../../modules/chat/ChatRoomScreen';
import PoolOfferScreen from '../../modules/logistics/PoolOfferScreen';
import RouteExecutionScreen from '../../modules/logistics/RouteExecutionScreen';
import LessorGuideScreen from '../../modules/profile/LessorGuideScreen';
import LesseeGuideScreen from '../../modules/profile/LesseeGuideScreen';
import PartnerGuideScreen from '../../modules/profile/PartnerGuideScreen';
import PlatformRulesScreen from '../../modules/profile/PlatformRulesScreen';
import PrivacyPolicyScreen from '../../modules/profile/PrivacyPolicyScreen';
import AntiFraudTermScreen from '../../modules/profile/AntiFraudTermScreen';
import RentalAgreementScreen from '../../modules/profile/RentalAgreementScreen';
import UserRankingScreen from '../../modules/profile/UserRankingScreen';
import { AppStackParamList } from './types';
import { useAuth } from '../../modules/auth/AuthContext';
import { ActivityIndicator, View } from 'react-native';

const Stack = createStackNavigator<AppStackParamList>();

const AppNavigator = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#3B82F6" />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isAuthenticated ? (
        <>
          <Stack.Screen name="Main" component={MainTabNavigator} />
          <Stack.Screen name="EquipmentDetail" component={EquipmentDetailScreen} />
          <Stack.Screen name="RegisterEquipment" component={RegisterEquipmentScreen} />
          <Stack.Screen name="Checkout" component={CheckoutScreen as any} />
          <Stack.Screen name="Tracking" component={TrackingScreen as any} />
          <Stack.Screen name="LogisticsSelection" component={LogisticsSelectionScreen as any} />
          <Stack.Screen name="PartnerDashboard" component={PartnerDashboardScreen} />
          <Stack.Screen name="AdminDashboard" component={AdminDashboardScreen} />
          <Stack.Screen name="AdminRentals" component={AdminOperationalDashboard} />
          <Stack.Screen name="AdminFinancial" component={AdminFinancialDashboard} />
          <Stack.Screen name="AdminIntelligence" component={AdminIntelligenceDashboard} />
          <Stack.Screen name="AdminUserManagement" component={AdminUserManagementScreen} />
          <Stack.Screen name="VehicleRegistration" component={VehicleRegistrationScreen} />
          <Stack.Screen name="ProfileHub" component={ProfileHubScreen} />
          <Stack.Screen name="Search" component={SearchScreen} />
          <Stack.Screen name="Inspection" component={InspectionFlowScreen} />
          <Stack.Screen name="QRAuthorization" component={QRAuthorizationScreen} />
          <Stack.Screen name="AuthorizedRegistration" component={AuthorizedRegistrationScreen} />
          <Stack.Screen name="PoolOffer" component={PoolOfferScreen} />
          <Stack.Screen name="RouteExecution" component={RouteExecutionScreen} />
          <Stack.Screen name="ChatList" component={ChatListScreen} />
          <Stack.Screen name="ChatRoom" component={ChatRoomScreen} />
          <Stack.Screen name="Activities" component={ActivitiesScreen} />
          <Stack.Screen name="LessorGuide" component={LessorGuideScreen} />
          <Stack.Screen name="LesseeGuide" component={LesseeGuideScreen} />
          <Stack.Screen name="PartnerGuide" component={PartnerGuideScreen} />
          <Stack.Screen name="PlatformRules" component={PlatformRulesScreen} />
          <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicyScreen} />
          <Stack.Screen name="AntiFraud" component={AntiFraudTermScreen} />
          <Stack.Screen name="RentalAgreement" component={RentalAgreementScreen} />
          <Stack.Screen name="UserRanking" component={UserRankingScreen} />
        </>
      ) : (
        <Stack.Screen name="Auth" component={AuthNavigator} />
      )}
    </Stack.Navigator>
  );
};

export default AppNavigator;
