"use client";

import { motion } from 'framer-motion';
import { BookOpen, CheckCircle, Lock } from 'lucide-react';

const ARTICLES = [
  { id: 1, title: 'Mutual Funds 101', category: 'Investing', time: '5 min', xp: 50, locked: false, completed: true },
  { id: 2, title: 'Power of Compound Interest', category: 'Maths', time: '3 min', xp: 75, locked: false, completed: false },
  { id: 3, title: '80C & Tax Deductions', category: 'Taxes', time: '7 min', xp: 100, locked: false, completed: false },
  { id: 4, title: 'Picking The Right Health Cover', category: 'Insurance', time: '10 min', xp: 150, locked: true, completed: false },
];

export default function LearnPage() {
  return (
    <div className="p-4 sm:p-8 space-y-8 max-w-5xl mx-auto animate-in fade-in duration-500 pb-24">
      <div className="flex flex-col gap-2">
         <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple to-sky">
            Academy 🧠
         </h1>
         <p className="text-muted max-w-xl">
            Read bite-sized articles wrapped in engaging Gen-Z language to earn XP and conquer the financial world.
         </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
         {ARTICLES.map((article, i) => (
            <motion.div 
               whileHover={!article.locked ? { scale: 1.02 } : { scale: 1 }}
               key={article.id} 
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ delay: i * 0.1 }}
               className={`glass p-6 rounded-[1.5rem] border relative overflow-hidden flex flex-col justify-between h-48 group ${article.completed ? 'border-sky/50 bg-sky/5' : article.locked ? 'border-white/5 opacity-50 grayscale' : 'border-white/10 hover:border-sky/30 cursor-pointer'}`}
            >
               {article.completed && <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-sky/20 to-transparent z-0" />}

               <div className="flex justify-between items-start z-10 relative">
                  <div>
                     <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-sky mb-2 block">
                        {article.category}
                     </span>
                     <h3 className="font-bold text-lg text-white group-hover:text-sky transition-colors">{article.title}</h3>
                  </div>
                  {article.locked ? (
                     <div className="w-8 h-8 rounded-full bg-surface2 flex items-center justify-center text-muted">
                        <Lock className="w-4 h-4" />
                     </div>
                  ) : article.completed ? (
                     <div className="w-8 h-8 rounded-full bg-sky/20 text-sky flex items-center justify-center shadow-inner">
                        <CheckCircle className="w-5 h-5" />
                     </div>
                  ) : (
                     <div className="w-8 h-8 rounded-full bg-surface2 flex items-center justify-center text-white">
                        <BookOpen className="w-4 h-4" />
                     </div>
                  )}
               </div>

               <div className="flex justify-between items-end z-10 relative mt-4">
                  <div className="text-xs text-muted font-bold flex items-center gap-1">
                     <span className="w-2 h-2 rounded-full bg-emerald animate-pulse" /> {article.time} read
                  </div>
                  <div className="px-3 py-1 rounded-lg bg-surface2 border border-white/5 font-mono text-xs font-bold text-gold shadow-inner">
                     +{article.xp} XP
                  </div>
               </div>
            </motion.div>
         ))}
      </div>
    </div>
  );
}
