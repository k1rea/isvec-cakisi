import { useRef, useState } from 'react';
import { View, Text, TextInput, Image, Pressable, StyleSheet } from 'react-native';
import { CameraView, useCameraPermissions, type CameraType } from 'expo-camera';
import { Colors } from '@/constants/Colors';

// Kendin dene: seçilen sınıf fotoğrafın çerçeve rengini belirliyor
const CLASSES = [
  { name: 'Savaşçı', color: Colors.danger },
  { name: 'Büyücü', color: Colors.blue },
  { name: 'Okçu', color: Colors.success },
];

export default function CharacterPhoto() {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<CameraType>('front');
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [heroClass, setHeroClass] = useState(CLASSES[0]);
  const cameraRef = useRef<CameraView>(null);

  // İzin durumu henüz bilinmiyor
  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.text}>Karakter fotoğrafı için kamera iznine ihtiyacımız var.</Text>
        {permission.canAskAgain ? (
          <Pressable style={styles.button} onPress={requestPermission}>
            <Text style={styles.buttonText}>İzin Ver</Text>
          </Pressable>
        ) : (
          // Kalıcı reddedilince telefon pencereyi bir daha açmıyor
          <Text style={styles.text}>
            Telefonun Ayarlar menüsünden kamera iznini açabilirsin.
          </Text>
        )}
      </View>
    );
  }

  const takePhoto = async () => {
    const photo = await cameraRef.current?.takePictureAsync({ quality: 0.5 });
    if (photo) setPhotoUri(photo.uri);
  };

  const flipCamera = () => {
    setFacing(facing === 'front' ? 'back' : 'front');
  };

  if (photoUri) {
    return (
      <View style={[styles.container, styles.center]}>
        <View style={styles.card}>
          <Image
            source={{ uri: photoUri }}
            style={[styles.avatar, { borderColor: heroClass.color }]}
          />
          <Text style={styles.cardTitle}>{name || 'İsimsiz Kahraman'}</Text>
          <Text style={[styles.className, { color: heroClass.color }]}>{heroClass.name}</Text>

          <TextInput
            style={styles.input}
            placeholder="Karakterinin adı"
            placeholderTextColor={Colors.muted}
            value={name}
            onChangeText={setName}
          />

          <View style={styles.classes}>
            {CLASSES.map((item) => (
              <Pressable
                key={item.name}
                style={[
                  styles.classButton,
                  item.name === heroClass.name && { backgroundColor: item.color },
                ]}
                onPress={() => setHeroClass(item)}
              >
                <Text style={styles.classText}>{item.name}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        <Pressable style={styles.button} onPress={() => setPhotoUri(null)}>
          <Text style={styles.buttonText}>Yeniden Çek</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={styles.camera} facing={facing} />
      <View style={styles.controls}>
        <Pressable style={[styles.button, styles.secondary]} onPress={flipCamera}>
          <Text style={styles.buttonText}>Çevir</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={takePhoto}>
          <Text style={styles.buttonText}>Fotoğraf Çek</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.navy },
  center: { justifyContent: 'center', alignItems: 'center', padding: 24 },
  text: { color: Colors.white, fontSize: 18, textAlign: 'center', marginBottom: 16 },
  camera: { flex: 1 },
  controls: { flexDirection: 'row', justifyContent: 'space-evenly', padding: 24 },
  button: {
    backgroundColor: Colors.gold,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginTop: 12,
  },
  secondary: { backgroundColor: Colors.navyLight },
  buttonText: { color: Colors.white, fontSize: 18, fontWeight: 'bold' },
  card: {
    backgroundColor: Colors.navyLight,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    width: '100%',
  },
  avatar: { width: 160, height: 160, borderRadius: 80, borderWidth: 5 },
  cardTitle: { color: Colors.gold, fontSize: 24, fontWeight: 'bold', marginTop: 12 },
  className: { fontSize: 16, fontWeight: 'bold', marginTop: 4 },
  input: {
    backgroundColor: Colors.white,
    color: Colors.navy,
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    width: '100%',
    marginTop: 16,
  },
  classes: { flexDirection: 'row', gap: 8, marginTop: 12 },
  classButton: { flex: 1, padding: 10, borderRadius: 10, backgroundColor: Colors.navy },
  classText: { color: Colors.white, fontWeight: 'bold', textAlign: 'center' },
});
