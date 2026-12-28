import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Character } from '@/types/character';

const API =
  'https://gist.githubusercontent.com/canmese/b342a0ac9755ad2637aeee42aef67dbb/raw/0f9ac3a7be53c31afcbfe51e56e200b13a944821/game-data.json';

type CharactersContextValue = {
  characters: Character[];
  loading: boolean;
  error: string | null;
  reload: () => void;
};

const CharactersContext = createContext<CharactersContextValue | null>(null);

// Veri burada bir kez çekiliyor; liste, detay ve takım ekranları aynı veriyi kullanıyor
export function CharactersProvider({ children }: { children: ReactNode }) {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function loadCharacters() {
      try {
        const response = await fetch(API);
        // fetch 404 gibi kodlarda hata fırlatmaz, kontrolü biz yapıyoruz
        if (!response.ok) throw new Error(`Sunucu hatası: ${response.status}`);
        const data: Character[] = await response.json();
        if (!ignore) setCharacters(data);
      } catch {
        if (!ignore) setError('Karakterler yüklenemedi. İnternet bağlantını kontrol et.');
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadCharacters();

    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  // Hata ekranındaki "Tekrar Dene" butonu için
  const reload = () => {
    setLoading(true);
    setError(null);
    setReloadKey((key) => key + 1);
  };

  return (
    <CharactersContext value={{ characters, loading, error, reload }}>
      {children}
    </CharactersContext>
  );
}

export function useCharacters() {
  const context = useContext(CharactersContext);
  if (!context) {
    throw new Error('useCharacters, CharactersProvider içinde kullanılmalı.');
  }
  return context;
}
