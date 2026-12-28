export type MonsterSummary = {
  index: string;
  name: string;
  url: string;
};

export type MonsterListResponse = {
  count: number;
  results: MonsterSummary[];
};

export type MonsterDetail = {
  index: string;
  name: string;
  size: string;
  type: string;
  alignment: string;
  armor_class: { type: string; value: number }[];
  hit_points: number;
  challenge_rating: number;
  xp: number;
  strength: number;
  dexterity: number;
  speed: { walk?: string; fly?: string; swim?: string };
};
