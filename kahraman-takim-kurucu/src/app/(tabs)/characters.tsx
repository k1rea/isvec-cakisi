import { useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import CharacterCard from '@/components/CharacterCard';
import Loading from '@/components/Loading';
import Message from '@/components/Message';
import RoleFilter from '@/components/RoleFilter';
import { useCharacters } from '@/context/CharactersContext';
import { useTeam } from '@/context/TeamContext';
import { Colors } from '@/constants/Colors';
import { simplify } from '@/utils/text';

const ALL_ROLES = 'Tümü';

export default function CharactersScreen() {
  const { characters, loading, error, reload } = useCharacters();
  const { isInTeam } = useTeam();
  const [search, setSearch] = useState('');
  const [selectedRole, setSelectedRole] = useState(ALL_ROLES);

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

  // Roller de veriden geliyor. Set aynı rolü bir kez tutar.
  const roles = [ALL_ROLES, ...new Set(characters.map((c) => c.role))];

  // Arama ve rol birlikte çalışıyor: karakter iki koşula da uymalı
  const filtered = characters.filter((c) => {
    const matchesSearch = simplify(c.name).includes(simplify(search.trim()));
    const matchesRole = selectedRole === ALL_ROLES || c.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Karakter ara"
        placeholderTextColor={Colors.muted}
        value={search}
        onChangeText={setSearch}
        autoCorrect={false}
      />
      <RoleFilter roles={roles} selected={selectedRole} onSelect={setSelectedRole} />
      <FlatList
        contentContainerStyle={styles.list}
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          // Detay ekranına yalnızca id gidiyor
          <CharacterCard
            character={item}
            inTeam={isInTeam(item.id)}
            onPress={() => router.push(`/character/${item.id}`)}
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>Aramana uyan karakter yok.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  search: {
    margin: 16,
    marginBottom: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
    color: Colors.white,
    fontSize: 16,
  },
  list: { padding: 16, gap: 12 },
  empty: { color: Colors.muted, fontSize: 16, textAlign: 'center', marginTop: 32 },
});
