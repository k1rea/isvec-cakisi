import { FlatList, StyleSheet, Text } from 'react-native';
import { router } from 'expo-router';
import Button from '@/components/Button';
import CharacterCard from '@/components/CharacterCard';
import Loading from '@/components/Loading';
import Message from '@/components/Message';
import { useCharacters } from '@/context/CharactersContext';
import { useTeam } from '@/context/TeamContext';
import { Colors } from '@/constants/Colors';
import { TEAM_CAPACITY } from '@/constants/teamRules';

export default function TeamScreen() {
  const { characters, loading, error, reload } = useCharacters();
  const { teamIds, removeFromTeam } = useTeam();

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

  // Context'te yalnızca id'ler var, karakterleri çekilen listeden buluyoruz
  const team = characters.filter((c) => teamIds.includes(c.id));

  if (team.length === 0) {
    return (
      <Message
        icon="🛡️"
        title="Takımın henüz boş"
        text={`Karakterler sekmesinden en fazla ${TEAM_CAPACITY} kahraman seçebilirsin.`}
        buttonTitle="Karakterlere Git"
        onPress={() => router.navigate('/characters')}
      />
    );
  }

  return (
    <FlatList
      contentContainerStyle={styles.list}
      data={team}
      keyExtractor={(item) => String(item.id)}
      ListHeaderComponent={
        <Text style={styles.count}>
          {team.length}/{TEAM_CAPACITY} kahraman
        </Text>
      }
      renderItem={({ item }) => (
        <CharacterCard
          character={item}
          onPress={() => router.push(`/character/${item.id}`)}
          action={
            <Button
              title="Çıkar"
              variant="danger"
              small
              onPress={() => removeFromTeam(item.id)}
            />
          }
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, gap: 12 },
  count: { color: Colors.muted, fontSize: 15 },
});
