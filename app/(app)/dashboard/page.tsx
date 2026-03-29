"use client";

import { useEffect } from 'react';
import { useUserStore } from '@/lib/store/useUserStore';
import { XPBar } from '@/components/gamification/XPBar';
import { FutureAvatar } from '@/components/avatar/FutureAvatar';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function DashboardPage() {
  const { profile, setProfile } = useUserStore();

  // Mock fetching profile
  useEffect(() => {
    if (!profile) {
      setProfile({
        id: '1',
        username: 'Alex99',
        age: 24,
        level: 3,
        xp: 1250,
        streak: 5,
        totalSaved: 42500,
        monthlyIncome: 65000,
        riskLevel: 'aggressive',
        avatarStage: 1
      });
    }
  }, [profile, setProfile]);

  if (!profile) return <div className="p-8 font-mono animate-pulse text-gold">Loading Player Data... ⚡</div>;

  return (
    <div className="p-4 sm:p-8 pt-8 md:pt-12 space-y-8 animate-in fade-in duration-700 relative">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 z-10 relative">
        <div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60 mb-2">
             Welcome Back, <span className="text-gold animate-pulse-glow">{profile.username}</span>
          </h1>
          <p className="text-muted tracking-wide max-w-xl">
             Your future is looking bright! You have maintained a <span className="text-coral font-bold flex items-center inline-flex">🔥 {profile.streak}-day streak</span>.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {/* Stats Cards */}
         <div className="col-span-1 lg:col-span-2 space-y-6">
            <XPBar />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="glass p-6 rounded-2xl border border-white/5 relative overflow-hidden group cursor-pointer"
                >
                    <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="flex justify-between mb-4 relative z-10">
                        <div className="w-12 h-12 rounded-xl bg-surface2 flex items-center justify-center text-2xl shadow-inner border border-white/10">💰</div>
                        <div className="text-right">
                           <p className="text-muted font-mono text-xs tracking-widest uppercase">Total Saved</p>
                           <h2 className="text-3xl font-bold text-white mt-1">₹{profile.totalSaved.toLocaleString()}</h2>
                        </div>
                    </div>
                    <div className="w-full bg-black/40 h-1.5 rounded-full overflow-hidden mt-6 shadow-inner">
                        <div className="h-full bg-gold w-[40%] shadow-[0_0_10px_rgba(245,184,61,0.8)]" />
                    </div>
                </motion.div>

                <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="glass p-6 rounded-2xl border border-white/5 relative overflow-hidden group cursor-pointer"
                >
                    <div className="absolute inset-0 bg-sky/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="flex justify-between mb-4 relative z-10">
                        <div className="w-12 h-12 rounded-xl bg-surface2 flex items-center justify-center text-2xl shadow-inner border border-white/10">🎯</div>
                        <div className="text-right">
                           <p className="text-muted font-mono text-xs tracking-widest uppercase">Quests Done</p>
                           <h2 className="text-3xl font-bold text-sky mt-1">12<span className="text-lg text-muted/60">/25</span></h2>
                        </div>
                    </div>
                    <Link href="/quests" className="text-xs text-sky font-bold hover:underline relative z-10">Go to Quests →</Link>
                </motion.div>
            </div>
         </div>

         <div className="col-span-1 flex justify-center">
            <FutureAvatar currentAge={profile.age} />
         </div>
      </div>
    </div>
  );
}
