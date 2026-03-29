"use client";

import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';
import { useChatStore } from '@/lib/store/useChatStore';

export function ChatXPPopup() {
  const { showXPPopup, currentXPEvent, clearXPPopup } = useChatStore();

  useEffect(() => {
    if (showXPPopup && currentXPEvent) {
      // Fire confetti
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8, x: 0.8 },
        colors: ['#F5B83D', '#FF6B6B', '#22C97B']
      });

      const timer = setTimeout(() => {
        clearXPPopup();
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [showXPPopup, currentXPEvent, clearXPPopup]);

  return (
    <AnimatePresence>
      {showXPPopup && currentXPEvent && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.8 }}
          className="fixed bottom-24 right-8 z-50 glass-dark rounded-2xl p-4 box-glow"
        >
          <div className="flex items-center gap-4">
            <div className="text-4xl">⚡</div>
            <div>
              <div className="text-gold font-mono font-bold text-2xl">
                +{currentXPEvent.xp} XP
              </div>
              <div className="text-sm text-[#E6EDF3] font-medium">
                {currentXPEvent.badge}
              </div>
            </div>
            {currentXPEvent.bonus && (
              <span className="bg-coral text-white text-xs px-2 py-1 rounded-full font-bold uppercase ml-2">
                Bonus
              </span>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
