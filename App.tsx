import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import PhoneNumbersScreen from './src/screens/PhoneNumbersScreen';
import GuidelinesScreen from './src/screens/GuidelinesScreen';
import FormularyScreen from './src/screens/FormularyScreen';
import BNFScreen from './src/screens/BNFScreen';

const Tab = createBottomTabNavigator();

const ACTIVE_COLOUR = '#1a5276';
const INACTIVE_COLOUR = '#999';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarActiveTintColor: ACTIVE_COLOUR,
            tabBarInactiveTintColor: INACTIVE_COLOUR,
            tabBarStyle: {
              borderTopColor: '#eee',
              backgroundColor: '#fff',
            },
            tabBarIcon: ({ focused, color, size }) => {
              const icons: Record<string, string> = {
                Phones: focused ? 'call' : 'call-outline',
                Guidelines: focused ? 'document-text' : 'document-text-outline',
                Formulary: focused ? 'flask' : 'flask-outline',
                BNF: focused ? 'book' : 'book-outline',
              };
              return <Ionicons name={icons[route.name] as any} size={size} color={color} />;
            },
          })}
        >
          <Tab.Screen name="Phones" component={PhoneNumbersScreen} />
          <Tab.Screen name="Guidelines" component={GuidelinesScreen} />
          <Tab.Screen name="Formulary" component={FormularyScreen} />
          <Tab.Screen name="BNF" component={BNFScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
