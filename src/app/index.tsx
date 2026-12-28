import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { router } from 'expo-router';
import { Colors } from '@/constants/Colors';
import type { MonsterSummary, MonsterListResponse } from '@/types/monster';

const API = 'https://www.dnd5eapi.co/api/2014/monsters';

export default function MonsterList() {
  const [monsters, setMonsters] = useState<MonsterSummary[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Liste bir kez yüklenir
  useEffect(() => {
    let ignore = false;

    async function loadMonsters() {
      try {
        const response = await fetch(API);
        if (!response.ok) throw new Error(`Sunucu hatası: ${response.status}`);
        const data: MonsterListResponse = await response.json();
        if (!ignore) setMonsters(data.results);
      } catch {
        if (!ignore) setError('Canavar listesi yüklenemedi.');
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadMonsters();
    return () => {
      ignore = true;
    };
  }, []);

  // Arama sunucuya gitmiyor, gelen listeyi telefonda süzüyor
  const filtered = monsters.filter((m) =>
    m.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={Colors.navy} />
        <Text style={styles.muted}>Canavarlar yükleniyor...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Canavar ara (ör. dragon)"
        placeholderTextColor={Colors.muted}
        value={search}
        onChangeText={setSearch}
        autoCapitalize="none"
      />
      <Text style={styles.muted}>{filtered.length} canavar</Text>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.index}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <Pressable style={styles.row} onPress={() => router.push(`/monster/${item.index}`)}>
            <Text style={styles.name}>{item.name}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: 12 },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    padding: 24,
    backgroundColor: Colors.background,
  },
  search: {
    backgroundColor: Colors.white,
    color: Colors.navy,
    padding: 12,
    borderRadius: 10,
    fontSize: 16,
    marginBottom: 8,
  },
  muted: { color: Colors.muted, marginBottom: 8 },
  error: { color: Colors.danger, textAlign: 'center' },
  row: { backgroundColor: Colors.white, padding: 16, borderRadius: 10, marginBottom: 8 },
  name: { fontSize: 17 },
});
