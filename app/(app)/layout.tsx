"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { LayoutDashboard, Award, PiggyBank, Calculator, BookOpen, Trophy, MessageSquareText, LogOut } from 'lucide-react';
import { useUserStore } from '@/lib/store/useUserStore';

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/quests', label: 'Quests', icon: Award },
  { href: '/savings', label: 'Savings', icon: PiggyBank },
  { href: '/planner', label: 'Planner', icon: Calculator },
  { href: '/learn', label: 'Learn', icon: BookOpen },
  { href: '/leaderboard', label: 'Leaderboard', icon: Trophy },
  { href: '/chat', label: 'RetireBot', icon: MessageSquareText },
];

import { useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Toaster } from 'react-hot-toast';
import { LevelUpCinematic } from '@/components/LevelUpCinematic';
import { XPBoosterBanner } from '@/components/XPBoosterBanner';
import { StreakShield } from '@/components/StreakShield';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { profile, setProfile } = useUserStore();
  const supabase = createClient();

  useEffect(() => {
    const fetchProfile = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: existingProfile, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();

        if (existingProfile) {
          setProfile({
            id: existingProfile.id,
            username: existingProfile.username,
            age: existingProfile.age,
            level: existingProfile.level,
            xp: existingProfile.xp,
            streak: existingProfile.streak,
            totalSaved: existingProfile.total_saved || 0,
            monthlyIncome: existingProfile.monthly_income,
            riskLevel: existingProfile.risk_level,
            avatarStage: existingProfile.avatar_stage,
            streak_shield_active_until: existingProfile.streak_shield_active_until,
            weekly_xp: existingProfile.weekly_xp,
            last_spin_at: existingProfile.last_spin_at
          });
        } else {
          setMockProfile();
        }
      } else {
        setMockProfile();
      }
    };

    const setMockProfile = () => {
       setProfile({
          id: 'mock-player',
          username: 'Financial Player ⚡',
          age: 24,
          level: 3,
          xp: 450,
          streak: 5,
          totalSaved: 15000,
          monthlyIncome: 45000,
          riskLevel: 'moderate',
          avatarStage: 0
       });
    };

    if (!profile) fetchProfile();
  }, [profile, setProfile, supabase]);
  
  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = '/login';
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#0D1117] text-[#E6EDF3] relative overflow-hidden custom-scrollbar">
      <Toaster position="top-right" />
      <LevelUpCinematic />
      
      {/* Dynamic Background Effects */}
      <div className="absolute top-[-50%] left-[-10%] w-[80%] h-[120%] bg-emerald/5 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[80%] bg-purple/10 blur-[150px] pointer-events-none rounded-full" />

      {/* Sidebar Desktop */}
      <aside className="hidden md:flex flex-col w-64 glass-dark border-r border-[#ffffff10] h-screen sticky top-0 z-40 p-4">
        <Link href="/dashboard" className="flex items-center gap-3 px-2 mb-8 group">
          <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center text-black font-bold shadow-[0_0_15px_rgba(245,184,61,0.4)] group-hover:scale-105 transition-transform">
            ⚡
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">RetireQuest</h1>
            <div className="text-[10px] text-emerald font-mono uppercase tracking-wider">Early to wealth</div>
          </div>
        </Link>
        
        {profile && (
          <div className="mb-6 px-4 py-3 rounded-2xl bg-surface border border-border shadow-inner flex flex-col gap-3">
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple to-sky border-2 border-gold flex items-center justify-center text-sm">
                    👤
                </div>
                <div>
                    <p className="font-bold text-sm truncate w-24">{profile.username}</p>
                    <p className="text-xs text-gold font-mono tracking-widest text-shadow">Lvl {profile.level}</p>
                </div>
             </div>
             
             <div className="flex items-center justify-between mt-1 pt-2 border-t border-white/5">
                <div className="text-xs text-coral font-black flex items-center gap-1.5 px-2 py-1 bg-coral/10 rounded-lg">
                   🔥 <span className="text-sm">{profile.streak}</span>
                </div>
                <StreakShield />
             </div>
          </div>
        )}

        <nav className="flex-1 space-y-2">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.href} 
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all relative ${
                  isActive 
                    ? 'text-gold opacity-100 font-bold' 
                    : 'text-muted hover:text-white hover:bg-white/5 opacity-80 hover:opacity-100'
                }`}
              >
                {isActive && (
                  <motion.div 
                    layoutId="activeNavTab"
                    className="absolute inset-0 bg-gold/10 border border-gold/20 rounded-xl z-0 shadow-[inset_0_0_10px_rgba(245,184,61,0.1)]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <item.icon className={`w-5 h-5 z-10 ${isActive ? 'drop-shadow-[0_0_8px_rgba(245,184,61,0.8)]' : ''}`} />
                <span className="z-10 text-[15px]">{item.label}</span>
                {item.href === '/chat' && (
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-emerald shadow-[0_0_8px_rgba(34,201,123,0.8)] animate-pulse" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className="mt-auto pt-6 border-t border-white/5">
           <button 
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-muted hover:text-coral hover:bg-white/5 opacity-80 hover:opacity-100 transition-all group"
           >
              <LogOut className="w-5 h-5 group-hover:drop-shadow-[0_0_8px_rgba(255,95,87,0.5)]" />
              <span className="text-[15px] font-medium">Logout</span>
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 w-full min-h-screen overflow-x-hidden relative z-10">
        <div className="max-w-[1200px] mx-auto min-h-full pb-24 md:pb-8 p-4">
          <XPBoosterBanner />
          {children}
        </div>
      </main>

      {/* Mobile nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 glass border-t border-border z-50 px-2 sm:px-6 py-3 flex justify-between items-center pb-safe">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.href} 
                href={item.href}
                className={`flex flex-col items-center gap-1 p-2 rounded-xl relative ${
                  isActive ? 'text-gold' : 'text-muted'
                }`}
              >
                {isActive && (
                   <motion.div layoutId="mobileNav" className="absolute inset-0 bg-gold/10 rounded-xl" />
                )}
                <item.icon className={`w-6 h-6 z-10 ${isActive ? 'drop-shadow-[0_0_8px_rgba(245,184,61,0.8)]' : ''}`} />
                <span className="text-[10px] font-medium z-10">{item.label}</span>
                {item.href === '/chat' && !isActive && (
                  <span className="absolute right-2 top-2 w-1.5 h-1.5 rounded-full bg-emerald" />
                )}
              </Link>
            )
          })}
      </nav>
    </div>
  );
}
