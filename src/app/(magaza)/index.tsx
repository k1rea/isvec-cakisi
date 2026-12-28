import { Pressable, SectionList, Text, View } from 'react-native';
import { router } from 'expo-router';
import styles from '@/stiller';
import urunler from '@/veri/urunler';

// 7. haftadaki SectionList için ürünleri türlerine göre bölümlere ayırıyoruz
const turler = ['Silahlar', 'Zırhlar', 'Şişeler'];
const bolumler = turler.map((tur) => ({
  title: tur,
  data: urunler.filter((u) => u.tur === tur),
}));

export default function UrunListesi() {
  return (
    <SectionList
      style={styles.liste}
      contentContainerStyle={styles.listeIcerik}
      sections={bolumler}
      keyExtractor={(item) => String(item.id)}
      renderSectionHeader={({ section }) => (
        <Text style={styles.bolumBaslik}>{section.title}</Text>
      )}
      renderItem={({ item }) => (
        // Detay ekranına yalnızca id gidiyor
        <Pressable
          onPress={() => router.push(`/urun/${item.id}`)}
          style={({ pressed }) => [styles.kart, pressed && styles.basili]}
        >
          <View style={styles.kartBilgi}>
            <Text style={styles.kartAd}>{item.ad}</Text>
            <Text style={styles.kartFiyat}>{item.fiyat} altın</Text>
          </View>
          <Text style={styles.ok}>›</Text>
        </Pressable>
      )}
    />
  );
}
