import { FlatList, StyleSheet } from 'react-native';
import CharacterCard from '@/components/CharacterCard';
import Loading from '@/components/Loading';
import Message from '@/components/Message';
import { useCharacters } from '@/context/CharactersContext';

export default function CharactersScreen() {
  const { characters, loading, error, reload } = useCharacters();

  if (loading) return <Loading />;

  if (error) {
    return (
      <Message title="Bir sorun oldu" text={error} buttonTitle="Tekrar Dene" onPress={reload} />
    );
  }

  return (
    <FlatList
      contentContainerStyle={styles.list}
      data={characters}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => <CharacterCard character={item} />}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, gap: 12 },
});
