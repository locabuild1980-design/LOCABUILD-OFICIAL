import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { auth } from './src/services/firebaseConfig';
import { onAuthStateChanged } from 'firebase/auth';
import { COLORS } from './src/constants/theme';

// Onboarding & Auth
import WelcomeScreen from './src/screens/WelcomeScreen';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import AboutCreateAccountScreen from './src/screens/AboutCreateAccountScreen';
import IntentChoiceScreen from './src/screens/IntentChoiceScreen';
import SignupStep1Screen from './src/screens/SignupStep1Screen';
import PreSignupScreen from './src/screens/PreSignupScreen';
import EmailVerificationScreen from './src/screens/EmailVerificationScreen';
import SignupStep2AddressScreen from './src/screens/SignupStep2AddressScreen';
import SignupStep3VerificationScreen from './src/screens/SignupStep3VerificationScreen';

// Activity Hub (NEW CENTRAL DASHBOARD)
import ActivityHubScreen from './src/screens/ActivityHubScreen';
import DashboardScreen from './src/screens/DashboardScreen';

// Core
import HomeScreen from './src/screens/HomeScreen';
import SearchScreen from './src/screens/SearchScreen';
import EquipmentDetailScreen from './src/screens/EquipmentDetailScreen';
import ScannerScreen from './src/screens/ScannerScreen';

const MapScreen = () => null; // Reverted due to native module error

// Profile & Account
import ProfileScreen from './src/screens/ProfileScreen';
import AccountScreen from './src/screens/AccountScreen';
import EditProfileScreen from './src/screens/EditProfileScreen';
import DocumentsScreen from './src/screens/DocumentsScreen';
import PaymentsScreen from './src/screens/PaymentsScreen';
import WalletScreen from './src/screens/WalletScreen';
import MyOrdersScreen from './src/screens/MyOrdersScreen';
import MyTripsScreen from './src/screens/MyTripsScreen';
import PrivacyTermsScreen from './src/screens/PrivacyTermsScreen';
import UserGuideScreen from './src/screens/UserGuideScreen';
import LandlordGuideScreen from './src/screens/LandlordGuideScreen';
import TenantGuideScreen from './src/screens/TenantGuideScreen';
import PartnerGuideScreen from './src/screens/PartnerGuideScreen';
import ActivitiesScreen from './src/screens/ActivitiesScreen';
import NotificationsScreen from './src/screens/NotificationsScreen';
import ReviewsScreen from './src/screens/ReviewsScreen';
import SupportScreen from './src/screens/SupportScreen';

// Equipment & Vehicles
import MyEquipmentsScreen from './src/screens/MyEquipmentsScreen';
import RegisterEquipmentScreen from './src/screens/RegisterEquipmentScreen';
import MyVehiclesScreen from './src/screens/MyVehiclesScreen';
import RegisterVehicleScreen from './src/screens/RegisterVehicleScreen';

// Logistics & Operations
import CheckInScreen from './src/screens/CheckInScreen';
import CheckOutScreen from './src/screens/CheckOutScreen';
import InspectionScreen from './src/screens/InspectionScreen';
import OrderTrackingScreen from './src/screens/OrderTrackingScreen';
import TransportOfferScreen from './src/screens/TransportOfferScreen';
import ThirdPartyAuthScreen from './src/screens/ThirdPartyAuthScreen';
import AuthorizedPersonScreen from './src/screens/AuthorizedPersonScreen';
import PoolDeliveryScreen from './src/screens/PoolDeliveryScreen';
import PoolRouteScreen from './src/screens/PoolRouteScreen';

// Legal
import { TermsScreen, PrivacyScreen, PlatformRulesScreen } from './src/screens/LegalScreens';
import ResponsibilityTermScreen from './src/screens/ResponsibilityTermScreen';

// Admin Panel (OFFICIAL ACCESS)
import AdminDashboardScreen from './src/screens/AdminDashboard';
import UserDetailAdminScreen from './src/screens/UserDetailAdmin';

const Stack = createStackNavigator();

