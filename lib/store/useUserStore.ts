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
}

interface UserStore {
  profile: Profile | null;
  setProfile: (profile: Profile) => void;
  updateXP: (amount: number) => void;
  updateSavings: (amount: number) => void;
}

export const useUserStore = create<UserStore>((set) => ({
  profile: null,
  setProfile: (profile) => set({ profile }),
  updateXP: (amount) => set((state) => {
    if (!state.profile) return state;
    let newXp = state.profile.xp + amount;
    let newLevel = state.profile.level;
    const neededXp = state.profile.level * 500 + 500;
    if (newXp >= neededXp) {
      newXp = newXp - neededXp;
      newLevel += 1;
    }
    return {
      profile: { ...state.profile, xp: newXp, level: newLevel }
    };
  }),
  updateSavings: (amount) => set((state) => {
    if (!state.profile) return state;
    return {
      profile: { ...state.profile, totalSaved: state.profile.totalSaved + amount }
    };
  })
}));
