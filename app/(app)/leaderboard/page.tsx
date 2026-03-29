"use client";

import { motion } from 'framer-motion';
import { useUserStore } from '@/lib/store/useUserStore';

export default function LeaderboardPage() {
  const { profile } = useUserStore();

  const MOCK_LEADERS = [
    { rank: 1, name: 'AnkitaX', xp: 5420, level: 11, me: false },
    { rank: 2, name: 'Rahul_Fin', xp: 4800, level: 10, me: false },
    { rank: 3, name: 'Priya007', xp: 4100, level: 9, me: false },
    { rank: 14, name: profile?.username || 'You', xp: profile?.xp || 1250, level: profile?.level || 3, me: true },
    { rank: 15, name: 'VikramH', xp: 1200, level: 3, me: false },
  ];

  return (
    <div className="p-4 sm:p-8 space-y-8 max-w-4xl mx-auto animate-in fade-in duration-500 pb-24">
      <div className="flex flex-col gap-2">
         <div className="flex justify-between items-center bg-clip-text text-transparent bg-gradient-to-r from-gold to-sky mb-2">
            <h1 className="text-4xl font-bold">Hall of Heroes 🏆</h1>
         </div>
         <p className="text-muted max-w-xl">
            See how your financial journey compares with others. Rank up by completing quests, learning, and saving!
         </p>
      </div>

      <div className="glass p-4 rounded-[2rem] border border-white/5 relative overflow-hidden">
         {/* Background blur */}
         <div className="absolute inset-0 bg-gold/5 pointer-events-none rounded-[2rem]" />
         
         <div className="space-y-4 relative z-10 w-full">
            {MOCK_LEADERS.map((leader, i) => (
               <motion.div 
                 key={leader.name}
                 initial={{ opacity: 0, x: -20 }}
                 animate={{ opacity: 1, x: 0 }}
                 transition={{ delay: i * 0.1 }}
                 className={`flex items-center justify-between p-4 rounded-2xl border ${leader.me ? 'bg-gold/20 border-gold/50 shadow-[0_0_15px_rgba(245,184,61,0.2)]' : 'bg-surface2/50 border-white/5'} transition-all`}
               >
                  <div className="flex items-center gap-4">
                     {/* Rank Indicator */}
                     <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${leader.rank === 1 ? 'bg-gold text-black shadow-lg shadow-gold/40' : leader.rank === 2 ? 'bg-[#C0C0C0] text-black shadow-lg' : leader.rank === 3 ? 'bg-[#CD7F32] text-black shadow-lg' : 'bg-surface border border-white/10 text-muted'}`}>
                        {leader.rank === 1 ? '🥇' : leader.rank === 2 ? '🥈' : leader.rank === 3 ? '🥉' : leader.rank}
                     </div>
                     
                     <div className="flex flex-col">
                        <span className={`font-bold ${leader.me ? 'text-gold' : 'text-white'}`}>
                           {leader.name} {leader.me && '(You)'}
                        </span>
                        <span className="text-xs text-muted font-mono">Lvl {leader.level}</span>
                     </div>
                  </div>
                  
                  <div className="px-4 py-2 border rounded-xl glass-dark border-white/10">
                     <span className="font-mono font-bold text-emerald">{leader.xp} XP</span>
                  </div>
               </motion.div>
            ))}
         </div>
      </div>
    </div>
  );
}
