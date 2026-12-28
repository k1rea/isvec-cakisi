import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Text, Pressable, SectionList, FlatList } from 'react-native';

// Mağaza verisi: SectionList bölümlerden oluşan bir dizi ister (title + data)
const magaza = [
  {
    title: 'Silahlar',
    data: [
      { id: 1, ad: 'Ejder Kılıcı', fiyat: 220 },
      { id: 2, ad: 'Gölge Hançeri', fiyat: 120 },
      { id: 3, ad: 'Ateş Asası', fiyat: 180 },
    ],
  },
  {
    title: 'Zırhlar',
    data: [
      { id: 4, ad: 'Demir Zırh', fiyat: 150 },
      { id: 5, ad: 'Elf Pelerini', fiyat: 90 },
      { id: 6, ad: 'Ejder Kalkanı', fiyat: 200 },
    ],
  },
  {
    title: 'Şişeler',
    data: [
      { id: 7, ad: 'Can Şişesi', fiyat: 30 },
      { id: 8, ad: 'Mana Şişesi', fiyat: 25 },
      { id: 9, ad: 'Hız Şişesi', fiyat: 40 },
    ],
  },
];

// Mağazadaki bir satır: ad, fiyat ve "Satın Al" butonu
function UrunSatiri({ ad, fiyat, pasif, onSatinAl }) {
  return (
    <View style={styles.satir}>
      <View style={styles.satirBilgi}>
        <Text style={styles.urunAd}>{ad}</Text>
        <Text style={[styles.urunFiyat, pasif && styles.fiyatYetmiyor]}>{fiyat} altın</Text>
      </View>
      <Pressable
        onPress={onSatinAl}
        disabled={pasif}
        style={({ pressed }) => [
          styles.buton,
          pressed && styles.butonBasili,
          pasif && styles.butonPasif,
        ]}
      >
        <Text style={[styles.butonYazi, pasif && styles.butonYaziPasif]}>Satın Al</Text>
      </Pressable>
    </View>
  );
}

export default function App() {
  const [altin, setAltin] = useState(500);
  const [canta, setCanta] = useState([]);

  const satinAl = (urun) => {
    if (altin < urun.fiyat) {
      return;
    }

    setAltin(altin - urun.fiyat);
    // Aynı ürün birden fazla alınabilir; her satırın anahtarı farklı olsun diye sıra numarası veriyoruz
    setCanta([...canta, { ...urun, sira: canta.length + 1 }]);
  };

  return (
    <View style={styles.ekran}>
      <View style={styles.ustBar}>
        <Text style={styles.baslik}>Oyun Mağazası</Text>
        <Text style={styles.altin}>💰 {altin}</Text>
      </View>

      <View style={styles.magaza}>
        <SectionList
          sections={magaza}
          keyExtractor={(item) => String(item.id)}
          renderSectionHeader={({ section }) => (
            <Text style={styles.bolumBaslik}>{section.title}</Text>
          )}
          renderItem={({ item }) => (
            <UrunSatiri
              ad={item.ad}
              fiyat={item.fiyat}
              pasif={altin < item.fiyat}
              onSatinAl={() => satinAl(item)}
            />
          )}
        />
      </View>

      <View style={styles.canta}>
        <Text style={styles.cantaBaslik}>Çantam ({canta.length})</Text>
        <FlatList
          data={canta}
          keyExtractor={(item) => String(item.sira)}
          renderItem={({ item }) => (
            <View style={styles.cantaSatir}>
              <Text style={styles.cantaAd}>
                {item.sira}. {item.ad}
              </Text>
              <Text style={styles.cantaFiyat}>{item.fiyat} altın</Text>
            </View>
          )}
          ListEmptyComponent={<Text style={styles.bos}>Çantan boş. Mağazadan bir şeyler al!</Text>}
        />
      </View>

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: {
    flex: 1,
    backgroundColor: '#1e1e2e',
    paddingTop: 60,
    paddingBottom: 32,
    paddingHorizontal: 16,
  },
  ustBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  baslik: { fontSize: 26, fontWeight: 'bold', color: '#cdd6f4' },
  altin: { fontSize: 22, fontWeight: 'bold', color: '#f9e2af' },

  magaza: { flex: 3 },
  bolumBaslik: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#89b4fa',
    backgroundColor: '#1e1e2e',
    paddingVertical: 10,
  },
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#313244',
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
  },
  satirBilgi: { flex: 1 },
  urunAd: { fontSize: 17, fontWeight: 'bold', color: '#cdd6f4' },
  urunFiyat: { fontSize: 14, color: '#f9e2af', marginTop: 2 },
  fiyatYetmiyor: { color: '#f38ba8' },

  buton: {
    backgroundColor: '#a6e3a1',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  butonBasili: { opacity: 0.7 },
  butonPasif: { backgroundColor: '#45475a' },
  butonYazi: { fontSize: 15, fontWeight: 'bold', color: '#1e1e2e' },
  butonYaziPasif: { color: '#7f849c' },

  canta: {
    flex: 2,
    borderTopWidth: 1,
    borderTopColor: '#45475a',
    marginTop: 8,
    paddingTop: 12,
  },
  cantaBaslik: { fontSize: 20, fontWeight: 'bold', color: '#cdd6f4', marginBottom: 8 },
  cantaSatir: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#313244',
  },
  cantaAd: { fontSize: 16, color: '#cdd6f4' },
  cantaFiyat: { fontSize: 14, color: '#a6adc8' },
  bos: { fontSize: 16, color: '#7f849c', textAlign: 'center', marginTop: 24 },
});
