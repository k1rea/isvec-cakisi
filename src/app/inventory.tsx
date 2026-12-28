import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import GoldBar from '@/components/GoldBar';
import { usePlayer } from '@/context/PlayerContext';
import { Colors } from '@/constants/Colors';

export default function Inventory() {
  const { inventory, sellItem, sellAll } = usePlayer();

  return (
    <View style={styles.container}>
      <GoldBar />
      <FlatList
        data={inventory}
        // Aynı eşyadan iki tane olabileceği için anahtar id değil, sıra
        keyExtractor={(_, index) => String(index)}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>Çantan boş. Mağazadan eşya al.</Text>}
        renderItem={({ item, index }) => (
          <View style={styles.row}>
            <Text style={styles.name}>{item.name}</Text>
            <Pressable style={styles.button} onPress={() => sellItem(index)}>
              <Text style={styles.buttonText}>Sat ({Math.floor(item.price / 2)})</Text>
            </Pressable>
          </View>
        )}
      />
      {inventory.length > 0 && (
        <Pressable style={[styles.button, styles.sellAll]} onPress={sellAll}>
          <Text style={[styles.buttonText, styles.sellAllText]}>Hepsini Sat</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  list: { padding: 12 },
  empty: { textAlign: 'center', color: Colors.muted, marginTop: 40, fontSize: 16 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
  },
  name: { fontSize: 18 },
  button: {
    backgroundColor: Colors.success,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  buttonText: { color: Colors.white, fontWeight: 'bold' },
  sellAll: { margin: 12, paddingVertical: 14 },
  sellAllText: { fontSize: 16, textAlign: 'center' },
});
