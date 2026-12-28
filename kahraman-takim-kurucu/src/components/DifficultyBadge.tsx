import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/Colors';

// Verideki zorluklar ve renkleri
const difficultyColors: Record<string, string> = {
  Kolay: Colors.easy,
  Orta: Colors.medium,
  Zor: Colors.hard,
  'Çok Zor': Colors.veryHard,
};

export default function DifficultyBadge({ difficulty }: { difficulty: string }) {
  // Listede olmayan bir zorluk gelirse etiket gri kalır
  const color = difficultyColors[difficulty] ?? Colors.muted;

  return (
    <View style={[styles.badge, { borderColor: color }]}>
      <Text style={[styles.text, { color }]}>{difficulty}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: 999,
    paddingVertical: 3,
    paddingHorizontal: 10,
  },
  text: { fontSize: 12, fontWeight: 'bold' },
});
