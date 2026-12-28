import { useEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';

// Kendin dene: turun süresi üç seçenekten seçiliyor
const ROUND_TIMES = [15, 30, 60];

export default function RoundTimer() {
  const [roundTime, setRoundTime] = useState(30);
  const [timeLeft, setTimeLeft] = useState(30);
  const [running, setRunning] = useState(false);

  // Bu ikisi state değil; yukarıdaki state'lerden hesaplanıyor
  const finished = timeLeft === 0;
  const ticking = running && !finished;

  useEffect(() => {
    if (!ticking) return;

    const id = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    // Sayaç durunca ya da ekrandan çıkılınca zamanlayıcıyı temizle
    return () => clearInterval(id);
  }, [ticking]);

  const selectTime = (seconds: number) => {
    setRoundTime(seconds);
    setTimeLeft(seconds);
    setRunning(false);
  };

  const reset = () => {
    setRunning(false);
    setTimeLeft(roundTime);
  };

  // Kendin dene: süre bitince sıfırlayıp hemen yeni turu başlat
  const newRound = () => {
    setTimeLeft(roundTime);
    setRunning(true);
  };

  return (
    <View style={styles.container}>
      <View style={styles.times}>
        {ROUND_TIMES.map((seconds) => (
          <Pressable
            key={seconds}
            style={[
              styles.timeButton,
              seconds === roundTime && styles.timeButtonActive,
              ticking && styles.buttonDisabled,
            ]}
            onPress={() => selectTime(seconds)}
            disabled={ticking}
          >
            <Text style={styles.buttonText}>{seconds} sn</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.label}>Kalan Süre</Text>
      <Text style={[styles.time, timeLeft <= 5 && styles.timeDanger]}>{timeLeft}</Text>
      <Text style={styles.status}>
        {finished ? 'Süre doldu!' : ticking ? 'Tur devam ediyor' : 'Hazır'}
      </Text>

      {finished ? (
        <Pressable style={styles.button} onPress={newRound}>
          <Text style={styles.buttonText}>Yeni Tur</Text>
        </Pressable>
      ) : (
        <Pressable style={styles.button} onPress={() => setRunning(!running)}>
          <Text style={styles.buttonText}>{ticking ? 'Durdur' : 'Başlat'}</Text>
        </Pressable>
      )}
      <Pressable style={[styles.button, styles.buttonSecondary]} onPress={reset}>
        <Text style={styles.buttonText}>Sıfırla</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.navy, justifyContent: 'center', padding: 32 },
  times: { flexDirection: 'row', gap: 8, marginBottom: 40 },
  timeButton: { flex: 1, padding: 12, borderRadius: 10, backgroundColor: Colors.navyLight },
  timeButtonActive: { backgroundColor: Colors.blue },
  label: { color: Colors.muted, fontSize: 18, textAlign: 'center' },
  time: { color: Colors.gold, fontSize: 96, fontWeight: 'bold', textAlign: 'center' },
  timeDanger: { color: Colors.danger },
  status: { color: Colors.white, fontSize: 18, textAlign: 'center', marginBottom: 32 },
  button: { backgroundColor: Colors.gold, padding: 16, borderRadius: 12, marginBottom: 12 },
  buttonSecondary: { backgroundColor: Colors.navyLight },
  buttonDisabled: { opacity: 0.4 },
  buttonText: { color: Colors.white, fontSize: 18, fontWeight: 'bold', textAlign: 'center' },
});
