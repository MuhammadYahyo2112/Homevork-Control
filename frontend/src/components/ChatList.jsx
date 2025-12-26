import { useEffect, useState } from 'react';
import api from '../utils/api';

export default function ChatList({ onSelect }) {
  const [chats, setChats] = useState([]);
  const [query, setQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    fetchChats();
  }, []);

  const fetchChats = async () => {
    try {
      const res = await api.get('/chat');
      setChats(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSearch = async (q) => {
    setQuery(q);
    if (!q) {
      setSearchResults([]);
      return;
    }
    try {
      const res = await api.get('/chat/search-users', { params: { q } });
      setSearchResults(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const startPrivateChat = async (user) => {
    try {
      const res = await api.post('/chat/create', { memberIds: [user._id], isGroup: false });
      onSelect(res.data);
      fetchChats();
      setQuery('');
      setSearchResults([]);
    } catch (err) { console.error(err); }
  };

  return (
    <div className="w-full max-w-sm gradient-card p-4 text-white">
      <div className="mb-4">
        <input
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Ism yoki Familiya qidirish"
          className="w-full px-3 py-2 rounded-md bg-white/6 border border-white/10 placeholder:text-white/60 text-white"
        />
        {searchResults.length > 0 && (
          <div className="mt-2 space-y-2 max-h-48 overflow-auto">
            {searchResults.map(u => (
              <button key={u._id} onClick={() => startPrivateChat(u)} className="w-full text-left p-2 rounded-md hover:bg-white/8 text-white">
                <div className="font-semibold">{u.fullName}</div>
                <div className="text-xs text-white/70">{u.username} · {u.role}</div>
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        <h4 className="text-sm text-white/80 mb-2">Suhbatlar</h4>
        <div className="space-y-2 max-h-[60vh] overflow-auto gradient-scrollbar pr-2">
          {chats.map(chat => (
            <button key={chat._id} onClick={() => onSelect(chat)} className="w-full text-left p-3 rounded-md hover:bg-white/6 text-white transition-colors">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">{chat.isGroup ? chat.name || 'Guruh' : chat.members.map(m => m.fullName).join(', ')}</div>
                  <div className="text-xs text-white/70">{chat.lastMessage ? chat.lastMessage.content.slice(0,40) : 'Hozircha xabar yo\'q'}</div>
                </div>
                <div className="text-xs text-white/60">{chat.unreadCount > 0 ? <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs">{chat.unreadCount}</span> : null}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
