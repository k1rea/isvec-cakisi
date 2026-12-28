import { useEffect, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  Platform,
  Vibration,
  useWindowDimensions,
  StyleSheet,
} from 'react-native';
import { Accelerometer } from 'expo-sensors';
import { Colors } from '@/constants/Colors';

const SHIP = 48;
const SHIP_BOTTOM = 40;
const METEOR = 40;
const SHIP_SPEED = 16;
const METEOR_SPEED = 7;
const FRAME_MS = 30; // meteorlar saniyede yaklaşık 33 kez aşağı kayıyor
const SPAWN_MS = 1000; // her saniye yeni bir meteor

type Meteor = { id: number; x: number; y: number };

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

// Oyunun tamamı ayrı bir bileşende: "Yeniden Oyna" key'i artırınca React
// gemiyi, meteorları ve süreyi ilk değerleriyle baştan kuruyor
export default function MeteorEscape() {
  const [round, setRound] = useState(0);
  return <Game key={round} onRestart={() => setRound((r) => r + 1)} />;
}

function Game({ onRestart }: { onRestart: () => void }) {
  const { width, height } = useWindowDimensions();
  const [shipX, setShipX] = useState(width / 2 - SHIP / 2);
  const [meteors, setMeteors] = useState<Meteor[]>([]);
  const [seconds, setSeconds] = useState(0);

  const shipY = height - SHIP_BOTTOM - SHIP;

  // Çarpışma: merkezler arasındaki mesafe iki yarıçapın toplamından küçük mü?
  const crashed = meteors.some((m) => {
    const dx = m.x + METEOR / 2 - (shipX + SHIP / 2);
    const dy = m.y + METEOR / 2 - (shipY + SHIP / 2);
    return Math.sqrt(dx * dx + dy * dy) < (METEOR + SHIP) / 2;
  });

  // Gemi yalnızca yatay eksende hareket ediyor
  useEffect(() => {
    if (crashed) return;
    const sign = Platform.OS === 'android' ? -1 : 1;
    Accelerometer.setUpdateInterval(16);
    const subscription = Accelerometer.addListener(({ x }) => {
      setShipX((prev) => clamp(prev + x * sign * SHIP_SPEED, 0, width - SHIP));
    });
    return () => subscription.remove();
  }, [crashed, width]);

  // Her saniye: süreyi artır ve ekranın üstünde rastgele bir yerde meteor çıkar
  useEffect(() => {
    if (crashed) return;
    const id = setInterval(() => {
      setSeconds((s) => s + 1);
      const x = Math.random() * (width - METEOR);
      setMeteors((list) => [...list, { id: Date.now(), x, y: -METEOR }]);
    }, SPAWN_MS);
    return () => clearInterval(id);
  }, [crashed, width]);

  // Meteorları düşür, ekranın altından çıkanları listeden at
  useEffect(() => {
    if (crashed) return;
    const id = setInterval(() => {
      setMeteors((list) =>
        list.map((m) => ({ ...m, y: m.y + METEOR_SPEED })).filter((m) => m.y < height)
      );
    }, FRAME_MS);
    return () => clearInterval(id);
  }, [crashed, height]);

  // Çarpınca telefon titreşir
  useEffect(() => {
    if (crashed) Vibration.vibrate(400);
  }, [crashed]);

  return (
    <View style={styles.container}>
      <Text style={styles.time}>Süre: {seconds} sn</Text>

      {meteors.map((m) => (
        <View key={m.id} style={[styles.meteor, { left: m.x, top: m.y }]} />
      ))}

      <View style={[styles.ship, { left: shipX, top: shipY }]}>
        <Text style={styles.shipIcon}>🚀</Text>
      </View>

      {crashed && (
        <View style={styles.overlay}>
          <Text style={styles.title}>Meteor çarptı!</Text>
          <Text style={styles.result}>{seconds} saniye hayatta kaldın</Text>
          <Pressable style={styles.button} onPress={onRestart}>
            <Text style={styles.buttonText}>Yeniden Oyna</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.navy, overflow: 'hidden' },
  time: {
    position: 'absolute',
    top: 50,
    alignSelf: 'center',
    color: Colors.gold,
    fontSize: 24,
    fontWeight: 'bold',
  },
  ship: {
    position: 'absolute',
    width: SHIP,
    height: SHIP,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Emoji sağ üste bakıyor, düz yukarı baksın diye çeviriyoruz
  shipIcon: { fontSize: 36, transform: [{ rotate: '-45deg' }] },
  meteor: {
    position: 'absolute',
    width: METEOR,
    height: METEOR,
    borderRadius: METEOR / 2,
    backgroundColor: Colors.danger,
    borderWidth: 4,
    borderColor: Colors.gold,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    backgroundColor: 'rgba(20, 33, 61, 0.8)',
  },
  title: { color: Colors.danger, fontSize: 32, fontWeight: 'bold' },
  result: { color: Colors.white, fontSize: 20 },
  button: {
    backgroundColor: Colors.gold,
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  buttonText: { color: Colors.navy, fontSize: 18, fontWeight: 'bold' },
});
