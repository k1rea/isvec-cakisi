import { Stack } from 'expo-router';
import { CharactersProvider } from '@/context/CharactersContext';
import { Colors } from '@/constants/Colors';

// Provider en dışta: bütün ekranlar aynı karakter verisini görüyor
export default function RootLayout() {
  return (
    <CharactersProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: Colors.navy },
          headerTintColor: Colors.gold,
          contentStyle: { backgroundColor: Colors.background },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        {/* Sekmeler kendi başlıklarını gösteriyor */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="character/[id]"
          options={{ title: 'Karakter Detayı', headerBackTitle: 'Geri' }}
        />
      </Stack>
    </CharactersProvider>
  );
}
