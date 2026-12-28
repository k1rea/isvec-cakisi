import { Tabs } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { renkler } from '@/stiller';

// En dış katman: alt sekmeler
export default function RootLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: renkler.zeminKoyu },
        headerTintColor: renkler.altin,
        tabBarStyle: { backgroundColor: renkler.zeminKoyu, borderTopColor: renkler.cizgi },
        tabBarActiveTintColor: renkler.altin,
        tabBarInactiveTintColor: renkler.soluk,
      }}
    >
      {/* Mağaza sekmesi bir grup: içinde kendi Stack'i var, başlığı da o gösteriyor */}
      <Tabs.Screen
        name="(magaza)"
        options={{
          title: 'Mağaza',
          headerShown: false,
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
        name="cantam"
        options={{
          title: 'Çantam',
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
  );
}
