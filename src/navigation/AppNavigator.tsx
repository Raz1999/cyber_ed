import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { Colors } from '../theme';
import HomeScreen from '../screens/HomeScreen';
import PlayScreen from '../screens/PlayScreen';
import RulesScreen from '../screens/RulesScreen';
import HelpScreen from '../screens/HelpScreen';
import SettingsScreen from '../screens/SettingsScreen';
import CertificateScreen from '../screens/CertificateScreen';
import { RootStackParamList } from './types';

const Stack = createStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, cardStyle: { flex: 1, backgroundColor: Colors.page } }}>
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'מגן דיגיטלי' }} />
      <Stack.Screen name="Play" component={PlayScreen} options={{ title: 'תרגול' }} />
      <Stack.Screen name="Rules" component={RulesScreen} options={{ title: 'כללי הזהב' }} />
      <Stack.Screen name="Help" component={HelpScreen} options={{ title: 'עזרה מיידית' }} />
      <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'הגדרות' }} />
      <Stack.Screen name="Certificate" component={CertificateScreen} options={{ title: 'התעודה שלי' }} />
    </Stack.Navigator>
  );
}
