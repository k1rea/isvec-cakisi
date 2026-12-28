import { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, Button, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';

type Category = {
  id: number;
  name: string;
};

type CategoryResponse = {
  trivia_categories: Category[];
};

export default function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function loadCategories() {
      try {
        const response = await fetch('https://opentdb.com/api_category.php');
        // fetch 404 gibi kodlarda hata fırlatmaz, kontrolü biz yapıyoruz
        if (!response.ok) {
          throw new Error(`Sunucu hatası: ${response.status}`);
        }
        const data: CategoryResponse = await response.json();
        if (!ignore) setCategories(data.trivia_categories);
      } catch {
        if (!ignore) setError('Kategoriler yüklenemedi. İnternet bağlantını kontrol et.');
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadCategories();

    // Ekrandan çıkılırsa ya da yeni istek başlarsa eski cevap yok sayılır
    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  const retry = () => {
    setLoading(true);
    setError(null);
    setReloadKey((k) => k + 1);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={Colors.navy} />
        <Text>Yükleniyor...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
        <Button title="Tekrar Dene" onPress={retry} />
      </View>
    );
  }

  return (
    <FlatList
      style={styles.list}
      data={categories}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => <Text style={styles.row}>{item.name}</Text>}
    />
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    padding: 24,
    backgroundColor: Colors.white,
  },
  error: { color: Colors.danger, textAlign: 'center' },
  list: { backgroundColor: Colors.white },
  row: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#ddd', fontSize: 16 },
});
