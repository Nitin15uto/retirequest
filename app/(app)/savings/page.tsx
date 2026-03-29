"use client";

import { useUserStore } from '@/lib/store/useUserStore';
import { motion } from 'framer-motion';
import { useState } from 'react';
import confetti from 'canvas-confetti';

export default function SavingsPage() {
  const { profile, updateSavings, updateXP } = useUserStore();
  const [amount, setAmount] = useState('');
  
  if (!profile) return null;

  const handleLogSavings = (e: React.FormEvent) => {
    e.preventDefault();
    const val = Number(amount);
    if (!val || val <= 0) return;

    updateSavings(val);
    const xpGained = Math.max(10, Math.floor(val / 100));
    updateXP(xpGained);
    setAmount('');
    
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#22C97B', '#F5B83D', '#3B9EFF']
    });
  };

  const milestones = [
    { target: 10000, name: 'Seedling', icon: '🌱' },
    { target: 25000, name: 'Sprout', icon: '🌿' },
    { target: 100000, name: 'Saver', icon: '🌳' },
    { target: 500000, name: 'Builder', icon: '💎' },
  ];

  return (
    <div className="p-4 sm:p-8 space-y-8 max-w-4xl mx-auto animate-in fade-in duration-500 pb-24">
      <div className="flex flex-col gap-2">
         <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald to-sky">
            Savings Journey 💰
         </h1>
         <p className="text-muted max-w-xl">
            Log your savings to build your streak and level up your financial corpus.
         </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         <div className="glass p-8 rounded-[2rem] border border-emerald/20 shadow-[0_0_30px_rgba(34,201,123,0.1)] relative">
            <h2 className="text-xl font-bold text-white mb-6">Log New Savings</h2>
            <form onSubmit={handleLogSavings} className="space-y-4">
               <div>
                  <label className="text-xs font-mono uppercase tracking-widest text-muted block mb-2">Amount Saved (₹)</label>
                  <div className="relative">
                     <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl">₹</span>
                     <input 
                        type="number" 
                        value={amount}
                        className="w-full bg-surface2 border border-white/5 rounded-2xl px-12 py-4 text-3xl font-bold focus:outline-none focus:border-emerald focus:ring-1 focus:ring-emerald transition-all"
                        placeholder="5000"
                        onChange={(e) => setAmount(e.target.value)}
                     />
                  </div>
               </div>
               <button 
                  type="submit"
                  disabled={!amount || Number(amount) <= 0}
                  className="w-full bg-emerald text-black font-bold py-4 rounded-xl hover:scale-105 active:scale-95 transition-transform disabled:opacity-50 text-lg shadow-[0_0_15px_rgba(34,201,123,0.3)]"
               >
                  Deposit To Future ✨
               </button>
            </form>
         </div>

         <div className="space-y-6">
            <h2 className="text-xl font-bold text-white">Milestones Path</h2>
            <div className="space-y-4 relative border-l-2 border-white/10 ml-6 pl-8">
               {milestones.map((m, i) => {
                  const unlocked = profile.totalSaved >= m.target;
                  const currentLevel = profile.totalSaved < m.target && (i === 0 || profile.totalSaved >= milestones[i-1].target);
                  return (
                     <div key={m.name} className="relative">
                        <div className={`absolute -left-[45px] w-8 h-8 rounded-full flex items-center justify-center text-lg z-10 ${unlocked ? 'bg-emerald border-2 border-black/50 shadow-[0_0_15px_rgba(34,201,123,0.8)]' : currentLevel ? 'bg-surface2 border-2 border-emerald animate-pulse-glow' : 'bg-surface2 border-2 border-white/10 grayscale opacity-50'}`}>
                           {m.icon}
                        </div>
                        <motion.div 
                           className={`glass p-4 rounded-2xl border ${unlocked ? 'border-emerald/30 shadow-md shadow-emerald/10' : 'border-white/5 opacity-60'}`}
                           whileHover={{ x: unlocked ? 5 : 0 }}
                        >
                           <p className={`font-bold ${unlocked ? 'text-emerald' : 'text-muted'}`}>{m.name}</p>
                           <p className="font-mono text-sm tracking-widest">₹ {m.target.toLocaleString()}</p>
                           {currentLevel && (
                              <div className="mt-2 w-full h-1.5 bg-black/40 rounded-full overflow-hidden">
                                 <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: `${(profile.totalSaved / m.target) * 100}%` }}
                                    className="h-full bg-emerald shadow-[0_0_8px_rgba(34,201,123,0.8)]"
                                 />
                              </div>
                           )}
                        </motion.div>
                     </div>
                  );
               })}
            </div>
         </div>
      </div>
    </div>
  );
}
