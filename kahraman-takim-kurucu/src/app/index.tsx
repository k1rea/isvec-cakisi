import { StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { Colors } from '@/constants/Colors';

export default function WelcomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kahraman Takım Kurucu</Text>
      <Link href="/characters" style={styles.link}>
        Takımını Kur
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 24 },
  title: { color: Colors.gold, fontSize: 28, fontWeight: 'bold' },
  link: { color: Colors.white, fontSize: 18 },
});
