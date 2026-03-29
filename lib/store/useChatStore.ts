import { create } from 'zustand';
import { Profile } from './useUserStore';

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  xpAwarded?: number;
  badge?: string;
}

export interface XPEvent {
  xp: number;
  reason: string;
  badge: string;
  bonus: boolean;
}

interface ChatStore {
  messages: Message[];
  isStreaming: boolean;
  streamingText: string;
  todayXP: number;
  xpEvents: XPEvent[];
  showXPPopup: boolean;
  currentXPEvent: XPEvent | null;

  sendMessage: (content: string, userProfile: Profile) => Promise<void>;
  addXPEvent: (event: XPEvent) => void;
  clearXPPopup: () => void;
  loadHistory: (userId: string) => Promise<void>;
}

export const useChatStore = create<ChatStore>((set, get) => ({
  messages: [],
  isStreaming: false,
  streamingText: '',
  todayXP: 0,
  xpEvents: [],
  showXPPopup: false,
  currentXPEvent: null,

  sendMessage: async (content: string, userProfile: Profile) => {
    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      timestamp: new Date()
    };

    set((state) => ({ 
      messages: [...state.messages, userMsg],
      isStreaming: true,
      streamingText: ''
    }));

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: get().messages.map(m => ({ role: m.role, content: m.content })),
          userProfile
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Server error');
      }

      if (!response.body) throw new Error('No response body');
      
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let fullText = '';
      let chatXPData = null;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        const chunk = decoder.decode(value, { stream: true });
        
        // Handle XP marker
        if (chunk.includes('__XP__')) {
          const parts = chunk.split('__XP__');
          if (parts[0]) fullText += parts[0];
          if (parts[1]) {
            try { chatXPData = JSON.parse(parts[1]); } catch(e) {}
          }
          if (parts[2]) fullText += parts[2];
        } else {
          fullText += chunk;
        }

        set({ streamingText: fullText.replace(/<xp_data>[\s\S]*?<\/xp_data>/g, '') });
      }

      set((state) => {
        const finalText = fullText.replace(/<xp_data>[\s\S]*?<\/xp_data>/g, '');
        const newMsg: Message = {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: finalText.trim(),
          timestamp: new Date(),
          xpAwarded: chatXPData?.xp_award,
          badge: chatXPData?.badge
        };

        return {
          messages: [...state.messages, newMsg],
          isStreaming: false,
          streamingText: '',
          todayXP: state.todayXP + (chatXPData?.xp_award || 0)
        };
      });

      if (chatXPData) {
        get().addXPEvent({
          xp: chatXPData.xp_award,
          reason: chatXPData.reason,
          badge: chatXPData.badge,
          bonus: chatXPData.bonus
        });
      }
      
    } catch (error: any) {
      console.error('Chat error:', error);
      set((state) => ({
        messages: [
          ...state.messages,
          {
            id: crypto.randomUUID(),
            role: 'system',
            content: `⚠️ Error: ${error.message || 'RetireBot is currently having trouble connecting.'}`,
            timestamp: new Date()
          }
        ],
        isStreaming: false 
      }));
    }
  },

  addXPEvent: (event) => set((state) => ({
    xpEvents: [...state.xpEvents, event],
    currentXPEvent: event,
    showXPPopup: true
  })),

  clearXPPopup: () => set({ showXPPopup: false, currentXPEvent: null }),

  loadHistory: async (userId: string) => {
    // Mock for now or implement Supabase fetch
    set({ messages: [] });
  }
}));
