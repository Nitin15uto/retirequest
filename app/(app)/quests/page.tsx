"use client";

import { motion } from 'framer-motion';
import { QuestCard } from '@/components/gamification/QuestCard';

// Mock data matching the SQL seed
const QUESTS = [
  { id: '1', name: 'Emergency Fund Hero', description: 'Save 1 month salary in liquid fund', xp_reward: 100, category: 'savings', icon: '🛡️', progress: 50000, total: 65000, completed: false },
  { id: '2', name: 'Financial Basics 101', description: 'Read 3 articles on mutual funds', xp_reward: 50, category: 'literacy', icon: '📚', progress: 3, total: 3, completed: true },
  { id: '3', name: 'SIP Starter', description: 'Log your first SIP of ₹500+', xp_reward: 150, category: 'investing', icon: '🏦', progress: 0, total: 1, completed: false },
  { id: '4', name: 'Market Watcher', description: 'Track NIFTY 50 for 7 days', xp_reward: 75, category: 'literacy', icon: '📊', progress: 4, total: 7, completed: false },
  { id: '5', name: 'Consistency King', description: 'Log savings for 30 days straight', xp_reward: 300, category: 'savings', icon: '🏆', progress: 5, total: 30, completed: false },
  { id: '6', name: 'Chat Apprentice', description: 'Send 10 messages to RetireBot', xp_reward: 50, category: 'chat', icon: '🤖', progress: 10, total: 10, completed: true },
];

export default function QuestsPage() {
  const activeQuests = QUESTS.filter(q => !q.completed);
  const completedQuests = QUESTS.filter(q => q.completed);

  return (
    <div className="p-4 sm:p-8 space-y-8 max-w-5xl mx-auto animate-in fade-in duration-500 pb-24">
      <div className="flex flex-col gap-2">
         <h1 className="text-4xl font-bold bg-clip-text text-transparent gold-gradient">
            Quest Log 📜
         </h1>
         <p className="text-muted max-w-xl">
            Complete quests to earn XP, level up, and unlock better financial habits.
         </p>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-3">
           <span className="w-8 h-8 rounded-lg bg-emerald/20 text-emerald flex items-center justify-center text-sm shadow-inner shadow-emerald/40 border border-emerald/20">🗡️</span> 
           Active Quests
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {activeQuests.map((quest, i) => (
             <motion.div key={quest.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}>
                <QuestCard quest={quest} />
             </motion.div>
           ))}
        </div>
      </div>

      <div className="space-y-6 mt-12">
        <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-3 opacity-80">
           <span className="w-8 h-8 rounded-lg bg-surface2 text-muted flex items-center justify-center text-sm shadow-inner">✅</span> 
           Completed
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 opacity-80">
           {completedQuests.map((quest) => (
             <QuestCard key={quest.id} quest={quest} />
           ))}
        </div>
      </div>
    </div>
  );
}
