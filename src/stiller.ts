import { StyleSheet } from 'react-native';

// Uygulamadaki tüm renkler tek yerde
export const renkler = {
  zemin: '#1e1e2e',
  zeminKoyu: '#181825',
  kart: '#313244',
  cizgi: '#45475a',
  yazi: '#cdd6f4',
  soluk: '#a6adc8',
  altin: '#f9e2af',
  mavi: '#89b4fa',
};

const styles = StyleSheet.create({
  // Liste ekranları
  liste: { backgroundColor: renkler.zemin },
  listeIcerik: { padding: 16 },
  bolumBaslik: {
    fontSize: 18,
    fontWeight: 'bold',
    color: renkler.mavi,
    backgroundColor: renkler.zemin,
    paddingVertical: 10,
  },
  kart: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: renkler.kart,
    padding: 14,
    borderRadius: 10,
    marginBottom: 8,
  },
  basili: { opacity: 0.7 },
  kartBilgi: { flex: 1 },
  kartAd: { fontSize: 17, fontWeight: 'bold', color: renkler.yazi },
  kartFiyat: { fontSize: 14, color: renkler.altin, marginTop: 2 },
  ok: { fontSize: 24, color: renkler.soluk },

  // Detay ekranı
  detay: { flex: 1, backgroundColor: renkler.zemin, padding: 24 },
  detayAd: { fontSize: 28, fontWeight: 'bold', color: renkler.yazi, marginBottom: 12 },
  detayBilgi: { fontSize: 17, color: renkler.soluk, marginBottom: 6 },
  detayFiyat: { fontSize: 20, fontWeight: 'bold', color: renkler.altin, marginTop: 6 },
  aciklama: {
    fontSize: 16,
    fontStyle: 'italic',
    color: renkler.yazi,
    lineHeight: 24,
    marginVertical: 20,
  },
  buton: { backgroundColor: renkler.mavi, padding: 14, borderRadius: 10 },
  butonYazi: { color: renkler.zemin, fontSize: 16, fontWeight: 'bold', textAlign: 'center' },
});

export default styles;
