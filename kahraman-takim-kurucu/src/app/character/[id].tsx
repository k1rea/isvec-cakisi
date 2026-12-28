import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import CharacterImage from '@/components/CharacterImage';
import DifficultyBadge from '@/components/DifficultyBadge';
import Loading from '@/components/Loading';
import Message from '@/components/Message';
import StatBar from '@/components/StatBar';
import { useCharacters } from '@/context/CharactersContext';
import { Colors } from '@/constants/Colors';
import { STATS } from '@/constants/stats';

export default function CharacterDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { characters, loading, error, reload } = useCharacters();

  if (loading) return <Loading />;

  if (error) {
    return (
      <Message title="Bir sorun oldu" text={error} buttonTitle="Tekrar Dene" onPress={reload} />
    );
  }

  // Yeni istek yok: karakter, daha önce çekilen listeden bulunuyor.
  // Adresten gelen id metin ("3"), verideki id sayı (3), o yüzden Number(id)
  const character = characters.find((c) => c.id === Number(id));

  if (!character) {
    return (
      <Message
        title="Karakter bulunamadı"
        text="Aradığın karakter listede yok."
        buttonTitle="Karakterlere Git"
        onPress={() => router.replace('/characters')}
      />
    );
  }

  return (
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
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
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
});
