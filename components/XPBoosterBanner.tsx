'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Timer, ChevronRight, X, Sparkles, AlertCircle } from 'lucide-react';

interface XPEvent {
  id: string;
  event_name: string;
  multiplier: number;
  ends_at: string;
}

export const XPBoosterBanner = () => {
  const [activeEvent, setActiveEvent] = useState<XPEvent | null>(null);
  const [timeLeft, setTimeLeft] = useState('');
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const fetchEvent = async () => {
      const res = await fetch('/api/xp');
      const data = await res.json();
      if (data.event) setActiveEvent(data.event);
    };
    fetchEvent();
  }, []);

  useEffect(() => {
    if (!activeEvent) return;

    const timer = setInterval(() => {
      const end = new Date(activeEvent.ends_at).getTime();
      const now = new Date().getTime();
      const diff = end - now;

      if (diff <= 0) {
        setActiveEvent(null);
        clearInterval(timer);
        return;
      }

      const h = Math.floor(diff / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);
      setTimeLeft(`${h}h ${m}m ${s}s`);
    }, 1000);

    return () => clearInterval(timer);
  }, [activeEvent]);

  if (!activeEvent || !isVisible) return null;

  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -100, opacity: 0 }}
      className="relative z-50 mb-6 group mx-2 sm:mx-0"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-rose-500 via-indigo-600 to-rose-500 rounded-3xl blur-md opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
      
      <div className="relative overflow-hidden bg-[#0f172a] border border-white/10 rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xl">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <motion.div
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="w-64 h-64 bg-rose-500 rounded-full blur-[80px]"
          />
        </div>

        <div className="flex items-center gap-4 relative z-10 w-full sm:w-auto">
          <div className="bg-gradient-to-br from-rose-500 to-indigo-600 p-3 rounded-2xl shadow-lg ring-4 ring-rose-500/20">
            <Zap className="w-6 h-6 text-white fill-current" />
          </div>
          
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black text-rose-400 uppercase tracking-[0.2em]">Live Event</span>
              <motion.div
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]"
              />
            </div>
            <h3 className="text-lg font-black text-white leading-tight">
              {activeEvent.event_name} <span className="text-rose-400">{activeEvent.multiplier}x XP Booster</span>
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="flex-1 sm:flex-none flex items-center gap-3 bg-white/5 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/10">
            <Timer className="w-5 h-5 text-indigo-400" />
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none mb-1">Ends In</span>
              <span className="text-lg font-black text-white tabular-nums tracking-tighter leading-none">{timeLeft}</span>
            </div>
          </div>

          <button
            onClick={() => setIsVisible(false)}
            className="p-3 text-slate-500 hover:text-white transition-colors hover:bg-white/5 rounded-xl border border-transparent hover:border-white/5"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
