import { createContext, useContext, useState, type ReactNode } from 'react';

export type Difficulty = 'Kolay' | 'Orta' | 'Zor';

type SettingsContextValue = {
  soundOn: boolean;
  setSoundOn: (value: boolean) => void;
  difficulty: Difficulty;
  setDifficulty: (value: Difficulty) => void;
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [soundOn, setSoundOn] = useState(true);
  const [difficulty, setDifficulty] = useState<Difficulty>('Orta');

  return (
    <SettingsContext value={{ soundOn, setSoundOn, difficulty, setDifficulty }}>
      {children}
    </SettingsContext>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings, SettingsProvider içinde kullanılmalı.');
  }
  return context;
}
