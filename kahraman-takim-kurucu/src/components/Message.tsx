import { StyleSheet, Text, View } from 'react-native';
import Button from '@/components/Button';
import { Colors } from '@/constants/Colors';

type MessageProps = {
  icon: string;
  title: string;
  text: string;
  buttonTitle: string;
  onPress: () => void;
};

// Ortada simge, başlık, açıklama ve tek buton: hata ve boş ekranlarda kullanılıyor
export default function Message({ icon, title, text, buttonTitle, onPress }: MessageProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.text}>{text}</Text>
      <Button title={buttonTitle} onPress={onPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    padding: 32,
  },
  icon: { fontSize: 56 },
  title: { color: Colors.white, fontSize: 20, fontWeight: 'bold', textAlign: 'center' },
  text: { color: Colors.muted, fontSize: 16, textAlign: 'center', marginBottom: 12 },
});
