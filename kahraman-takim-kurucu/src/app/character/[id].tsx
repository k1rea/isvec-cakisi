import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Button from '@/components/Button';
import CharacterImage from '@/components/CharacterImage';
import DifficultyBadge from '@/components/DifficultyBadge';
import Loading from '@/components/Loading';
import Message from '@/components/Message';
import StatBar from '@/components/StatBar';
import { useCharacters } from '@/context/CharactersContext';
import { useTeam } from '@/context/TeamContext';
import { Colors } from '@/constants/Colors';
import { STATS } from '@/constants/stats';
import { TEAM_CAPACITY, WEIGHTED_STAT } from '@/constants/teamRules';

export default function CharacterDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { characters, loading, error, reload } = useCharacters();
  const { isFull, isInTeam, addToTeam, removeFromTeam } = useTeam();
  const insets = useSafeAreaInsets();

  if (loading) return <Loading />;

  if (error) {
    return (
      <Message
        icon="⚠️"
        title="Bir sorun oldu"
        text={error}
        buttonTitle="Tekrar Dene"
        onPress={reload}
      />
    );
  }

  // Yeni istek yok: karakter, daha önce çekilen listeden bulunuyor.
  // Adresten gelen id metin ("3"), verideki id sayı (3), o yüzden Number(id)
  const character = characters.find((c) => c.id === Number(id));

  if (!character) {
    return (
      <Message
        icon="🔍"
        title="Karakter bulunamadı"
        text="Aradığın karakter listede yok."
        buttonTitle="Karakterlere Git"
        onPress={() => router.replace('/characters')}
      />
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <CharacterImage character={character} style={styles.image} letterSize={110} />

        <View style={styles.info}>
          <Text style={styles.name}>{character.name}</Text>
          <View style={styles.tags}>
            <Text style={styles.role}>{character.role}</Text>
            <DifficultyBadge difficulty={character.difficulty} />
          </View>
          <Text style={styles.description}>{character.description}</Text>
        </View>

        <View style={styles.stats}>
          {STATS.map((stat) => (
            <StatBar
              key={stat.key}
              label={stat.label}
              value={character.stats[stat.key]}
              color={stat.color}
              note={stat.key === WEIGHTED_STAT ? 'puanda 2 kez sayılır' : undefined}
            />
          ))}
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 12 }]}>
        {isInTeam(character.id) ? (
          <Button
            title="Takımdan Çıkar"
            variant="danger"
            onPress={() => removeFromTeam(character.id)}
          />
        ) : (
          <Button
            title={isFull ? `Takım Dolu (${TEAM_CAPACITY}/${TEAM_CAPACITY})` : 'Takıma Ekle'}
            disabled={isFull}
            onPress={() => addToTeam(character.id)}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingBottom: 24 },
  image: { width: '100%', height: 260 },
  info: { padding: 20 },
  name: { color: Colors.white, fontSize: 28, fontWeight: 'bold' },
  tags: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 8 },
  role: { color: Colors.gold, fontSize: 16, fontWeight: '600' },
  description: { color: Colors.muted, fontSize: 16, lineHeight: 24, marginTop: 14 },
  stats: {
    gap: 16,
    marginHorizontal: 20,
    padding: 18,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
  },
  footer: {
    paddingTop: 12,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.navy,
  },
});
