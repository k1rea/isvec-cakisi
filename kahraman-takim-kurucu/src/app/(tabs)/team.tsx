import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/Colors';

export default function TeamScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Takımım burada olacak</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { color: Colors.muted, fontSize: 16 },
});
