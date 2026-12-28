import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TEAM_CAPACITY } from '@/constants/teamRules';

type TeamContextValue = {
  teamIds: number[];
  isFull: boolean;
  isInTeam: (id: number) => boolean;
  addToTeam: (id: number) => void;
  removeFromTeam: (id: number) => void;
};

const STORAGE_KEY = 'team';

const TeamContext = createContext<TeamContextValue | null>(null);

export function TeamProvider({ children }: { children: ReactNode }) {
  // Yalnızca id'ler tutuluyor; karakterin bilgileri zaten CharactersContext'te
  const [teamIds, setTeamIds] = useState<number[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Uygulama açılınca telefonda kayıtlı takım okunuyor
  useEffect(() => {
    async function loadTeam() {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) {
          const savedIds: number[] = JSON.parse(saved);
          // Kapasite sonradan küçültülürse fazlası alınmıyor
          setTeamIds(savedIds.slice(0, TEAM_CAPACITY));
        }
      } catch (e) {
        console.warn('Kayıtlı takım okunamadı', e);
      } finally {
        setLoaded(true);
      }
    }

    loadTeam();
  }, []);

  // Takım her değiştiğinde kaydediliyor. Okuma bitmeden kaydetmiyoruz,
  // yoksa baştaki boş liste kayıtlı takımın üzerine yazılırdı.
  useEffect(() => {
    if (!loaded) return;

    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(teamIds)).catch((e) =>
      console.warn('Takım kaydedilemedi', e)
    );
  }, [teamIds, loaded]);

  const isFull = teamIds.length >= TEAM_CAPACITY;

  const isInTeam = (id: number) => teamIds.includes(id);

  const addToTeam = (id: number) => {
    setTeamIds((current) => {
      // Aynı karakter iki kez eklenemez, dolu takıma da ekleme yapılamaz
      if (current.includes(id) || current.length >= TEAM_CAPACITY) return current;
      return [...current, id];
    });
  };

  const removeFromTeam = (id: number) => {
    setTeamIds((current) => current.filter((memberId) => memberId !== id));
  };

  return (
    <TeamContext value={{ teamIds, isFull, isInTeam, addToTeam, removeFromTeam }}>
      {children}
    </TeamContext>
  );
}

export function useTeam() {
  const context = useContext(TeamContext);
  if (!context) {
    throw new Error('useTeam, TeamProvider içinde kullanılmalı.');
  }
  return context;
}
