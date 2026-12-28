import { Stack } from 'expo-router';
import { Colors } from '@/constants/Colors';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: Colors.navy },
        headerTintColor: Colors.gold,
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Canavar Ansiklopedisi' }} />
    </Stack>
  );
}
