import { Pressable, Text, View } from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import styles from '@/stiller';
import urunler from '@/veri/urunler';

export default function UrunDetay() {
  const { id } = useLocalSearchParams<{ id: string }>();

  // Adresten gelen id metindir ("3"), verideki id sayıdır (3); o yüzden Number(id)
  const urun = urunler.find((u) => u.id === Number(id));

  if (!urun) {
    return (
      <View style={styles.detay}>
        <Stack.Screen options={{ title: 'Ürün yok' }} />
        <Text style={styles.detayBilgi}>Ürün bulunamadı.</Text>
      </View>
    );
  }

  return (
    <View style={styles.detay}>
      {/* Başlıkta ürünün adı görünsün */}
      <Stack.Screen options={{ title: urun.ad }} />

      <Text style={styles.detayAd}>{urun.ad}</Text>
      <Text style={styles.detayBilgi}>Bölüm: {urun.tur}</Text>
      <Text style={styles.detayFiyat}>{urun.fiyat} altın</Text>
      <Text style={styles.aciklama}>{urun.aciklama}</Text>

      <Pressable
        onPress={() => router.back()}
        style={({ pressed }) => [styles.buton, pressed && styles.basili]}
      >
        <Text style={styles.butonYazi}>Mağazaya Dön</Text>
      </Pressable>
    </View>
  );
}
