"use client";

import { motion } from "framer-motion";
import { Message } from "@/lib/store/useChatStore";

export function ChatMessage({ message }: { message: Message }) {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`flex flex-col mb-4 ${isUser ? "items-end" : "items-start"}`}
    >
      <div 
        className={`max-w-[80%] rounded-2xl px-5 py-3 ${
          isUser 
            ? "gold-gradient text-black font-semibold shadow-lg shadow-gold/20" 
            : "glass shadow-md shadow-black/40 text-[#E6EDF3]"
        }`}
      >
        {!isUser && (
          <div className="flex items-center gap-2 mb-2 font-bold text-sky text-sm">
            🤖⚡ RetireBot
          </div>
        )}
        
        <div className="whitespace-pre-wrap leading-relaxed text-[15px]">
          {message.content}
        </div>
      </div>
      
      {!isUser && message.badge && (
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0, transition: { delay: 0.2 } }}
          className="mt-2 text-xs font-mono font-bold text-emerald flex items-center gap-1"
        >
          <span>🎯 +{message.xpAwarded} XP: {message.badge}</span>
        </motion.div>
      )}
    </motion.div>
  );
}
