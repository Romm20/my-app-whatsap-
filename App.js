import { View, Text } from 'react-native'
import React from 'react'
import Auth from './Screens/Auth'
import Register from './Screens/Register';
import Main from './Screens/Main';
import Chat from './Screens/Chat';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ParametreCompte from './Screens/Main/ParametreCompte';

const Stack = createNativeStackNavigator(); 



export default function App() {
  return <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Auth" component={Auth} />
      <Stack.Screen name="Register" component={Register} />
      <Stack.Screen name="Main" component={Main} />
      <Stack.Screen name="Chat" component={Chat} />
      <Stack.Screen name="ParametreCompte" component={ParametreCompte} />

    </Stack.Navigator>

    </NavigationContainer>

} 
