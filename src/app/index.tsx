import { useEffect, useState } from 'react';
import { View, Text, Image, Pressable, ActivityIndicator, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';

const API = 'https://deckofcardsapi.com/api/deck';

type Card = {
  code: string;
  image: string;
  value: string;
  suit: string;
};

type DeckResponse = {
  success: boolean;
  deck_id: string;
  remaining: number;
};

type DrawResponse = {
  success: boolean;
  cards: Card[];
  remaining: number;
};

const suitNames: Record<string, string> = {
  HEARTS: 'Kupa',
  DIAMONDS: 'Karo',
  CLUBS: 'Sinek',
  SPADES: 'Maça',
};

const valueNames: Record<string, string> = {
  ACE: 'As',
  KING: 'Papaz',
  QUEEN: 'Kız',
  JACK: 'Vale',
};

// Harfli kartların sayı değeri; diğerleri zaten '2', '3' ... '10' olarak geliyor
const faceValues: Record<string, number> = { ACE: 1, JACK: 11, QUEEN: 12, KING: 13 };

function cardValue(card: Card) {
  return faceValues[card.value] ?? Number(card.value);
}

function cardName(card: Card) {
  return `${suitNames[card.suit]} ${valueNames[card.value] ?? card.value}`;
}

// Üç istekte de aynı olan kısım: isteği gönder, hata kodunu kontrol et, JSON'a çevir
async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Sunucu hatası: ${response.status}`);
  return response.json();
}

type Result = 'start' | 'correct' | 'equal' | 'wrong';

const resultTexts: Record<Result, string> = {
  start: 'Sıradaki kart yüksek mi, alçak mı?',
  correct: 'Doğru bildin!',
  equal: 'Kartlar eşit, seri aynen devam.',
  wrong: 'Oyun bitti',
};

export default function HighLow() {
  const [deckId, setDeckId] = useState<string | null>(null);
  const [card, setCard] = useState<Card | null>(null);
  const [previous, setPrevious] = useState<Card | null>(null);
  const [remaining, setRemaining] = useState(0);
  const [streak, setStreak] = useState(0);
  const [result, setResult] = useState<Result>('start');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [round, setRound] = useState(0);

  // Ekran açılınca ve her yeni oyunda: deste oluştur, ilk kartı çek
  useEffect(() => {
    let ignore = false;

    async function startGame() {
      try {
        const deck = await getJson<DeckResponse>(`${API}/new/shuffle/?deck_count=1`);
        const draw = await getJson<DrawResponse>(`${API}/${deck.deck_id}/draw/?count=1`);
        if (!ignore) {
          setDeckId(deck.deck_id);
          setCard(draw.cards[0]);
          setRemaining(draw.remaining);
        }
      } catch {
        if (!ignore) setError('Deste hazırlanamadı. İnternet bağlantını kontrol et.');
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    startGame();
    return () => {
      ignore = true;
    };
  }, [round]);

  const guess = async (choice: 'high' | 'low') => {
    if (!deckId || !card) return;
    setLoading(true);
    setError(null);
    try {
      const draw = await getJson<DrawResponse>(`${API}/${deckId}/draw/?count=1`);
      const next = draw.cards[0];
      const difference = cardValue(next) - cardValue(card);

      setPrevious(card);
      setCard(next);
      setRemaining(draw.remaining);

      if (difference === 0) {
        setResult('equal');
      } else if (choice === 'high' ? difference > 0 : difference < 0) {
        setResult('correct');
        setStreak((s) => s + 1);
      } else {
        setResult('wrong');
      }
    } catch {
      setError('Kart çekilemedi. Tekrar dene.');
    } finally {
      setLoading(false);
    }
  };

  const newGame = () => {
    setDeckId(null);
    setCard(null);
    setPrevious(null);
    setStreak(0);
    setResult('start');
    setError(null);
    setLoading(true);
    setRound((r) => r + 1);
  };

  // İlk kart gelene kadar: yükleniyor ya da hata ekranı
  if (!card) {
    return (
      <View style={styles.container}>
        {loading ? (
          <>
            <ActivityIndicator size="large" color={Colors.gold} />
            <Text style={styles.message}>Deste hazırlanıyor...</Text>
          </>
        ) : (
          <>
            <Text style={styles.error}>{error}</Text>
            <Pressable style={styles.button} onPress={newGame}>
              <Text style={styles.buttonText}>Tekrar Dene</Text>
            </Pressable>
          </>
        )}
      </View>
    );
  }

  const lost = result === 'wrong';
  const deckFinished = remaining === 0;

  return (
    <View style={styles.container}>
      <Text style={styles.streakLabel}>Seri</Text>
      <Text style={styles.streak}>{streak}</Text>

      <Image source={{ uri: card.image }} style={styles.cardImage} />
      <Text style={styles.cardName}>{cardName(card)}</Text>
      <Text style={styles.previous}>
        {previous ? `Önceki kart: ${cardName(previous)}` : `Destede ${remaining} kart var`}
      </Text>

      <Text style={[styles.message, lost && styles.messageLost]}>{resultTexts[result]}</Text>
      <View style={styles.status}>
        {loading && <ActivityIndicator color={Colors.gold} />}
        {error && <Text style={styles.error}>{error}</Text>}
      </View>

      {lost || deckFinished ? (
        <>
          <Text style={styles.final}>
            {lost ? `Serin: ${streak}` : `Desteyi bitirdin! Serin: ${streak}`}
          </Text>
          <Pressable style={styles.button} onPress={newGame}>
            <Text style={styles.buttonText}>Yeni Oyun</Text>
          </Pressable>
        </>
      ) : (
        <View style={styles.choices}>
          <Pressable
            style={[styles.button, styles.choice, styles.high, loading && styles.disabled]}
            onPress={() => guess('high')}
            disabled={loading}
          >
            <Text style={styles.buttonText}>Yüksek</Text>
          </Pressable>
          <Pressable
            style={[styles.button, styles.choice, styles.low, loading && styles.disabled]}
            onPress={() => guess('low')}
            disabled={loading}
          >
            <Text style={styles.buttonText}>Alçak</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.navy,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  streakLabel: { color: Colors.white, fontSize: 18 },
  streak: { color: Colors.gold, fontSize: 64, fontWeight: 'bold', marginBottom: 16 },
  cardImage: { width: 160, height: 222 },
  cardName: { color: Colors.gold, fontSize: 22, fontWeight: 'bold', marginTop: 12 },
  previous: { color: Colors.muted, fontSize: 15, marginTop: 4 },
  message: { color: Colors.white, fontSize: 18, marginTop: 20, textAlign: 'center' },
  messageLost: { color: Colors.danger, fontSize: 26, fontWeight: 'bold' },
  // Yükseklik sabit: çark görünüp kaybolurken butonlar yerinden oynamasın
  status: { height: 40, justifyContent: 'center' },
  error: { color: Colors.danger, fontSize: 16, textAlign: 'center' },
  final: { color: Colors.white, fontSize: 20 },
  choices: { flexDirection: 'row', gap: 12, alignSelf: 'stretch' },
  button: {
    backgroundColor: Colors.gold,
    padding: 16,
    borderRadius: 12,
    marginTop: 12,
    alignSelf: 'stretch',
  },
  choice: { flex: 1 },
  high: { backgroundColor: Colors.success },
  low: { backgroundColor: Colors.blue },
  disabled: { opacity: 0.4 },
  buttonText: { color: Colors.white, fontSize: 18, fontWeight: 'bold', textAlign: 'center' },
});
