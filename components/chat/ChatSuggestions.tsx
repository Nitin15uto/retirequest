"use client";

import { motion } from "framer-motion";

const SUGGESTIONS = [
  "💰 How much should I save monthly?",
  "📈 Explain SIP to me",
  "🧾 How to save tax in India?",
  "🔢 Calculate my retirement corpus",
  "🛡️ What is an emergency fund?",
  "📊 What is NIFTY 50?"
];

interface ChatSuggestionsProps {
  onSelect: (suggestion: string) => void;
}

export function ChatSuggestions({ onSelect }: ChatSuggestionsProps) {
  return (
    <div className="flex flex-wrap gap-2 p-4 justify-center">
      {SUGGESTIONS.map((suggestion, index) => (
        <motion.button
          key={suggestion}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          onClick={() => onSelect(suggestion)}
          className="bg-surface2 hover:bg-surface border border-border px-4 py-2 rounded-full text-sm font-medium transition-all text-text hover:text-gold shadow-md"
        >
          {suggestion}
        </motion.button>
      ))}
    </div>
  );
}
