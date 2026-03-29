"use client";

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles } from 'lucide-react';
import { useChatStore } from '@/lib/store/useChatStore';
import { useUserStore } from '@/lib/store/useUserStore';
import { ChatMessage } from './ChatMessage';
import { ChatSuggestions } from './ChatSuggestions';
import { ChatXPPopup } from './ChatXPPopup';

export function ChatWindow() {
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const { messages, sendMessage, isStreaming, streamingText, todayXP } = useChatStore();
  const { profile } = useUserStore();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, streamingText]);

  const handleSend = () => {
    if (!input.trim() || isStreaming) return;
    sendMessage(input.trim(), profile || { id: 'guest', username: 'Guest', age: 24, level: 1, xp: 0, streak: 0, totalSaved: 0, monthlyIncome: 0, riskLevel: 'unknown', avatarStage: 0 });
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Safe cast for math
  const xpProgress = Math.min((todayXP / 100) * 100, 100);

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] max-w-4xl mx-auto w-full glass-dark rounded-3xl overflow-hidden border border-border shadow-2xl relative mt-4">
      {/* Top Banner */}
      <div className="bg-surface2/80 backdrop-blur-md p-4 border-b border-white/5 flex flex-col sm:flex-row items-center justify-between z-10 sticky top-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-black/40 flex items-center justify-center text-xl shadow-inner border border-white/5">
            🤖
          </div>
          <div>
            <h2 className="font-bold text-lg flex items-center gap-2">
              RetireBot <Sparkles className="w-4 h-4 text-gold" />
            </h2>
            <p className="text-xs text-emerald font-mono tracking-wide">AI FINANCIAL COACH ONLINE</p>
          </div>
        </div>

        <div className="mt-4 sm:mt-0 flex flex-col items-end">
          <div className="text-xs text-muted mb-1 font-mono">
            Chat XP Today: <span className="text-gold font-bold">{todayXP}</span> / 100
          </div>
          <div className="w-32 sm:w-48 h-2 bg-black/40 rounded-full overflow-hidden">
            <motion.div 
              className="h-full gold-gradient shadow-[0_0_10px_rgba(245,184,61,0.5)]"
              initial={{ width: 0 }}
              animate={{ width: `${xpProgress}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
          {todayXP >= 100 && (
            <motion.span 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="text-[10px] text-emerald mt-1 uppercase tracking-widest font-bold"
            >
              Bonus Reward Active 🎯
            </motion.span>
          )}
        </div>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 sm:p-6 pb-32 space-y-6 scroll-smooth custom-scrollbar"
      >
        {messages.length === 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center h-full text-center space-y-6"
          >
            <div className="text-6xl animate-float">🤖</div>
            <div>
              <h3 className="text-2xl font-bold bg-clip-text text-transparent gold-gradient mb-2">
                Hey {profile?.username || 'Player'}! Level {profile?.level || 1}
              </h3>
              <p className="text-muted max-w-md mx-auto">
                Ready to level up your finances? Ask me anything about investing, tax, or your next quest!
              </p>
            </div>
            <ChatSuggestions onSelect={(q) => {
               if (!isStreaming) sendMessage(q, profile || { id: 'guest', username: 'Guest', age: 24, level: 1, xp: 0, streak: 0, totalSaved: 0, monthlyIncome: 0, riskLevel: 'unknown', avatarStage: 0 });
            }} />
          </motion.div>
        )}

        {messages.map((m) => (
          <ChatMessage key={m.id} message={m} />
        ))}

        {isStreaming && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-start mb-4"
          >
            <div className="max-w-[80%] rounded-2xl px-5 py-3 glass shadow-md shadow-black/40 text-[#E6EDF3]">
              <div className="flex items-center gap-2 mb-2 font-bold text-sky text-sm">
                🤖⚡ RetireBot
              </div>
              <div className="whitespace-pre-wrap leading-relaxed text-[15px]">
                {streamingText || (
                  <div className="flex gap-1 items-center h-6">
                    <span className="w-2 h-2 rounded-full bg-gold animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 rounded-full bg-gold animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 rounded-full bg-gold animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Input Area */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background/90 to-transparent pb-6">
        <div className="max-w-3xl mx-auto flex items-end gap-3 glass p-2 rounded-[2rem] shadow-2xl">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask RetireBot a finance question..."
            disabled={isStreaming}
            className="flex-1 max-h-32 min-h-[44px] bg-transparent border-none resize-none px-4 py-3 focus:outline-none text-[15px] placeholder:text-muted disabled:opacity-50"
            rows={Math.min(4, input.split('\n').length || 1)}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isStreaming}
            className="w-12 h-12 rounded-full gold-gradient flex items-center justify-center text-background disabled:opacity-50 hover:scale-105 active:scale-95 transition-transform shrink-0"
          >
            <Send className="w-5 h-5 ml-1" />
          </button>
        </div>
        <div className="text-center text-[10px] text-muted/60 mt-2">
          Shift+Enter for newline. Responses are formulated for Gen Z learning.
        </div>
      </div>

      {/* Popups */}
      <ChatXPPopup />
    </div>
  );
}
