export interface Prize {
  id: string;
  name: string;
  type: 'xp' | 'item' | 'badge';
  value: any;
  weight: number;
  icon: string;
  color: string;
}

export const SPIN_PRIZES: Prize[] = [
  { id: 'xp_50', name: '50 XP', type: 'xp', value: 50, weight: 40, icon: '✨', color: '#6366f1' },
  { id: 'xp_100', name: '100 XP', type: 'xp', value: 100, weight: 25, icon: '🔥', color: '#4f46e5' },
  { id: 'xp_250', name: '250 XP', type: 'xp', value: 250, weight: 10, icon: '💎', color: '#c026d3' },
  { id: 'shield', name: 'Streak Shield', type: 'item', value: 'streak_shield', weight: 15, icon: '🛡️', color: '#3b82f6' },
  { id: 'xp_500', name: '500 XP', type: 'xp', value: 500, weight: 5, icon: '👑', color: '#f59e0b' },
  { id: 'rare_badge', name: 'Rare Badge', type: 'badge', value: 'lucky_spinner', weight: 5, icon: '🃏', color: '#f43f5e' }
];

export function getRandomPrize(): Prize {
  const totalWeight = SPIN_PRIZES.reduce((sum, p) => sum + p.weight, 0);
  let random = Math.floor(Math.random() * totalWeight);
  
  for (const prize of SPIN_PRIZES) {
    if (random < prize.weight) return prize;
    random -= prize.weight;
  }
  
  return SPIN_PRIZES[0];
}
