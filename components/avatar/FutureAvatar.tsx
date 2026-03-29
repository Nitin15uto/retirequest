"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';

export function FutureAvatar({ currentAge = 25 }: { currentAge?: number }) {
  const [sliderAge, setSliderAge] = useState(currentAge);

  // Mapped stages: 25 -> young, 40 -> middle, 60 -> old
  const getAvatarStage = (age: number) => {
    if (age < 35) return "👦";
    if (age < 50) return "👨";
    if (age < 65) return "👴";
    return "🧙‍♂️";
  };

  const getWealthMultiplier = (age: number) => {
    const diff = age - currentAge;
    if (diff <= 0) return 0;
    // Compound interest rough visual multiplier: 1.12^diff
    return Math.pow(1.12, diff).toFixed(1);
  };

  return (
    <div className="glass-dark border border-white/5 p-6 rounded-[2rem] w-full max-w-sm flex flex-col items-center shadow-2xl relative overflow-hidden">
        {/* Glow behind avatar */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gold/20 blur-[60px] pointer-events-none rounded-full" />
        
        <h3 className="font-bold text-lg mb-6 tracking-tight bg-clip-text text-transparent gold-gradient animate-pulse">
            See Your Future ⏳
        </h3>
        
        <motion.div 
            className="text-8xl mb-8 relative"
            key={getAvatarStage(sliderAge)}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring" }}
        >
            {getAvatarStage(sliderAge)}
            {sliderAge > 40 && (
                <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -right-4 -top-2 text-3xl drop-shadow-[0_0_10px_rgba(245,184,61,0.8)]"
                >
                    💰
                </motion.div>
            )}
        </motion.div>
        
        <div className="w-full space-y-4 relative z-10">
            <div className="flex justify-between font-mono text-sm text-muted">
                <span>Age: {sliderAge}</span>
                <span className="text-gold font-bold">x{getWealthMultiplier(sliderAge)} Corpus</span>
            </div>
            <input 
                type="range"
                min={currentAge}
                max={75}
                value={sliderAge}
                onChange={(e) => setSliderAge(Number(e.target.value))}
                className="w-full accent-gold h-2 bg-black/40 rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:bg-gold [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-[0_0_15px_rgba(245,184,61,1)] [&::-webkit-slider-thumb]:cursor-pointer"
            />
        </div>
    </div>
  );
}
