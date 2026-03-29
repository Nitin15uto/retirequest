'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Trophy, Star, Shield, ArrowUpCircle, Share2, Camera, Download } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useUserStore } from '@/lib/store/useUserStore';

export const LevelUpCinematic = () => {
  const { profile } = useUserStore();
  const [show, setShow] = useState(false);
  const [oldLevel, setOldLevel] = useState(profile?.level || 1);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (profile?.level && profile.level > oldLevel) {
      setShow(true);
      triggerConfetti();
      setOldLevel(profile.level);
    }
  }, [profile?.level]);

  const triggerConfetti = () => {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  const handleShare = async () => {
    // Simple mock logic for sharing - could use html2canvas for real card screenshot
    // For now we'll just vibrate/toast
    if (navigator.share) {
       await navigator.share({
         title: 'RetireQuest Level Up!',
         text: `I just reached Level ${profile?.level} on RetireQuest! 🚀 Save for retirement while gaming.`,
         url: window.location.origin
       });
    }
  };

  if (!show) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-3xl overflow-hidden px-6"
      >
        {/* Cinematic Rays Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200vw] h-[200vw] bg-[conic-gradient(from_0deg_at_50%_50%,transparent_0deg,rgba(79,70,229,0.2)_10deg,transparent_20deg)] animate-[spin_20s_linear_infinite]" />
        </div>

        <motion.div
          initial={{ scale: 0.5, rotateY: 90 }}
          animate={{ scale: 1, rotateY: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          className="relative w-full max-w-sm"
        >
          {/* Main Card */}
          <div 
            ref={cardRef}
            className="group relative overflow-hidden bg-slate-900 rounded-[3rem] p-10 text-center border border-white/20 shadow-[0_0_80px_rgba(99,102,241,0.5)]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 via-transparent to-rose-500/20" />
            
            <div className="relative z-10">
               <motion.div
                 initial={{ y: 20, opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 transition={{ delay: 0.3 }}
                 className="mb-8"
               >
                 <div className="inline-block p-4 bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-3xl shadow-xl shadow-indigo-600/30 mb-6">
                   <ArrowUpCircle className="w-12 h-12 text-white animate-bounce" />
                 </div>
                 <h2 className="text-sm font-black text-indigo-400 uppercase tracking-[0.4em] mb-2 leading-none">New Milestone</h2>
                 <h3 className="text-6xl font-black text-white leading-tight tracking-tighter">LEVEL {profile?.level}</h3>
               </motion.div>

               <div className="grid grid-cols-1 gap-4 text-left mb-10">
                 <p className="text-xs font-bold text-slate-500 uppercase tracking-widest text-center mb-2">Perks Unlocked</p>
                 <div className="space-y-3 bg-white/5 p-4 rounded-3xl border border-white/5">
                    <div className="flex items-center gap-4">
                       <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                          <Shield className="w-5 h-5 text-indigo-400" />
                       </div>
                       <div>
                          <p className="font-bold text-white text-sm">Enhanced Protection</p>
                          <p className="text-[10px] text-slate-400 font-medium">Your streaks are now 20% harder to lose!</p>
                       </div>
                    </div>
                    <div className="flex items-center gap-4">
                       <div className="w-10 h-10 rounded-xl bg-rose-500/20 flex items-center justify-center">
                          <Star className="w-5 h-5 text-rose-400" />
                       </div>
                       <div>
                          <p className="font-bold text-white text-sm">Rare Badges Access</p>
                          <p className="text-[10px] text-slate-400 font-medium">You can now earn Platinum tier achievements.</p>
                       </div>
                    </div>
                 </div>
               </div>

               <div className="flex flex-col gap-3">
                 <button
                   onClick={handleShare}
                   className="flex items-center justify-center gap-3 w-full bg-white text-slate-950 py-5 rounded-[2rem] font-black uppercase tracking-widest hover:bg-slate-100 transition-all shadow-xl shadow-white/10"
                 >
                   <Share2 className="w-5 h-5" /> Share 
                 </button>
                 <button
                   onClick={() => setShow(false)}
                   className="w-full bg-slate-800 text-white py-5 rounded-[2rem] font-black uppercase tracking-widest hover:bg-slate-700 transition-all"
                 >
                   Let's Go!
                 </button>
               </div>
            </div>
            
            {/* Sparkles Particle Layer */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [-20, 20],
                  opacity: [0, 1, 0],
                  scale: [0, 1.2, 0]
                }}
                transition={{
                  duration: 2 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2
                }}
                className="absolute w-2 h-2 bg-white rounded-full blur-[2px]"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`
                }}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
