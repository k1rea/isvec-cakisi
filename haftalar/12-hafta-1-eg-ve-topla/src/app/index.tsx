import { useEffect, useState } from 'react';
import { View, Text, Pressable, Platform, useWindowDimensions, StyleSheet } from 'react-native';
import { Accelerometer } from 'expo-sensors';
import { Colors } from '@/constants/Colors';

const BALL = 40;
const COIN = 30;
const SPEED = 12;
const GAME_TIME = 30;

type Position = { x: number; y: number };

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

// 80: para üstteki skor yazısının altına gelmesin diye
function randomPosition(width: number, height: number): Position {
  return {
    x: Math.random() * (width - COIN),
    y: 80 + Math.random() * (height - COIN - 80),
  };
}

function centerPosition(width: number, height: number): Position {
  return { x: width / 2 - BALL / 2, y: height / 2 - BALL / 2 };
}

export default function TiltGame() {
  const { width, height } = useWindowDimensions();
  const [ball, setBall] = useState<Position>(() => centerPosition(width, height));
  const [coin, setCoin] = useState<Position>(() => randomPosition(width, height));
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_TIME);

  const finished = timeLeft === 0;

  // Topu eğime göre hareket ettir; süre bitince abonelik de kapanır, top durur
  useEffect(() => {
    if (finished) return;

    // Android ile iOS'ta ivmeölçerin işareti ters
    const sign = Platform.OS === 'android' ? -1 : 1;
    Accelerometer.setUpdateInterval(16);
    const subscription = Accelerometer.addListener(({ x, y }) => {
      setBall((prev) => ({
        x: clamp(prev.x + x * sign * SPEED, 0, width - BALL),
        y: clamp(prev.y - y * sign * SPEED, 0, height - BALL),
      }));
    });
    return () => subscription.remove();
  }, [finished, width, height]);

  // Kendin dene: 30 saniyelik geri sayım
  useEffect(() => {
    if (finished) return;
    const id = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [finished]);

  // Top her hareket ettiğinde paraya değdi mi diye bak: merkezler arasındaki
  // mesafe iki yarıçapın toplamından küçükse değmişlerdir (Pisagor)
  useEffect(() => {
    const dx = ball.x + BALL / 2 - (coin.x + COIN / 2);
    const dy = ball.y + BALL / 2 - (coin.y + COIN / 2);
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < (BALL + COIN) / 2) {
      // Lint effect içinde doğrudan setState'e uyarı veriyor. Burada sorun değil:
      // para hemen başka yere taşındığı için effect kendini tekrar tekrar tetiklemiyor
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setScore((s) => s + 1);
      setCoin(randomPosition(width, height));
    }
  }, [ball, coin, width, height]);

  const restart = () => {
    setBall(centerPosition(width, height));
    setCoin(randomPosition(width, height));
    setScore(0);
    setTimeLeft(GAME_TIME);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.score}>
        Altın: {score} · Süre: {timeLeft}
      </Text>
      <View style={[styles.coin, { left: coin.x, top: coin.y }]} />
      <View style={[styles.ball, { left: ball.x, top: ball.y }]} />

      {finished && (
        <View style={styles.overlay}>
          <Text style={styles.title}>Süre doldu!</Text>
          <Text style={styles.result}>Skor: {score}</Text>
          <Pressable style={styles.button} onPress={restart}>
            <Text style={styles.buttonText}>Tekrar Oyna</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.navy },
  score: {
    position: 'absolute',
    top: 50,
    alignSelf: 'center',
    color: Colors.gold,
    fontSize: 24,
    fontWeight: 'bold',
  },
  ball: {
    position: 'absolute',
    width: BALL,
    height: BALL,
    borderRadius: BALL / 2,
    backgroundColor: Colors.white,
  },
  coin: {
    position: 'absolute',
    width: COIN,
    height: COIN,
    borderRadius: COIN / 2,
    backgroundColor: Colors.gold,
  },
  overlay: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16 },
  title: { color: Colors.white, fontSize: 32, fontWeight: 'bold' },
  result: { color: Colors.gold, fontSize: 24, fontWeight: 'bold' },
  button: {
    backgroundColor: Colors.gold,
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  buttonText: { color: Colors.navy, fontSize: 18, fontWeight: 'bold' },
});
