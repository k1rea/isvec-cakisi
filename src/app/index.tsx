import { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Accelerometer } from 'expo-sensors';

export default function SensorReadings() {
  const [data, setData] = useState({ x: 0, y: 0, z: 0 });

  useEffect(() => {
    // Saniyede 10 ölçüm
    Accelerometer.setUpdateInterval(100);
    const subscription = Accelerometer.addListener((measurement) => {
      setData({ x: measurement.x, y: measurement.y, z: measurement.z });
    });
    // Kapatılmazsa sensör arka planda çalışıp pil tüketir
    return () => subscription.remove();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>İvmeölçer</Text>
      <Text style={styles.value}>x: {data.x.toFixed(2)}</Text>
      <Text style={styles.value}>y: {data.y.toFixed(2)}</Text>
      <Text style={styles.value}>z: {data.z.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#ffffff',
  },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  value: { fontSize: 28, fontVariant: ['tabular-nums'] },
});
