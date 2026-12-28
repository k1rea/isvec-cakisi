import { FlatList, Text, View } from 'react-native';
import styles from '@/stiller';
import urunler from '@/veri/urunler';

// Şimdilik sabit bir liste. Satın alınanları iki sekmenin ortak kullanması
// 10. haftada Context API ile yapılacak.
const cantadakiIdler = [2, 5, 7];
const cantadakiler = urunler.filter((u) => cantadakiIdler.includes(u.id));

export default function Cantam() {
  return (
    <FlatList
      style={styles.liste}
      contentContainerStyle={styles.listeIcerik}
      data={cantadakiler}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <View style={styles.kart}>
          <View style={styles.kartBilgi}>
            <Text style={styles.kartAd}>{item.ad}</Text>
            <Text style={styles.kartFiyat}>{item.fiyat} altın</Text>
          </View>
        </View>
      )}
    />
  );
}
