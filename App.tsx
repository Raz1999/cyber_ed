import 'react-native-gesture-handler';
import React from 'react';
import { I18nManager, StyleSheet, Text, View } from 'react-native';
import { LinkingOptions, NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts, Heebo_400Regular, Heebo_700Bold } from '@expo-google-fonts/heebo';
import Feather from '@expo/vector-icons/Feather';
import AppNavigator from './src/navigation/AppNavigator';
import { RootStackParamList } from './src/navigation/types';

I18nManager.allowRTL(true);
I18nManager.forceRTL(true);

// Real addresses on the web, so the browser's Back button moves inside the app
// instead of leaving it. "cyber_ed" is the GitHub Pages sub-path (see app.json).
const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [],
  config: {
    path: 'cyber_ed',
    initialRouteName: 'Home',
    screens: {
      Home: '',
      Play: 'play/:round',
      Rules: 'rules',
      Help: 'help',
      Settings: 'settings',
      Certificate: 'certificate',
    },
  },
};

// Elsewhere (a local file, for example) the address belongs to someone else, so leave it alone.
const ownsAddress = typeof window !== 'undefined' && !!window.location?.pathname?.startsWith('/cyber_ed');

export default function App() {
  const [fontsLoaded, fontError] = useFonts({ Heebo_400Regular, Heebo_700Bold, ...Feather.font });

  if (!fontsLoaded && !fontError) {
    return (
      <View style={styles.loading}>
        <Text style={styles.loadingText}>טוען...</Text>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer
        linking={ownsAddress ? linking : undefined}
        documentTitle={{ formatter: options => (options?.title && options.title !== 'מגן דיגיטלי' ? `${options.title} | מגן דיגיטלי` : 'מגן דיגיטלי: תרגול זיהוי הונאות ברשת') }}
      >
        <AppNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F1F6FB' },
  loadingText: { fontSize: 20, color: '#14263D' },
});
