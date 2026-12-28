import { View, Text, Switch, Pressable, StyleSheet } from 'react-native';
import { useSettings, type Difficulty } from '@/context/SettingsContext';
import { Colors } from '@/constants/Colors';

const DIFFICULTIES: Difficulty[] = ['Kolay', 'Orta', 'Zor'];

export default function Settings() {
  const { soundOn, setSoundOn, difficulty, setDifficulty } = useSettings();

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.label}>Ses</Text>
        <Switch
          value={soundOn}
          onValueChange={setSoundOn}
          trackColor={{ true: Colors.gold, false: Colors.muted }}
          thumbColor={Colors.white}
        />
      </View>

      <Text style={[styles.label, styles.section]}>Zorluk</Text>
      <View style={styles.options}>
        {DIFFICULTIES.map((option) => {
          const active = option === difficulty;
          return (
            <Pressable
              key={option}
              style={[styles.option, active && styles.optionActive]}
              onPress={() => setDifficulty(option)}
            >
              <Text style={[styles.optionText, active && styles.optionTextActive]}>{option}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.navyLight, padding: 24 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  label: { color: Colors.white, fontSize: 18, fontWeight: 'bold' },
  section: { marginTop: 32, marginBottom: 12 },
  options: { flexDirection: 'row', gap: 8 },
  option: { flex: 1, padding: 14, borderRadius: 10, backgroundColor: Colors.navy },
  optionActive: { backgroundColor: Colors.gold },
  optionText: { color: Colors.white, fontSize: 16, fontWeight: 'bold', textAlign: 'center' },
  optionTextActive: { color: Colors.navy },
});
