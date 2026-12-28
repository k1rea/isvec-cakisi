import { useState } from 'react';
import { Image, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { Colors } from '@/constants/Colors';
import type { Character } from '@/types/character';

type CharacterImageProps = {
  character: Character;
  style: StyleProp<ViewStyle>;
  letterSize?: number;
};

// Verideki bazı görseller internetten silinmiş (404).
// Görsel gelmezse yerine karakterin baş harfi gösteriliyor.
export default function CharacterImage({
  character,
  style,
  letterSize = 36,
}: CharacterImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <View style={[styles.container, style]}>
      {failed ? (
        <Text style={[styles.letter, { fontSize: letterSize }]}>{character.name[0]}</Text>
      ) : (
        <Image
          source={{ uri: character.image }}
          style={styles.image}
          onError={() => setFailed(true)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.navy,
    overflow: 'hidden',
  },
  image: { width: '100%', height: '100%' },
  letter: { color: Colors.gold, fontWeight: 'bold' },
});
