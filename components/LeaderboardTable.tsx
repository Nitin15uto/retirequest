'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Star, TrendingUp } from 'lucide-react';

interface LeaderboardEntry {
  id: string;
  username: string;
  level: number;
  weekly_xp: number;
}

interface LeaderboardTableProps {
  data: LeaderboardEntry[];
  currentUserId?: string;
}

export const LeaderboardTable = ({ data, currentUserId }: LeaderboardTableProps) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 }
  };

  const getRankIcon = (index: number) => {
    switch (index) {
      case 0: return <Trophy className="w-6 h-6 text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]" />;
      case 1: return <Medal className="w-6 h-6 text-slate-300 drop-shadow-[0_0_8px_rgba(203,213,225,0.5)]" />;
      case 2: return <Medal className="w-6 h-6 text-amber-600 drop-shadow-[0_0_8px_rgba(217,119,6,0.5)]" />;
      default: return <span className="text-slate-500 font-bold w-6 text-center">{index + 1}</span>;
    }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-3"
    >
      {data.map((user, index) => (
        <motion.div
          key={user.id}
          variants={item}
          className={`flex items-center justify-between p-4 rounded-2xl transition-all duration-300 border ${
            user.id === currentUserId 
              ? 'bg-indigo-600/10 border-indigo-500/30 ring-1 ring-indigo-500/20' 
              : 'bg-slate-800/40 border-slate-700/50 hover:bg-slate-800/60'
          }`}
        >
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0">
              {getRankIcon(index)}
            </div>
            
            <div className="flex flex-col">
              <span className={`font-bold ${user.id === currentUserId ? 'text-indigo-400' : 'text-white'}`}>
                {user.username || 'Anonymous User'}
                {user.id === currentUserId && (
                  <span className="ml-2 text-[10px] bg-indigo-500/20 text-indigo-400 px-1.5 py-0.5 rounded border border-indigo-500/30 uppercase tracking-tighter">You</span>
                )}
              </span>
              <div className="flex items-center gap-2 text-xs text-slate-400 font-medium uppercase tracking-widest">
                <Star className="w-3 h-3 text-indigo-400 fill-indigo-400" /> LVL {user.level || 1}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-end">
            <div className="flex items-center gap-1.5 text-rose-400 font-black text-lg">
              <TrendingUp className="w-4 h-4" />
              {user.weekly_xp?.toLocaleString()}
            </div>
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">This Week</span>
          </div>
        </motion.div>
      ))}
      
      {data.length === 0 && (
        <div className="py-12 text-center">
          <p className="text-slate-500 font-medium">No one here yet. Be the first to climb! 🚀</p>
        </div>
      )}
    </motion.div>
  );
};
