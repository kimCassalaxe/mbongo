import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';


export default function StackLayout() {
  return (
    <Stack screenOptions={{ headerShown: false ,statusBarStyle: 'dark', statusBarAnimation: 'slide'}}>
      <Stack.Screen name="oneScreen"  />
      <Stack.Screen name="explore" options={{ title: 'Explore' }} />
    </Stack>
  );
}
