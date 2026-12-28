import { createContext, useContext, useState, type ReactNode } from 'react';
import type { ShopItem } from '@/data/shopItems';

type PlayerContextValue = {
  gold: number;
  inventory: ShopItem[];
  buyItem: (item: ShopItem) => boolean;
  sellItem: (index: number) => void;
  sellAll: () => void;
};

const PlayerContext = createContext<PlayerContextValue | null>(null);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [gold, setGold] = useState(200);
  const [inventory, setInventory] = useState<ShopItem[]>([]);

  const buyItem = (item: ShopItem) => {
    if (gold < item.price) return false;
    setGold(gold - item.price);
    setInventory([...inventory, item]);
    return true;
  };

  const sellItem = (index: number) => {
    const item = inventory[index];
    setGold(gold + Math.floor(item.price / 2));
    setInventory(inventory.filter((_, i) => i !== index));
  };

  // Kendin dene: çantadaki her şeyi yarı fiyatına sat
  const sellAll = () => {
    const total = inventory.reduce((sum, item) => sum + Math.floor(item.price / 2), 0);
    setGold(gold + total);
    setInventory([]);
  };

  return (
    <PlayerContext value={{ gold, inventory, buyItem, sellItem, sellAll }}>
      {children}
    </PlayerContext>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error('usePlayer, PlayerProvider içinde kullanılmalı.');
  }
  return context;
}
