import { useEffect, useState } from 'react';
import { View, Text, Pressable, ActivityIndicator, StyleSheet } from 'react-native';
import * as Location from 'expo-location';
import { Colors } from '@/constants/Colors';

type Point = { latitude: number; longitude: number };

// Haversine formülü: iki konum arasındaki mesafe (metre)
function distanceInMeters(a: Point, b: Point) {
  const R = 6371000;
  const toRad = (degree: number) => (degree * Math.PI) / 180;
  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.latitude)) * Math.cos(toRad(b.latitude)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

// Mesafeyi oyunun diline çevirir
function hint(distance: number) {
  if (distance < 10) return { text: 'Hazineyi buldun!', color: Colors.success };
  if (distance < 30) return { text: 'Çok sıcak!', color: Colors.danger };
  if (distance < 100) return { text: 'Ilık', color: Colors.gold };
  return { text: 'Soğuk', color: Colors.blue };
}

export default function TreasureHunt() {
  const [permission, setPermission] = useState<'waiting' | 'granted' | 'denied'>('waiting');
  const [position, setPosition] = useState<Point | null>(null);
  const [treasure, setTreasure] = useState<Point | null>(null);

  useEffect(() => {
    let subscription: Location.LocationSubscription | null = null;
    let ignore = false;

    async function startWatching() {
      const result = await Location.requestForegroundPermissionsAsync();
      if (ignore) return;
      if (result.status !== 'granted') {
        setPermission('denied');
        return;
      }
      setPermission('granted');

      subscription = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.High, distanceInterval: 1 },
        (location) => {
          setPosition({
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
          });
        }
      );
      // Abonelik oluşana kadar ekrandan çıkıldıysa hemen kapat
      if (ignore) subscription.remove();
    }

    startWatching();
    return () => {
      ignore = true;
      subscription?.remove();
    };
  }, []);

  if (permission === 'denied') {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>
          Konum izni verilmedi. Telefonun ayarlarından izin verebilirsin.
        </Text>
      </View>
    );
  }

  if (!position) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={Colors.gold} />
        <Text style={styles.text}>Konum alınıyor...</Text>
      </View>
    );
  }

  const distance = treasure ? distanceInMeters(position, treasure) : null;
  const current = distance !== null ? hint(distance) : null;

  return (
    <View style={styles.container}>
      <Text style={styles.coords}>
        {position.latitude.toFixed(5)}, {position.longitude.toFixed(5)}
      </Text>

      {distance !== null && current ? (
        <>
          <Text style={[styles.hint, { color: current.color }]}>{current.text}</Text>
          <Text style={styles.distance}>{Math.round(distance)} m</Text>
        </>
      ) : (
        <Text style={styles.text}>
          Hazineyi bir yere göm, sonra uzaklaşıp geri bulmaya çalış.
        </Text>
      )}

      <Pressable style={styles.button} onPress={() => setTreasure(position)}>
        <Text style={styles.buttonText}>Hazineyi Buraya Göm</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.navy,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 12,
  },
  text: { color: Colors.white, fontSize: 18, textAlign: 'center' },
  coords: { color: Colors.muted, fontSize: 16 },
  hint: { fontSize: 36, fontWeight: 'bold' },
  distance: { color: Colors.white, fontSize: 64, fontWeight: 'bold' },
  button: {
    backgroundColor: Colors.gold,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginTop: 24,
  },
  buttonText: { color: Colors.navy, fontSize: 18, fontWeight: 'bold' },
});
