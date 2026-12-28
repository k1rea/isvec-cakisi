import { Stack } from 'expo-router';
import { Colors } from '@/constants/Colors';

// En dış katman: Karşılama → sekmeler
export default function RootLayout() {
  return (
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
    </Stack>
  );
}
