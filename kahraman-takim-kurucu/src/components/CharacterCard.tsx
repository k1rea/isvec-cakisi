import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import CharacterImage from '@/components/CharacterImage';
import DifficultyBadge from '@/components/DifficultyBadge';
import { Colors } from '@/constants/Colors';
import type { Character } from '@/types/character';

type CharacterCardProps = {
  character: Character;
  inTeam?: boolean;
  onPress: () => void;
  action?: ReactNode; // kartın sağındaki buton (Takımım ekranında "Çıkar")
};

export default function CharacterCard({
  character,
  inTeam = false,
  onPress,
  action,
}: CharacterCardProps) {
  return (
    <View style={styles.card}>
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [styles.content, pressed && styles.pressed]}
      >
        <CharacterImage character={character} style={styles.image} />
        <View style={styles.info}>
          <Text style={styles.name}>{character.name}</Text>
          <Text style={styles.role}>{character.role}</Text>
          <View style={styles.tags}>
            <DifficultyBadge difficulty={character.difficulty} />
            {inTeam && <Text style={styles.inTeam}>✓ Takımda</Text>}
          </View>
        </View>
      </Pressable>
      {action}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    backgroundColor: Colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  content: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 14 },
  pressed: { opacity: 0.7 },
  image: { width: 88, height: 88, borderRadius: 12 },
  info: { flex: 1 },
  name: { color: Colors.white, fontSize: 17, fontWeight: 'bold' },
  role: { color: Colors.muted, fontSize: 14, marginTop: 2, marginBottom: 8 },
  tags: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  inTeam: { color: Colors.gold, fontSize: 13, fontWeight: 'bold' },
});
