import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/Colors';

export default function WelcomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kahraman Takım Kurucu</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { color: Colors.gold, fontSize: 28, fontWeight: 'bold' },
});
