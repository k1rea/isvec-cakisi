import { Colors } from '@/constants/Colors';
import type { StatName } from '@/types/character';

// Statların ekrandaki adı, rengi ve sırası
export const STATS: { key: StatName; label: string; color: string }[] = [
  { key: 'power', label: 'Güç', color: Colors.power },
  { key: 'defense', label: 'Savunma', color: Colors.defense },
  { key: 'magic', label: 'Büyü', color: Colors.magic },
  { key: 'speed', label: 'Hız', color: Colors.speed },
];
