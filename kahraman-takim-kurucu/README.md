# Kahraman Takım Kurucu

Mobil Uygulama Geliştirme I final projesi. Karakterleri listeleyen, arayıp filtreleyen ve seçilenlerle takım kurduran bir Expo uygulaması.

- **Ad Soyad:** Oğuzhan Avşar
- **Numara:** 24100011023
- **Figma:** [Kahraman Takım Kurucu](https://www.figma.com/design/v0dBS8spjdfEUgS2ztF5xi/Kahraman-Takim-Kurucu)

![Karşılama, karakter listesi, karakter detayı ve takım ekranı](docs/ekranlar.jpg)

## Kişisel kural

Numaramın son hanesi 3, bu yüzden:

- **Kapasite:** 3 karakter
- **Ağırlıklı stat:** savunma (`defense`)

Takım Puanı = takımın dört stat toplamı + takımın savunma toplamı

Örnek: Aelthos + Lyra + Ignis → 710 + 145 = **855**

Kural [`src/constants/teamRules.ts`](src/constants/teamRules.ts) dosyasında, hesap [`src/utils/score.ts`](src/utils/score.ts) dosyasında.

## Çalıştırma

```bash
cd kahraman-takim-kurucu
npm install
npx expo start
```

Çıkan QR kodu telefondaki Expo Go uygulamasıyla okutmak yeterli.

## Klasörler

| Klasör | İçinde ne var |
| --- | --- |
| `src/app` | Ekranlar: karşılama (`index`), sekmeler (`(tabs)/characters`, `(tabs)/team`), detay (`character/[id]`) |
| `src/components` | `Button`, `CharacterCard`, `StatBar` ve diğer ortak parçalar |
| `src/context` | `CharactersContext`: veriyi bir kez çeker. `TeamContext`: takımı tutar ve AsyncStorage'a kaydeder |
| `src/constants` | Renkler, stat adları, takım kuralı |
| `src/utils` | Puan hesabı ve arama için metin sadeleştirme |

## Bilinmesi gerekenler

- Verideki üç karakterin (Aelthos, Ignis, Seraphina) görseli internetten silinmiş, adresleri 404 veriyor. Görsel yüklenemezse yerine karakterin baş harfi gösteriliyor.
- Veride Kolay, Orta ve Zor dışında bir de "Çok Zor" var, onun da ayrı bir rengi var.

## Yapay zekâ kullanımı

Bu projeyi Claude Code (Anthropic) ile hazırladım. Kodun tamamı, karşılama ekranındaki arka plan ve logo çizimleri ve bu README onunla yazıldı. Android emülatöründeki denemeleri ve Figma dosyasını da o yaptı.
