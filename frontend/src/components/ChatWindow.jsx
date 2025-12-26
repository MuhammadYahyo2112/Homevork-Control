import { useEffect, useState, useRef } from 'react';
import api from '../utils/api';
import { Trash2 } from 'lucide-react';

export default function ChatWindow({ chat }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const scrollRef = useRef();

  const currentUser = (() => {
    try { return JSON.parse(localStorage.getItem('user') || 'null'); } catch { return null; }
  })();
  const myId = currentUser?.id || currentUser?._id || null;

  useEffect(() => {
    if (chat) fetchMessages();
  }, [chat]);

  const fetchMessages = async () => {
    try {
      const res = await api.get(`/chat/${chat._id}/messages`);
      setMessages(res.data || []);
      setTimeout(() => scrollRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
    } catch (err) { console.error(err); }
  };

  const sendMessage = async () => {
    if (!text.trim()) return;
    try {
      await api.post(`/chat/${chat._id}/message`, { content: text });
      setText('');
      fetchMessages();
    } catch (err) { console.error(err); }
  };

  const deleteMessage = async (msgId, scope = 'me') => {
    try {
      await api.delete(`/chat/${chat._id}/message/${msgId}`, { params: { scope } });
      fetchMessages();
    } catch (err) { console.error(err); }
  };

  if (!chat) return (
    <div className="flex-1 p-12 flex items-center justify-center text-white/70">Suhbatni tanlang</div>
  );

  return (
    <div className="flex-1 flex flex-col min-h-[60vh]">
      <div className="p-4 border-b border-white/10 bg-transparent flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold">{chat.isGroup ? chat.name || 'Guruh' : chat.members.map(m => m.fullName).join(', ')}</h3>
          <div className="text-xs text-white/70">A'zolar: {chat.members.length}</div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-6 space-y-4 bg-transparent gradient-scrollbar">
        {messages.map(m => {
          const isMe = m.sender?._id === myId || m.sender?.id === myId;
          return (
            <div key={m._id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[75%] p-3 rounded-2xl ${isMe ? 'bg-indigo-600 text-white' : 'bg-white/6 text-white'} shadow-sm`}> 
                <div className="text-xs font-semibold text-white/90 mb-1">{m.sender?.fullName || 'Foydalanuvchi'}</div>
                <div className="whitespace-pre-wrap">{m.content}</div>
                <div className="mt-2 flex items-center gap-2 text-xs text-white/60 justify-end">
                  <button onClick={() => deleteMessage(m._id, 'me')} className="hover:text-white/90">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
        <div ref={scrollRef} />
      </div>

      <div className="p-4 border-t border-white/10 bg-transparent flex gap-3 items-center">
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Xabar yuborish..." className="flex-1 bg-white/6 border border-white/10 px-4 py-3 rounded-2xl text-white placeholder:text-white/60" />
        <button onClick={sendMessage} className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-5 py-3 rounded-2xl font-semibold">Yuborish</button>
      </div>
    </div>
  );
}
