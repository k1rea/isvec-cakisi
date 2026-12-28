import { Image, ImageBackground, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Button from '@/components/Button';
import { Colors } from '@/constants/Colors';

export default function WelcomeScreen() {
  // Bu ekranda başlık yok; içerik çentiğin ve alt çubuğun altında kalmasın
  const insets = useSafeAreaInsets();

  return (
    <ImageBackground
      source={require('@/assets/images/welcome-background.jpg')}
      style={styles.container}
      imageStyle={styles.background}
    >
      <View
        style={[
          styles.content,
          { paddingTop: insets.top + 56, paddingBottom: insets.bottom + 32 },
        ]}
      >
        <View style={styles.header}>
          <Image source={require('@/assets/images/logo.png')} style={styles.logo} />
          <Text style={styles.title}>Kahraman{'\n'}Takım Kurucu</Text>
          <Text style={styles.subtitle}>Karakterleri incele, en güçlü takımını kur.</Text>
        </View>

        <Button title="Takımını Kur" onPress={() => router.push('/characters')} />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  background: { width: '100%', height: '100%' },
  content: { flex: 1, justifyContent: 'space-between', paddingHorizontal: 24 },
  header: { alignItems: 'center' },
  logo: { width: 150, height: 150, marginBottom: 20 },
  title: { color: Colors.white, fontSize: 34, fontWeight: 'bold', textAlign: 'center' },
  subtitle: { color: Colors.white, fontSize: 16, textAlign: 'center', marginTop: 10 },
});
