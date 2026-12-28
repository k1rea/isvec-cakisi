import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/Colors';
import { STATS } from '@/constants/stats';
import { TEAM_CAPACITY, WEIGHTED_STAT } from '@/constants/teamRules';
import type { Character } from '@/types/character';
import { calculateScore } from '@/utils/score';

export default function ScoreCard({ team }: { team: Character[] }) {
  const { total, bonus, score } = calculateScore(team);
  const weightedStat = STATS.find((stat) => stat.key === WEIGHTED_STAT);

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.title}>Takım Puanı</Text>
        <Text style={styles.count}>
          {team.length}/{TEAM_CAPACITY} kahraman
        </Text>
      </View>

      <Text style={styles.score}>{score}</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Stat toplamı</Text>
        <Text style={styles.value}>{total}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>{weightedStat?.label} bonusu</Text>
        <Text style={[styles.value, { color: weightedStat?.color }]}>+{bonus}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 8,
    padding: 18,
    marginBottom: 4,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.gold,
    backgroundColor: Colors.navy,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { color: Colors.white, fontSize: 17, fontWeight: 'bold' },
  count: { color: Colors.muted, fontSize: 14 },
  score: { color: Colors.gold, fontSize: 56, fontWeight: 'bold', textAlign: 'center' },
  label: { color: Colors.muted, fontSize: 15 },
  value: { color: Colors.white, fontSize: 15, fontWeight: 'bold' },
});
