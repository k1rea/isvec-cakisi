import { useEffect, useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import GoldBar from '@/components/GoldBar';
import { usePlayer } from '@/context/PlayerContext';
import { shopItems, type ShopItem } from '@/data/shopItems';
import { Colors } from '@/constants/Colors';

export default function Shop() {
  const { gold, buyItem } = usePlayer();
  const [message, setMessage] = useState('');

  // Mesaj 2 saniye sonra kaybolur; bu sürede yeni mesaj gelirse eski zamanlayıcı temizlenir
  useEffect(() => {
    if (message === '') return;
    const timer = setTimeout(() => setMessage(''), 2000);
    return () => clearTimeout(timer);
  }, [message]);

  const handleBuy = (item: ShopItem) => {
    const ok = buyItem(item);
    setMessage(ok ? `${item.name} satın alındı!` : 'Yeterli altının yok!');
  };

  return (
    <View style={styles.container}>
      <GoldBar />
      {message !== '' && <Text style={styles.message}>{message}</Text>}
      <FlatList
        data={shopItems}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={[styles.price, gold < item.price && styles.priceTooHigh]}>
                {item.price} altın
              </Text>
            </View>
            <Pressable style={styles.button} onPress={() => handleBuy(item)}>
              <Text style={styles.buttonText}>Satın Al</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  message: {
    backgroundColor: Colors.navyLight,
    color: Colors.white,
    padding: 12,
    textAlign: 'center',
  },
  list: { padding: 12 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
  },
  name: { fontSize: 18, fontWeight: 'bold' },
  price: { color: Colors.mutedDark, marginTop: 4 },
  priceTooHigh: { color: Colors.danger },
  button: {
    backgroundColor: Colors.gold,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  buttonText: { color: Colors.navy, fontWeight: 'bold' },
});
