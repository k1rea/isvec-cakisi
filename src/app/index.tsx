import { useEffect, useRef, useState } from 'react';
import { View, Text, Vibration, StyleSheet } from 'react-native';
import { Accelerometer } from 'expo-sensors';
import { Colors } from '@/constants/Colors';

const SHAKE_LIMIT = 1.8;
const WAIT_MS = 1000;
const FACES = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];

function rollDie() {
  return Math.floor(Math.random() * 6) + 1;
}

export default function ShakeDice() {
  // Kendin dene: iki zar birlikte atılıyor
  const [dice, setDice] = useState<[number, number]>([1, 1]);
  const [history, setHistory] = useState<number[]>([]);
  // Ekranda görünmediği için state değil ref: değişince ekran yeniden çizilmiyor
  const lastShake = useRef(0);

  useEffect(() => {
    Accelerometer.setUpdateInterval(100);
    const subscription = Accelerometer.addListener(({ x, y, z }) => {
      // Telefon dururken yaklaşık 1 g, sallanınca 2-3 g'ye çıkar
      const force = Math.sqrt(x * x + y * y + z * z);
      const now = Date.now();
      // Bir sallama birkaç ölçüm sürer; 1 saniye bekleyerek tek atış sayıyoruz
      if (force > SHAKE_LIMIT && now - lastShake.current > WAIT_MS) {
        lastShake.current = now;
        const first = rollDie();
        const second = rollDie();
        setDice([first, second]);
        setHistory((h) => [first + second, ...h].slice(0, 5));
        Vibration.vibrate(100);
      }
    });
    return () => subscription.remove();
  }, []);

  const [first, second] = dice;
  // İlk açılışta da 1-1 görünüyor ama henüz zar atılmadı
  const isDouble = history.length > 0 && first === second;

  return (
    <View style={styles.container}>
      <Text style={styles.hint}>Zar atmak için telefonu salla</Text>
      <View style={styles.dice}>
        <Text style={styles.face}>{FACES[first - 1]}</Text>
        <Text style={styles.face}>{FACES[second - 1]}</Text>
      </View>
      <Text style={styles.value}>Toplam: {first + second}</Text>
      <Text style={styles.double}>{isDouble ? 'Çift!' : ' '}</Text>
      <Text style={styles.history}>
        Son atışlar: {history.length > 0 ? history.join(' · ') : '-'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.navy,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  hint: { color: Colors.muted, fontSize: 18, marginBottom: 24 },
  dice: { flexDirection: 'row', gap: 16 },
  face: { color: Colors.white, fontSize: 130, lineHeight: 150 },
  value: { color: Colors.white, fontSize: 36, fontWeight: 'bold' },
  double: { color: Colors.gold, fontSize: 32, fontWeight: 'bold', marginTop: 8 },
  history: { color: Colors.white, fontSize: 18, marginTop: 24 },
});
