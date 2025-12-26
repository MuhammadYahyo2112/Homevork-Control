import { useState } from 'react';
import ChatList from '../components/ChatList';
import ChatWindow from '../components/ChatWindow';

export default function ChatPage() {
  const [activeChat, setActiveChat] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white flex items-center justify-center p-6">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-3 gap-6 animate-scale-in">
        <div className="lg:col-span-1">
          <ChatList onSelect={setActiveChat} />
        </div>

        <div className="lg:col-span-2 gradient-card rounded-3xl overflow-hidden shadow-2xl">
          <ChatWindow chat={activeChat} />
        </div>
      </div>
    </div>
  );
}
