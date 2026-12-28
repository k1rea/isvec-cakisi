export type Region = {
  id: number;
  name: string;
  weather: string;
  enemies: number;
  description: string;
};

export const regions: Region[] = [
  { id: 1, name: 'Sisli Orman', weather: 'Sisli', enemies: 12,
    description: 'Ağaçların arasında yolunu kaybetmek kolaydır.' },
  { id: 2, name: 'Kızıl Çöl', weather: 'Kavurucu', enemies: 8,
    description: 'Gündüz sıcak, gece dondurucu soğuk.' },
  { id: 3, name: 'Buzul Tepeler', weather: 'Kar fırtınası', enemies: 15,
    description: 'Zirveye çıkan son yol buradan geçer.' },
];
