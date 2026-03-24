import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import { AuthProvider } from './src/modules/auth/AuthContext';
import AppNavigator from './src/core/navigation/AppNavigator';
import { colors } from './src/core/theme';

const App = () => {
  return (
    <NavigationContainer>
      <AuthProvider>
        <StatusBar
          barStyle="dark-content"
          backgroundColor={colors.background}
        />
        <AppNavigator />
      </AuthProvider>
    </NavigationContainer>
  );
};

export default App;
