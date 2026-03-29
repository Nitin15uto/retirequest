'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Sparkles, ShoppingBag, Check } from 'lucide-react';
import { useUserStore } from '@/lib/store/useUserStore';
import { toast } from 'react-hot-toast';

export const StreakShield = () => {
  const { profile, setProfile } = useUserStore();
  const [inventory, setInventory] = useState<any[]>([]);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchInventory = async () => {
    const res = await fetch('/api/inventory');
    const data = await res.json();
    if (!data.error) setInventory(data);
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const shieldItem = inventory.find(i => i.item_type === 'streak_shield');
  const shieldCount = shieldItem?.quantity || 0;
  const isShieldActive = profile?.streak_shield_active_until 
    ? new Date(profile.streak_shield_active_until) > new Date() 
    : false;

  const handlePurchase = async () => {
    setLoading(true);
    const res = await fetch('/api/inventory', {
      method: 'POST',
      body: JSON.stringify({ action: 'purchase', itemType: 'streak_shield', cost: 100 })
    });
    const data = await res.json();
    
    if (data.error) {
      toast.error(data.error);
    } else {
      toast.success('Shield Purchased! 🛡️');
      // Update local profile XP
      if (profile) setProfile({ ...profile, xp: profile.xp - 100 });
      fetchInventory();
    }
    setLoading(false);
  };

  const handleUse = async () => {
    setLoading(true);
    const res = await fetch('/api/inventory', {
      method: 'POST',
      body: JSON.stringify({ action: 'use', itemType: 'streak_shield' })
    });
    const data = await res.json();
    
    if (data.error) {
      toast.error(data.error);
    } else {
      toast.success('Streak Protected for 24h! 🔥');
      if (profile) setProfile({ ...profile, streak_shield_active_until: data.activeUntil });
      fetchInventory();
    }
    setLoading(false);
  };

  return (
    <div className="relative">
      <div 
        onClick={() => setIsPanelOpen(!isPanelOpen)}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-full cursor-pointer transition-all duration-300 ${
          isShieldActive 
            ? 'bg-gradient-to-r from-blue-500 to-indigo-600 shadow-[0_0_15px_rgba(59,130,246,0.5)]' 
            : 'bg-slate-800 hover:bg-slate-700'
        }`}
      >
        <Shield className={`w-5 h-5 ${isShieldActive ? 'text-white animate-pulse' : 'text-slate-400'}`} />
        <span className="text-sm font-bold text-white">{shieldCount}</span>
        {isShieldActive && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1"
          >
            <Sparkles className="w-4 h-4 text-yellow-400 fill-yellow-400" />
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {isPanelOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPanelOpen(false)}
              className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute right-0 mt-4 w-72 z-50 overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl"
            >
              <div className="p-4 bg-gradient-to-br from-indigo-900/50 to-slate-900">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Shield className="w-5 h-5 text-indigo-400" /> Inventory
                  </h3>
                  <div className="text-xs font-medium text-slate-400 px-2 py-1 bg-slate-800 rounded-lg">
                    {profile?.xp || 0} XP
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-bold text-white">Streak Shield</p>
                        <p className="text-xs text-slate-400">Protects your streak for 24h if you miss a day.</p>
                      </div>
                      <div className="bg-indigo-500/20 p-2 rounded-lg">
                        <Shield className="w-5 h-5 text-indigo-400" />
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mt-4">
                      <div className="text-sm text-slate-300">Owned: <span className="font-bold text-white">{shieldCount}</span></div>
                      
                      {isShieldActive ? (
                        <div className="flex items-center gap-1.5 text-blue-400 text-xs font-bold uppercase tracking-wider bg-blue-400/10 px-3 py-1.5 rounded-lg border border-blue-400/20">
                          <Check className="w-3 h-3" /> Active
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          <button
                            disabled={loading || profile?.xp! < 100}
                            onClick={handlePurchase}
                            className="bg-slate-700 hover:bg-slate-600 disabled:opacity-50 text-white p-2 rounded-lg transition-colors"
                          >
                            <ShoppingBag className="w-4 h-4" />
                          </button>
                          <button
                            disabled={loading || shieldCount <= 0}
                            onClick={handleUse}
                            className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg shadow-indigo-600/20 transition-all active:scale-95"
                          >
                            Use
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-slate-800">
                  <p className="text-[10px] text-center text-slate-500 uppercase tracking-widest font-bold">
                    Collect XP to buy more items!
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
