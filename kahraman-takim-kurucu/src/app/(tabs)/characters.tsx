import { StyleSheet, Text, View } from 'react-native';
import Loading from '@/components/Loading';
import Message from '@/components/Message';
import { useCharacters } from '@/context/CharactersContext';
import { Colors } from '@/constants/Colors';

export default function CharactersScreen() {
  const { characters, loading, error, reload } = useCharacters();

  if (loading) return <Loading />;

  if (error) {
    return (
      <Message title="Bir sorun oldu" text={error} buttonTitle="Tekrar Dene" onPress={reload} />
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{characters.length} karakter yüklendi</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { color: Colors.muted, fontSize: 16 },
});
