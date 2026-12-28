import { View, Text, StyleSheet } from 'react-native';
import { usePlayer } from '@/context/PlayerContext';
import { Colors } from '@/constants/Colors';

// Hiç props almıyor, her şeyi context'ten okuyor
export default function GoldBar() {
  const { gold, inventory } = usePlayer();

  return (
    <View style={styles.bar}>
      <Text style={styles.gold}>Altın: {gold}</Text>
      <Text style={styles.count}>Çantada {inventory.length} eşya</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: Colors.navy,
    padding: 16,
  },
  gold: { color: Colors.gold, fontSize: 18, fontWeight: 'bold' },
  count: { color: Colors.white, fontSize: 16 },
});
