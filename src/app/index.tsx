import { useEffect, useState } from 'react';
import { View, Text, Pressable, ActivityIndicator, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';
import { regions, type Region } from '@/data/regions';

const DANGER_LIMIT = 10;

export default function RegionSelect() {
  const [selectedId, setSelectedId] = useState(1);
  const [region, setRegion] = useState<Region | null>(null);
  const [loading, setLoading] = useState(true);

  const selectRegion = (id: number) => {
    if (id === selectedId) return;
    setSelectedId(id);
    setRegion(null);
    setLoading(true);
  };

  useEffect(() => {
    console.log('Yükleme başladı:', selectedId);

    // Sunucudan veri gelmesini 1,5 saniyelik gecikmeyle taklit ediyoruz
    const timer = setTimeout(() => {
      const found = regions.find((r) => r.id === selectedId) ?? null;
      setRegion(found);
      setLoading(false);
      console.log('Yükleme bitti:', selectedId);
    }, 1500);

    // Yeni bölge seçilirse eski yükleme iptal edilir
    return () => {
      clearTimeout(timer);
      console.log('Yükleme iptal edildi:', selectedId);
    };
  }, [selectedId]);

  return (
    <View style={styles.container}>
      <View style={styles.tabs}>
        {regions.map((r) => {
          const active = r.id === selectedId;
          return (
            <Pressable
              key={r.id}
              style={[styles.tab, active && styles.tabActive]}
              onPress={() => selectRegion(r.id)}
            >
              <Text style={[styles.tabText, active && styles.tabTextActive]}>{r.name}</Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.card}>
        {loading && (
          <View style={styles.center}>
            <ActivityIndicator size="large" color={Colors.gold} />
            <Text style={styles.loadingText}>Bölge yükleniyor...</Text>
          </View>
        )}
        {region && (
          <View>
            <Text style={styles.name}>
              {region.name}
              {/* Kendin dene: düşmanı 10'dan fazla olan bölgeler tehlikeli */}
              {region.enemies > DANGER_LIMIT && <Text style={styles.danger}> Tehlikeli</Text>}
            </Text>
            <Text style={styles.info}>Hava: {region.weather}</Text>
            <Text style={styles.info}>Düşman sayısı: {region.enemies}</Text>
            <Text style={styles.description}>{region.description}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: 16, paddingTop: 64 },
  tabs: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  tab: { flex: 1, padding: 10, borderRadius: 10, backgroundColor: Colors.white },
  tabActive: { backgroundColor: Colors.navy },
  tabText: { textAlign: 'center', color: Colors.navy, fontWeight: 'bold' },
  tabTextActive: { color: Colors.gold },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 24,
    minHeight: 200,
    justifyContent: 'center',
  },
  center: { alignItems: 'center' },
  loadingText: { marginTop: 12, color: Colors.muted },
  name: { fontSize: 26, fontWeight: 'bold', marginBottom: 12 },
  danger: { fontSize: 16, color: Colors.danger },
  info: { fontSize: 17, marginBottom: 6 },
  description: { fontSize: 16, fontStyle: 'italic', color: Colors.mutedDark, marginTop: 12 },
});
