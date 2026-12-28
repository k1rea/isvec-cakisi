export type StatName = 'power' | 'defense' | 'magic' | 'speed';

export type Character = {
  id: number;
  name: string;
  role: string;
  difficulty: string;
  image: string;
  description: string;
  stats: Record<StatName, number>;
};
