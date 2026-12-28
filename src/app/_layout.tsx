import { Tabs } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { SettingsProvider } from '@/context/SettingsContext';
import { Colors } from '@/constants/Colors';

export default function RootLayout() {
  return (
    <SettingsProvider>
      <Tabs
        screenOptions={{
          headerStyle: { backgroundColor: Colors.navy },
          headerTintColor: Colors.gold,
          tabBarStyle: { backgroundColor: Colors.navy },
          tabBarActiveTintColor: Colors.gold,
          tabBarInactiveTintColor: Colors.muted,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Oyun',
            tabBarIcon: ({ color, size }) => (
              <SymbolView
                name={{ ios: 'gamecontroller.fill', android: 'sports_esports', web: 'sports_esports' }}
                tintColor={color}
                size={size}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            title: 'Ayarlar',
            tabBarIcon: ({ color, size }) => (
              <SymbolView
                name={{ ios: 'gearshape.fill', android: 'settings', web: 'settings' }}
                tintColor={color}
                size={size}
              />
            ),
          }}
        />
      </Tabs>
    </SettingsProvider>
  );
}
