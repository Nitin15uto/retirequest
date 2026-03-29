import { ChatWindow } from '@/components/chat/ChatWindow';

export const metadata = {
  title: 'RetireBot ⚡ | RetireQuest',
  description: 'AI Financial Coach',
};

export default function ChatPage() {
  return (
    <div className="h-[calc(100vh-80px)] overflow-hidden w-full flex items-center justify-center p-4">
      <ChatWindow />
    </div>
  );
}
