import { Stack } from 'expo-router';
import { CharactersProvider } from '@/context/CharactersContext';
import { TeamProvider } from '@/context/TeamContext';
import { Colors } from '@/constants/Colors';

// Provider'lar en dışta: bütün ekranlar aynı karakterleri ve aynı takımı görüyor
export default function RootLayout() {
  return (
    <CharactersProvider>
      <TeamProvider>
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
      </TeamProvider>
    </CharactersProvider>
  );
}
