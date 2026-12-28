import { Stack } from 'expo-router';
import { renkler } from '@/stiller';

// Mağaza sekmesinin Stack'i: Ürün Listesi → Ürün Detay
export default function MagazaLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: renkler.zeminKoyu },
        headerTintColor: renkler.altin,
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Mağaza' }} />
    </Stack>
  );
}
