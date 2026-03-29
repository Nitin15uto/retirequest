'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Star, Shield, Lock, Award, Crown } from 'lucide-react';
import { useUserStore } from '@/lib/store/useUserStore';

interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  unlocked_at?: string;
}

export const TrophyShelf = () => {
  const { profile } = useUserStore();
  const [badges, setBadges] = useState<Badge[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBadge, setSelectedBadge] = useState<Badge | null>(null);

  const fetchBadges = async () => {
    if (!profile?.id) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/badges?userId=${profile.id}`);
      const data = await res.json();
      if (!data.error) setBadges(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBadges();
  }, [profile?.id]);

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'bronze': return 'from-amber-600 to-amber-800';
      case 'silver': return 'from-slate-300 to-slate-500';
      case 'gold': return 'from-yellow-400 to-amber-500';
      case 'platinum': return 'from-blue-400 to-indigo-600';
      default: return 'from-slate-700 to-slate-900';
    }
  };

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
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1 }
  };

  return (
    <div className="bg-slate-900/40 rounded-3xl p-6 border border-slate-800/50">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-bold text-white flex items-center gap-3">
          <Trophy className="w-6 h-6 text-yellow-500" /> Trophy Shelf
        </h2>
        <div className="flex gap-2">
           <div className="w-3 h-3 rounded-full bg-amber-600" />
           <div className="w-3 h-3 rounded-full bg-slate-400" />
           <div className="w-3 h-3 rounded-full bg-yellow-400" />
           <div className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
        </div>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-4"
      >
        {badges.map((badge) => (
          <motion.div
            key={badge.id}
            variants={item}
            whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
            onClick={() => setSelectedBadge(badge)}
            className="group cursor-pointer flex flex-col items-center gap-2"
          >
            <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${getTierColor(badge.tier)} p-[1px] shadow-lg group-hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all duration-300`}>
              <div className="w-full h-full rounded-2xl bg-slate-900/90 flex items-center justify-center backdrop-blur-sm">
                <span className="text-3xl filter group-hover:scale-125 transition-transform duration-300 drop-shadow-lg">
                  {badge.icon}
                </span>
                
                {badge.tier === 'platinum' && (
                  <div className="absolute -top-2 -right-2">
                    <Crown className="w-5 h-5 text-indigo-400 drop-shadow-[0_0_5px_rgba(129,140,248,0.5)]" />
                  </div>
                )}
              </div>
            </div>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter text-center line-clamp-1 w-full">
              {badge.name}
            </span>
          </motion.div>
        ))}

        {/* Placeholder for locked badges */}
        {badges.length < 8 && Array.from({ length: 8 - badges.length }).map((_, i) => (
          <div key={`locked-${i}`} className="flex flex-col items-center gap-2 opacity-30 cursor-not-allowed">
            <div className="w-16 h-16 rounded-2xl bg-slate-800 border-2 border-dashed border-slate-700 flex items-center justify-center">
              <Lock className="w-6 h-6 text-slate-600" />
            </div>
            <div className="h-2 w-10 bg-slate-800 rounded-full" />
          </div>
        ))}
      </motion.div>

      <AnimatePresence>
        {selectedBadge && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedBadge(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm overflow-hidden rounded-[2.5rem] bg-slate-900 border border-slate-700/50 shadow-2xl"
            >
              <div className={`h-40 bg-gradient-to-br ${getTierColor(selectedBadge.tier)} flex items-center justify-center relative overflow-hidden`}>
                 {/* Decorative elements */}
                 <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.8),transparent_70%)]" />
                 <div className="absolute top-0 right-0 p-4">
                   <Award className="w-12 h-12 text-white/40 rotate-12" />
                 </div>
                 <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1.5 }}
                  className="text-7xl filter drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]"
                 >
                   {selectedBadge.icon}
                 </motion.span>
              </div>
              
              <div className="p-8 text-center bg-gradient-to-b from-slate-900 to-[#111827]">
                <div className={`inline-block mb-2 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-gradient-to-r ${getTierColor(selectedBadge.tier)} text-white shadow-lg`}>
                  {selectedBadge.tier} Badge
                </div>
                <h3 className="text-3xl font-black text-white mb-2">{selectedBadge.name}</h3>
                <p className="text-slate-400 font-medium mb-6">{selectedBadge.description}</p>
                
                <div className="p-4 bg-slate-950/50 rounded-2xl border border-slate-800 text-xs text-slate-500 font-bold mb-8">
                  UNLOCKED {selectedBadge.unlocked_at ? new Date(selectedBadge.unlocked_at).toLocaleDateString() : 'N/A'}
                </div>
                
                <button
                  onClick={() => setSelectedBadge(null)}
                  className="w-full py-4 rounded-2xl bg-white text-slate-950 font-black uppercase tracking-widest text-sm hover:bg-slate-100 transition-all active:scale-95 shadow-xl"
                >
                  Awesome!
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
