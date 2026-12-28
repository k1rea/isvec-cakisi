import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/Colors';

type StatBarProps = {
  label: string;
  value: number;
  color: string;
};

// Statlar 0-100 arası olduğu için değer doğrudan yüzde olarak kullanılıyor
export default function StatBar({ label, value, color }: StatBarProps) {
  return (
    <View>
      <View style={styles.row}>
        <Text style={styles.label}>{label}</Text>
        <Text style={[styles.value, { color }]}>{value}</Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${value}%`, backgroundColor: color }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  label: { color: Colors.white, fontSize: 15 },
  value: { fontSize: 15, fontWeight: 'bold' },
  track: { height: 10, borderRadius: 5, backgroundColor: Colors.background, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 5 },
});
