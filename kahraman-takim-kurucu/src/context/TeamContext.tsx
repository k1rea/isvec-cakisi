import { createContext, useContext, useState, type ReactNode } from 'react';
import { TEAM_CAPACITY } from '@/constants/teamRules';

type TeamContextValue = {
  teamIds: number[];
  isFull: boolean;
  isInTeam: (id: number) => boolean;
  addToTeam: (id: number) => void;
  removeFromTeam: (id: number) => void;
};

const TeamContext = createContext<TeamContextValue | null>(null);

export function TeamProvider({ children }: { children: ReactNode }) {
  // Yalnızca id'ler tutuluyor; karakterin bilgileri zaten CharactersContext'te
  const [teamIds, setTeamIds] = useState<number[]>([]);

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
