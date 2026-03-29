export function getLevelFromXP(xp: number, level: number): number {
  const neededXp = level * 500 + 500;
  if (xp >= neededXp) return level + 1;
  return level;
}

export function getXPProgress(xp: number, level: number) {
  const base = 0; // Simplified for this logic
  const needed = level * 500 + 500;
  return Math.min(100, (xp / needed) * 100);
}

export const LEVEL_PERKS = [
  { level: 2, name: 'Streak Saver', description: 'Unlock Streak Shield purchase in inventory' },
  { level: 5, name: 'Daily Spin', description: 'Get 1 free spin every day' },
  { level: 10, name: 'Interest Booster', description: 'Log bonus savings to earn extra XP' },
  { level: 25, name: 'Mentor Mode', description: 'Help others and earn rare badges' }
];

export function getUnlockedPerks(level: number) {
  return LEVEL_PERKS.filter(p => p.level <= level);
}
