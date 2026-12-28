import { Tabs } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { PlayerProvider } from '@/context/PlayerContext';
import { Colors } from '@/constants/Colors';

// Provider en dışta: iki sekme de aynı altını ve çantayı görüyor
export default function RootLayout() {
  return (
    <PlayerProvider>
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
            title: 'Mağaza',
            tabBarIcon: ({ color, size }) => (
              <SymbolView
                name={{ ios: 'cart.fill', android: 'shopping_cart', web: 'shopping_cart' }}
                tintColor={color}
                size={size}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="inventory"
          options={{
            title: 'Çanta',
            tabBarIcon: ({ color, size }) => (
              <SymbolView
                name={{ ios: 'bag.fill', android: 'backpack', web: 'backpack' }}
                tintColor={color}
                size={size}
              />
            ),
          }}
        />
      </Tabs>
    </PlayerProvider>
  );
}
