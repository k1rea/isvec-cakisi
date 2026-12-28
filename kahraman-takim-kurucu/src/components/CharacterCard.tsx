import { Image, StyleSheet, Text, View } from 'react-native';
import DifficultyBadge from '@/components/DifficultyBadge';
import { Colors } from '@/constants/Colors';
import type { Character } from '@/types/character';

type CharacterCardProps = {
  character: Character;
};

export default function CharacterCard({ character }: CharacterCardProps) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: character.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{character.name}</Text>
        <Text style={styles.role}>{character.role}</Text>
        <DifficultyBadge difficulty={character.difficulty} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 12,
    backgroundColor: Colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  image: { width: 88, height: 88, borderRadius: 12, backgroundColor: Colors.navy },
  info: { flex: 1 },
  name: { color: Colors.white, fontSize: 17, fontWeight: 'bold' },
  role: { color: Colors.muted, fontSize: 14, marginTop: 2, marginBottom: 8 },
});