export default function App() {
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState(null);

  // Handle user state changes
  function onAuthStateChangedHandler(user) {
    setUser(user);
    if (initializing) setInitializing(false);
  }

  useEffect(() => {
    const subscriber = onAuthStateChanged(auth, onAuthStateChangedHandler);
    return subscriber; // unsubscribe on unmount
  }, []);

  if (initializing) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background }}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer 
        onReady={() => console.log('Navigation Ready!')}
      >
        <Stack.Navigator 
           initialRouteName={user ? "ActivityHub" : "Welcome"} 
           screenOptions={{ headerShown: false }}
        >
          {/* Auth Flow */}
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
          <Stack.Screen name="AboutCreateAccount" component={AboutCreateAccountScreen} />
          <Stack.Screen name="IntentChoice" component={IntentChoiceScreen} />
          <Stack.Screen name="PreSignup" component={PreSignupScreen} />
          <Stack.Screen name="SignupStep1" component={SignupStep1Screen} />
          <Stack.Screen name="EmailVerification" component={EmailVerificationScreen} />
          <Stack.Screen name="SignupStep2Address" component={SignupStep2AddressScreen} />
          <Stack.Screen name="SignupStep3Verification" component={SignupStep3VerificationScreen} />
          
          {/* Main App (POST-AUTH HUB) */}
          <Stack.Screen name="ActivityHub" component={ActivityHubScreen} />
          <Stack.Screen name="Dashboard" component={DashboardScreen} />
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Search" component={SearchScreen} />
          <Stack.Screen name="EquipmentDetail" component={EquipmentDetailScreen} />
          <Stack.Screen name="Map" component={MapScreen} />
          <Stack.Screen name="Scanner" component={ScannerScreen} />
          
          <Stack.Screen name="Profile" component={ProfileScreen} />
          <Stack.Screen name="Account" component={AccountScreen} />
          <Stack.Screen name="EditProfile" component={EditProfileScreen} />
          <Stack.Screen name="Documents" component={DocumentsScreen} />
          <Stack.Screen name="Payments" component={PaymentsScreen} />
          <Stack.Screen name="Wallet" component={WalletScreen} />
          <Stack.Screen name="MyOrders" component={MyOrdersScreen} />
          <Stack.Screen name="MyTrips" component={MyTripsScreen} />
          <Stack.Screen name="PrivacyTerms" component={PrivacyTermsScreen} />
          <Stack.Screen name="UserGuide" component={UserGuideScreen} />
          <Stack.Screen name="LandlordGuide" component={LandlordGuideScreen} />
          <Stack.Screen name="TenantGuide" component={TenantGuideScreen} />
          <Stack.Screen name="PartnerGuide" component={PartnerGuideScreen} />
          <Stack.Screen name="Activities" component={ActivitiesScreen} />
          <Stack.Screen name="Notifications" component={NotificationsScreen} />
          <Stack.Screen name="Reviews" component={ReviewsScreen} />
          <Stack.Screen name="Support" component={SupportScreen} />
          
          <Stack.Screen name="MyEquipments" component={MyEquipmentsScreen} />
          <Stack.Screen name="RegisterEquipment" component={RegisterEquipmentScreen} />
          <Stack.Screen name="MyVehicles" component={MyVehiclesScreen} />
          <Stack.Screen name="VehicleRegistration" component={RegisterVehicleScreen} />
          
          <Stack.Screen name="CheckIn" component={CheckInScreen} />
          <Stack.Screen name="CheckOut" component={CheckOutScreen} />
          <Stack.Screen name="Inspection" component={InspectionScreen} />
          <Stack.Screen name="OrderTracking" component={OrderTrackingScreen} />
          <Stack.Screen name="TransportOffer" component={TransportOfferScreen} />
          <Stack.Screen name="ThirdPartyAuth" component={ThirdPartyAuthScreen} />
          <Stack.Screen name="AuthorizedPerson" component={AuthorizedPersonScreen} />
          <Stack.Screen name="PoolDelivery" component={PoolDeliveryScreen} />
          <Stack.Screen name="PoolRoute" component={PoolRouteScreen} />
          
          <Stack.Screen name="Terms" component={TermsScreen} />
          <Stack.Screen name="Privacy" component={PrivacyScreen} />
          <Stack.Screen name="PlatformRules" component={PlatformRulesScreen} />
          <Stack.Screen name="ResponsibilityTerm" component={ResponsibilityTermScreen} />
          
          {/* Admin Routes */}
          <Stack.Screen name="AdminDashboard" component={AdminDashboardScreen} />
          <Stack.Screen name="UserDetailAdmin" component={UserDetailAdminScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}
