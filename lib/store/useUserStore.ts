import { create } from 'zustand';

export interface Profile {
  id: string;
  username: string;
  age: number;
  level: number;
  xp: number;
  streak: number;
  totalSaved: number;
  monthlyIncome: number;
  riskLevel: string;
  avatarStage: number;
  streak_shield_active_until?: string | null;
  weekly_xp?: number;
  last_spin_at?: string | null;
}

interface UserStore {
  profile: Profile | null;
  setProfile: (profile: Profile | null) => void;
  updateXP: (amount: number) => void;
  updateSavings: (amount: number) => void;
}

export const useUserStore = create<UserStore>((set) => ({
  profile: null,
  setProfile: (profile) => set({ profile }),
  updateXP: (amount) => set((state) => {
    if (!state.profile) return state;
    let newXp = (state.profile.xp || 0) + amount;
    let newLevel = state.profile.level || 1;
    const neededXp = newLevel * 500 + 500;
    if (newXp >= neededXp) {
      newXp = newXp - neededXp;
      newLevel += 1;
    }
    return {
      profile: { 
        ...state.profile, 
        xp: newXp, 
        level: newLevel,
        weekly_xp: (state.profile.weekly_xp || 0) + amount 
      }
    };
  }),
  updateSavings: (amount) => set((state) => {
    if (!state.profile) return state;
    return {
      profile: { ...state.profile, totalSaved: (state.profile.totalSaved || 0) + amount }
    };
  })
}));
