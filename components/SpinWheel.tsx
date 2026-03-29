'use client';

import React, { useState, useEffect } from 'react';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { Sparkle, Zap, Shield, Trophy, Loader2, Star, CheckCircle2 } from 'lucide-react';
import { SPIN_PRIZES, getRandomPrize, Prize } from '@/lib/spinPrizes';
import { useUserStore } from '@/lib/store/useUserStore';
import { toast } from 'react-hot-toast';

export const SpinWheel = () => {
  const { profile, setProfile } = useUserStore();
  const [spinning, setSpinning] = useState(false);
  const [prize, setPrize] = useState<Prize | null>(null);
  const [showResult, setShowResult] = useState(false);
  const controls = useAnimation();

  const canSpin = profile?.last_spin_at 
    ? new Date(profile.last_spin_at).toDateString() !== new Date().toDateString()
    : true;

  const handleSpin = async () => {
    if (!canSpin || spinning) return;
    
    setSpinning(true);
    
    // Choose result upfront (could also call API but better feel if local and then sync)
    const result = getRandomPrize();
    const resultIndex = SPIN_PRIZES.findIndex(p => p.id === result.id);
    const segmentAngle = 360 / SPIN_PRIZES.length;
    // Rotation logic: multiple full spins + target segment offset
    const rotation = (360 * 5) + (360 - (resultIndex * segmentAngle)) - (segmentAngle / 2);

    await controls.start({
      rotate: rotation,
      transition: { duration: 4, ease: [0.25, 0.1, 0.25, 1] }
    });

    // Award prize via API
    try {
      const res = await fetch('/api/spin', {
        method: 'POST',
        body: JSON.stringify({ prizeId: result.id })
      });
      const data = await res.json();
      
      if (data.error) throw new Error(data.error);
      
      setPrize(result);
      setShowResult(true);
      // Sync local state
      if (profile) setProfile({ ...profile, ...data.newProfile });
    } catch (error: any) {
      toast.error(error.message);
      // Reset rotation for retry if failed
      controls.set({ rotate: 0 });
    } finally {
      setSpinning(false);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-80 h-80 flex items-center justify-center">
        {/* Pointer */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-20">
          <motion.div 
            animate={spinning ? { y: [0, 4, 0], scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 0.15, repeat: Infinity }}
            className="w-8 h-10 bg-rose-500 rounded-b-full shadow-lg shadow-rose-500/50 clip-path-triangle" 
          />
        </div>

        {/* Wheel Glow */}
        <div className="absolute inset-0 bg-indigo-600/20 blur-[60px] rounded-full animate-pulse" />

        <motion.div
          id="spin-wheel"
          animate={controls}
          className="relative w-full h-full rounded-full border-8 border-slate-800 bg-slate-900 shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden"
        >
          {SPIN_PRIZES.map((prize, i) => {
             const angle = (360 / SPIN_PRIZES.length);
             const rotation = i * angle;
             return (
               <div
                 key={prize.id}
                 className="absolute top-0 left-0 w-full h-full"
                 style={{ 
                   transform: `rotate(${rotation}deg)`,
                   background: `conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent ${360 - angle}deg, ${prize.color}22 ${360 - angle}deg, ${prize.color}44 360deg)` 
                 }}
               >
                 <div 
                   className="absolute top-1/4 left-1/2 -translate-x-1/2 w-8"
                   style={{ transform: `rotate(${angle / 2}deg)` }}
                 >
                   <span className="text-2xl filter drop-shadow-md">{prize.icon}</span>
                 </div>
               </div>
             );
          })}
          
          {/* Inner Circle */}
          <div className="absolute inset-[35.5%] rounded-full bg-slate-900 border-4 border-slate-750 shadow-inner flex items-center justify-center z-10">
             <Star className="w-8 h-8 text-yellow-400 fill-yellow-400 animate-spin" style={{ animationDuration: '6s' }} />
          </div>
        </motion.div>
      </div>

      <div className="mt-12 text-center w-full max-w-sm px-4">
        <button
          disabled={spinning || !canSpin}
          onClick={handleSpin}
          className={`w-full py-5 rounded-[2rem] font-black uppercase tracking-[0.3em] text-lg shadow-2xl transition-all duration-300 transform active:scale-95 ${
            canSpin && !spinning
              ? 'bg-gradient-to-br from-indigo-500 via-indigo-600 to-indigo-700 text-white shadow-indigo-600/30'
              : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-white/5'
          }`}
        >
          {spinning ? (
            <Loader2 className="w-8 h-8 mx-auto animate-spin" />
          ) : !canSpin ? (
            'Tomorrow Again'
          ) : (
            'Spin Free!'
          )}
        </button>
        <p className="mt-4 text-xs font-bold text-slate-500 uppercase tracking-widest leading-none">
          {canSpin ? 'Good luck, fam! 🤞' : 'You used today\'s spin. Come back in 12h!'}
        </p>
      </div>

      <AnimatePresence>
        {showResult && prize && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-indigo-950/80 backdrop-blur-2xl p-6"
          >
             <motion.div
               initial={{ scale: 0.5, y: 100 }}
               animate={{ scale: 1, y: 0 }}
               exit={{ scale: 0.5, y: 100 }}
               className="w-full max-w-md bg-slate-900 rounded-[3rem] p-10 text-center border border-white/10 shadow-[0_0_100px_rgba(99,102,241,0.3)]"
             >
                <div className="relative mb-10">
                   <motion.div 
                     animate={{ rotate: 360 }}
                     transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                     className="absolute inset-x-0 -top-10 flex justify-center opacity-20"
                   >
                      <Zap className="w-48 h-48 text-indigo-400" />
                   </motion.div>
                   <span className="text-8xl block relative z-10 animate-bounce">{prize.icon}</span>
                </div>
                
                <h2 className="text-sm font-black text-indigo-400 uppercase tracking-[0.4em] mb-4">You Won!</h2>
                <h3 className="text-5xl font-black text-white mb-8 tracking-tighter">{prize.name}</h3>
                
                <motion.div 
                   initial={{ width: 0 }}
                   animate={{ width: '100%' }}
                   className="h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent mb-10"
                />
                
                <button
                  onClick={() => setShowResult(false)}
                  className="w-full bg-white text-slate-950 py-5 rounded-[2rem] font-black uppercase tracking-widest hover:bg-indigo-50 transition-all shadow-xl shadow-white/10"
                >
                  Keep It!
                </button>
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
