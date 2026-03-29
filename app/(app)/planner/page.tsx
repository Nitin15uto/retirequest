"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CompoundChart } from '@/components/charts/CompoundChart';
import { sipCorpus, yearByYearData } from '@/lib/calculator/calculator';

export default function PlannerPage() {
  const [monthly, setMonthly] = useState(5000);
  const [years, setYears] = useState(20);
  const [rate, setRate] = useState(12);

  const finalCorpus = sipCorpus(monthly, rate, years);
  const totalInvested = monthly * 12 * years;
  const wealthGained = finalCorpus - totalInvested;
  
  const chartData = yearByYearData(monthly, rate, years);

  return (
    <div className="p-4 sm:p-8 space-y-8 max-w-6xl mx-auto animate-in fade-in duration-500 pb-24">
      <div className="flex flex-col gap-2">
         <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky to-emerald">
            Compound Calculator 📈
         </h1>
         <p className="text-muted max-w-xl">
            See the magic of compounding in action. Small systematic investments build empires over time.
         </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <div className="lg:col-span-1 space-y-6 glass p-6 rounded-[2rem] border border-white/5 shadow-2xl relative overflow-hidden">
             
             {/* Background blur for the card */}
             <div className="absolute top-[-20%] left-[-20%] w-[150%] h-[100%] bg-emerald/5 blur-[80px] pointer-events-none" />
             
             <div className="relative z-10 space-y-6">
                 <div>
                    <label className="text-sm text-sky font-bold flex justify-between uppercase tracking-widest mb-2 font-mono">
                        Monthly SIP <span className="text-white">₹{monthly.toLocaleString()}</span>
                    </label>
                    <input 
                        type="range" min={500} max={100000} step={500}
                        value={monthly} onChange={(e) => setMonthly(Number(e.target.value))}
                        className="w-full accent-sky bg-surface2 h-2 rounded-full cursor-pointer "
                    />
                 </div>

                 <div>
                    <label className="text-sm text-gold font-bold flex justify-between uppercase tracking-widest mb-2 font-mono">
                        Years <span className="text-white">{years} Yrs</span>
                    </label>
                    <input 
                        type="range" min={1} max={40} step={1}
                        value={years} onChange={(e) => setYears(Number(e.target.value))}
                        className="w-full accent-gold bg-surface2 h-2 rounded-full cursor-pointer"
                    />
                 </div>

                 <div>
                    <label className="text-sm text-emerald font-bold flex justify-between uppercase tracking-widest mb-2 font-mono">
                        Expected Return <span className="text-white">{rate}%</span>
                    </label>
                    <input 
                        type="range" min={5} max={15} step={0.5}
                        value={rate} onChange={(e) => setRate(Number(e.target.value))}
                        className="w-full accent-emerald bg-surface2 h-2 rounded-full cursor-pointer"
                    />
                 </div>
             </div>

             <motion.div 
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 key={finalCorpus}
                 className="relative z-10 mt-8 space-y-4 pt-6 border-t border-white/10"
             >
                 <div>
                     <p className="text-xs text-muted uppercase tracking-widest font-mono">Total Invested</p>
                     <p className="font-bold text-xl text-white">₹{totalInvested.toLocaleString()}</p>
                 </div>
                 <div>
                     <p className="text-xs text-emerald uppercase tracking-widest font-mono">Est. Returns</p>
                     <p className="font-bold text-xl text-emerald">+ ₹{Math.round(wealthGained).toLocaleString()}</p>
                 </div>
                 <div className="pt-2">
                     <p className="text-xs text-gold uppercase tracking-widest font-mono font-bold">Total Final Corpus</p>
                     <p className="font-bold text-4xl text-transparent bg-clip-text gold-gradient drop-shadow-[0_0_10px_rgba(245,184,61,0.5)] tracking-tighter">
                         ₹{Math.round(finalCorpus).toLocaleString()}
                     </p>
                 </div>
             </motion.div>
         </div>

         <div className="lg:col-span-2">
             <CompoundChart data={chartData} />
         </div>
      </div>
    </div>
  );
}
