import type { StatName } from '@/types/character';

// Statların ekrandaki adı, rengi ve sırası
export const STATS: { key: StatName; label: string; color: string }[] = [
  { key: 'power', label: 'Güç', color: '#ff6b6b' },
  { key: 'defense', label: 'Savunma', color: '#5b9bff' },
  { key: 'magic', label: 'Büyü', color: '#b98aff' },
  { key: 'speed', label: 'Hız', color: '#3ecf8e' },
];
