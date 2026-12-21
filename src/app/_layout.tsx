import { Slot, Stack, Tabs, useRouter, useSegments} from 'expo-router';
import { useEffect, useState } from 'react';
import StackLayout from './(stackInstructions)/_layout';

 


function RootNavigation() {
  //const { user, isLoading } = useAuth(); // Sua condição aqui
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(10);

  // 1. Enquanto verifica se há sessão guardada (ex: AsyncStorage), mostra um loading
  if (isLoading) {
    console.log(isLoading);
    console.log(`${isLoading} Loading...`);
    return (
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
      </Stack>
    );
  }
  // 1. Enquanto verifica se há sessão guardada (ex: AsyncStorage), mostra um loading
  if (!isLoading) {
  console.log('Loading.0..');
    return (
      <Slot router={<StackLayout />}/>
    );
  }

}

// Layout Principal que envolve a app com o Provider
export default function RootLayout() {
  return (
    // <AuthProvider>
      <RootNavigation />
    // </AuthProvider>
  );
}