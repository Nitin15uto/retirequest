"use client";

import { motion } from 'framer-motion';

interface QuestProps {
  quest: {
    id: string;
    name: string;
    description: string;
    xp_reward: number;
    category: string;
    icon: string;
    progress: number;
    total: number;
    completed: boolean;
  };
}

export function QuestCard({ quest }: QuestProps) {
  const progressPercent = Math.min((quest.progress / quest.total) * 100, 100);

  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className={`relative overflow-hidden p-5 rounded-2xl border ${quest.completed ? 'border-emerald/50 glass-dark' : 'border-white/5 glass'} shadow-lg group`}
    >
      {quest.completed && (
         <div className="absolute inset-0 bg-emerald/5 pointer-events-none" />
      )}
      
      <div className="flex items-start gap-4 relative z-10">
         <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-inner ${quest.completed ? 'bg-emerald/20 text-emerald' : 'bg-surface2 border border-white/5'}`}>
            {quest.icon}
         </div>
         <div className="flex-1">
            <div className="flex justify-between items-start mb-1">
               <h4 className={`font-bold ${quest.completed ? 'text-emerald' : 'text-white'}`}>{quest.name}</h4>
               <span className="text-gold font-mono font-bold whitespace-nowrap bg-gold/10 px-2 py-0.5 rounded-md border border-gold/20 text-xs">
                  +{quest.xp_reward} XP
               </span>
            </div>
            <p className="text-xs text-muted leading-relaxed line-clamp-2">{quest.description}</p>
            
            <div className="mt-4 space-y-2">
               <div className="flex justify-between text-[10px] font-mono tracking-widest uppercase font-bold text-muted">
                  <span>Progress</span>
                  <span className={quest.completed ? 'text-emerald' : 'text-sky'}>{quest.progress} / {quest.total}</span>
               </div>
               <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden shadow-inner">
                  <motion.div 
                     initial={{ width: 0 }}
                     animate={{ width: `${progressPercent}%` }}
                     className={`h-full ${quest.completed ? 'bg-emerald shadow-[0_0_10px_rgba(34,201,123,0.8)]' : 'bg-sky shadow-[0_0_10px_rgba(59,158,255,0.8)]'}`}
                  />
               </div>
            </div>
         </div>
      </div>
    </motion.div>
  );
}
