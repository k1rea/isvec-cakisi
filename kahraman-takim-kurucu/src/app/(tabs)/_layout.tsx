import { Tabs } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useTeam } from '@/context/TeamContext';
import { Colors } from '@/constants/Colors';

export default function TabsLayout() {
  const { teamIds } = useTeam();

  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: Colors.navy },
        headerTintColor: Colors.gold,
        sceneStyle: { backgroundColor: Colors.background },
        tabBarStyle: { backgroundColor: Colors.navy, borderTopColor: Colors.border },
        tabBarActiveTintColor: Colors.gold,
        tabBarInactiveTintColor: Colors.muted,
        tabBarBadgeStyle: { backgroundColor: Colors.gold, color: Colors.navy },
        tabBarHideOnKeyboard: true,
      }}
    >
      <Tabs.Screen
        name="characters"
        options={{
          title: 'Karakterler',
          tabBarIcon: ({ color, size }) => (
            <SymbolView
              name={{ ios: 'person.3.fill', android: 'groups', web: 'groups' }}
              tintColor={color}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="team"
        options={{
          title: 'Takımım',
          // Takım boşken rozet görünmüyor
          tabBarBadge: teamIds.length || undefined,
          tabBarIcon: ({ color, size }) => (
            <SymbolView
              name={{ ios: 'shield.fill', android: 'shield', web: 'shield' }}
              tintColor={color}
              size={size}
            />
          ),
        }}
      />
    </Tabs>
  );
}
