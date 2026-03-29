'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Users, Trophy, Award, Crown, Loader2 } from 'lucide-react';
import { useUserStore } from '@/lib/store/useUserStore';
import { LeaderboardTable } from '@/components/LeaderboardTable';
import { createBrowserClient } from '@supabase/ssr';

export default function LeaderboardPage() {
  const { profile } = useUserStore();
  const [tab, setTab] = useState<'global' | 'friends'>('global');
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Initialize browser client for real-time
  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const fetchData = async () => {
    setLoading(true);
    try {
      if (tab === 'global') {
        const { data: globalData, error } = await supabase
          .from('profiles')
          .select('id, username, level, weekly_xp')
          .order('weekly_xp', { ascending: false })
          .limit(100);
        if (!error) setData(globalData || []);
      } else {
        // Simple friends implementation - could be more robust
        const { data: followed, error: followError } = await supabase
          .from('follows')
          .select('following_id')
          .eq('follower_id', profile?.id);
        
        const followingIds = followed?.map(f => f.following_id) || [];
        if (profile?.id) followingIds.push(profile.id);
        
        const { data: friendsData, error } = await supabase
          .from('profiles')
          .select('id, username, level, weekly_xp')
          .in('id', followingIds)
          .order('weekly_xp', { ascending: false });
        if (!error) setData(friendsData || []);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();

    // Subscribe to realtime changes in weekly_xp
    const subscription = supabase
      .channel('weekly-xp-changes')
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'profiles' },
        () => fetchData()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }, [tab, profile?.id]);

  return (
    <div className="min-h-screen text-white p-4 sm:p-8 pb-24">
      <header className="mb-8 pt-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center text-center space-y-2 mb-8"
        >
          <div className="bg-indigo-600/20 p-4 rounded-3xl border border-indigo-500/20 shadow-[0_0_20px_rgba(79,70,229,0.3)] mb-4">
            <Trophy className="w-10 h-10 text-indigo-400 drop-shadow-[0_0_8px_rgba(129,140,248,0.5)]" />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-indigo-200 to-indigo-400 bg-clip-text text-transparent">
            Hall of Fame
          </h1>
          <p className="text-slate-400 font-medium">Resetting in <span className="text-gold font-bold">4 days, 6 hours</span></p>
        </motion.div>

        <div className="flex p-1.5 bg-slate-900/80 backdrop-blur-md rounded-2xl border border-slate-800 shadow-xl max-w-sm mx-auto">
          <button
            onClick={() => setTab('global')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold transition-all duration-500 ${
              tab === 'global' 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' 
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <Globe className="w-4 h-4" /> Global
          </button>
          <button
            onClick={() => setTab('friends')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold transition-all duration-500 ${
              tab === 'friends' 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' 
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <Users className="w-4 h-4" /> Friends
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto overflow-hidden">
        <div className="relative">
          {loading && (
            <div className="absolute inset-0 flex items-start justify-center pt-24 z-10 bg-[#0f172a]/20 backdrop-blur-[2px]">
              <Loader2 className="w-10 h-10 text-indigo-500 animate-spin" />
            </div>
          )}
          
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <LeaderboardTable 
                data={data} 
                currentUserId={profile?.id} 
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 w-full max-w-sm px-6">
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
          className="bg-indigo-600 p-4 rounded-2xl shadow-2xl flex items-center justify-between border border-indigo-400/30"
        >
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-xl">
              <Crown className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-[10px] text-indigo-200 font-bold uppercase tracking-widest">Your Weekly Rank</p>
              <p className="font-extrabold text-white text-lg">Top 12%</p>
            </div>
          </div>
          <div className="bg-white text-indigo-600 px-4 py-1.5 rounded-lg font-bold text-sm">
            Keep Going!
          </div>
        </motion.div>
      </div>
    </div>
  );
}
