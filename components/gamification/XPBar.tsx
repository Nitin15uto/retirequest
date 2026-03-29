"use client";

import { useUserStore } from '@/lib/store/useUserStore';
import { motion } from 'framer-motion';

export function XPBar() {
  const { profile } = useUserStore();

  if (!profile) return null;

  const currentLevelXP = profile.xp;
  const neededXPForNext = profile.level * 500 + 500;
  const progressPercent = Math.min((currentLevelXP / neededXPForNext) * 100, 100);

  return (
    <div className="w-full glass p-5 rounded-2xl shadow-xl border border-white/10 relative overflow-hidden">
        {/* Glow behind the bar */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-32 bg-emerald/10 blur-[50px] pointer-events-none" />
        
        <div className="flex justify-between items-end mb-4 relative z-10">
            <div>
               <h3 className="font-bold text-2xl drop-shadow-md">Player Level {profile.level}</h3>
               <p className="text-sm font-mono text-emerald mt-1 tracking-widest uppercase font-bold">
                  {currentLevelXP} / {neededXPForNext} XP
               </p>
            </div>
            <div className="text-4xl">👑</div>
        </div>

        <div className="w-full h-4 bg-black/60 rounded-full overflow-hidden border border-white/5 relative z-10 shadow-inner">
            <motion.div 
               className="h-full bg-gradient-to-r from-emerald to-sky shadow-[0_0_15px_rgba(34,201,123,0.8)]"
               initial={{ width: 0 }}
               animate={{ width: `${progressPercent}%` }}
               transition={{ type: "spring", bounce: 0, duration: 1 }}
            />
        </div>
        <p className="text-xs text-muted text-right mt-2 font-mono tracking-wider">
           {neededXPForNext - currentLevelXP} XP to Level {profile.level + 1}
        </p>
    </div>
  );
}
