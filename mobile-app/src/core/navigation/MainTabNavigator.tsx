import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, Package, Truck, User } from 'lucide-react-native';
import HomeScreen from '../../modules/home/HomeScreen';
import MyEquipmentsScreen from '../../modules/equipment/MyEquipmentsScreen';
import ActivitiesScreen from '../../modules/logistics/ActivitiesScreen';
import ProfileScreen from '../../modules/auth/ProfileScreen';
import { MainTabParamList } from './types';
import { colors } from '../theme';

const Tab = createBottomTabNavigator<MainTabParamList>();

const MainTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textLight,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
          tabBarLabel: 'Início',
        }}
      />
      <Tab.Screen
        name="Equipment"
        component={MyEquipmentsScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Package color={color} size={size} />,
          tabBarLabel: 'Equipamentos',
        }}
      />
      <Tab.Screen
        name="Logistics"
        component={ActivitiesScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Truck color={color} size={size} />,
          tabBarLabel: 'Logística',
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, size }) => <User color={color} size={size} />,
          tabBarLabel: 'Perfil',
        }}
      />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;
