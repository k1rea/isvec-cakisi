import { WEIGHTED_STAT } from '@/constants/teamRules';
import type { Character } from '@/types/character';

// Takım Puanı = takımın dört stat toplamı + ağırlıklı statın toplamı
export function calculateScore(team: Character[]) {
  let total = 0;
  let bonus = 0;

  for (const { stats } of team) {
    total += stats.power + stats.defense + stats.magic + stats.speed;
    bonus += stats[WEIGHTED_STAT];
  }

  return { total, bonus, score: total + bonus };
}
