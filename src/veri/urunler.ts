// Bir ürünün hangi alanlardan oluştuğu
export type Urun = {
  id: number;
  ad: string;
  tur: string;
  fiyat: number;
  aciklama: string;
};

const urunler: Urun[] = [
  { id: 1, ad: 'Ejder Kılıcı', tur: 'Silahlar', fiyat: 220,
    aciklama: 'Ejder dişinden dövülmüş, karanlıkta hafifçe parlayan ağır bir kılıç.' },
  { id: 2, ad: 'Gölge Hançeri', tur: 'Silahlar', fiyat: 120,
    aciklama: 'Sessiz ve hızlı. Suikastçıların vazgeçilmezi.' },
  { id: 3, ad: 'Ateş Asası', tur: 'Silahlar', fiyat: 180,
    aciklama: 'Ucundaki kristal hiç sönmez, büyüleri iki kat güçlendirir.' },
  { id: 4, ad: 'Demir Zırh', tur: 'Zırhlar', fiyat: 150,
    aciklama: 'Ağır ama güvenilir. Ön safta savaşanlar için.' },
  { id: 5, ad: 'Elf Pelerini', tur: 'Zırhlar', fiyat: 90,
    aciklama: 'Ormanda giyeni neredeyse görünmez yapar.' },
  { id: 6, ad: 'Ejder Kalkanı', tur: 'Zırhlar', fiyat: 200,
    aciklama: 'Ejder pullarından yapıldı, ateşe karşı dayanıklıdır.' },
  { id: 7, ad: 'Can Şişesi', tur: 'Şişeler', fiyat: 30,
    aciklama: 'Bir yudumda 50 can yeniler.' },
  { id: 8, ad: 'Mana Şişesi', tur: 'Şişeler', fiyat: 25,
    aciklama: 'Büyücülerin yanından ayırmadığı mavi iksir.' },
  { id: 9, ad: 'Hız Şişesi', tur: 'Şişeler', fiyat: 40,
    aciklama: 'On saniye boyunca iki kat hızlı koşturur.' },
];

export default urunler;
