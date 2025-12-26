import React, { useState, useEffect } from 'react';
import {
  Home, ArrowUpCircle, Coins, ShoppingCart,
  Warehouse, Bed, TrendingUp, Clock,
  Eye, EyeOff
} from 'lucide-react';
import api from '../utils/api';
import HouseViewer from '../components/HouseViewer';

const House3DViewer = () => {
  const [house, setHouse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [show3D, setShow3D] = useState(false);
  const [shopCategory, setShopCategory] = useState('furniture');
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    fetchHouse();
  }, []);

  const fetchHouse = async () => {
    try {
      const res = await api.get('/house/my-house');
      setHouse(res.data);
      setSelectedRoom(res.data.rooms?.[0] || null);
    } catch {
      showNotification('Xatolik yuz berdi', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <div className="animate-spin h-16 w-16 border-4 border-white border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black text-white">

      {/* NOTIFICATION */}
      {notification && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-xl font-bold
          ${notification.type === 'success' ? 'bg-green-600' : 'bg-red-600'}`}>
          {notification.message}
        </div>
      )}

      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-white/5 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black flex gap-2 items-center">
              <Home /> Mening Uyim
            </h1>
            <p className="text-gray-300 text-sm">
              {house.roomCount} xona • {house.roomCount * 4} kv.m
            </p>
          </div>

          <div className="flex gap-3">
            <div className="bg-yellow-500 px-4 py-2 rounded-xl text-black font-bold flex gap-1 items-center">
              <Coins /> {house.coins}
            </div>
            <div className="bg-green-600 px-4 py-2 rounded-xl font-bold flex gap-1 items-center">
              <TrendingUp /> +{house.dailyCoinsRate}
            </div>
            <button
              onClick={() => setShow3D(true)}
              className="bg-purple-600 px-4 py-2 rounded-xl font-bold"
            >
              3D Ochish
            </button>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT – HOUSE */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-black">Uy Rejasi</h2>
            <button
              onClick={() => setShow3D(!show3D)}
              className="bg-white/10 px-4 py-2 rounded-xl flex gap-2"
            >
              {show3D ? <Eye /> : <EyeOff />}
              {show3D ? '3D' : '2D'}
            </button>
          </div>

          <div className="bg-white/5 rounded-2xl p-6 grid grid-cols-3 gap-3">
            {house.rooms.map(room => (
              <button
                key={room.roomNumber}
                onClick={() => setSelectedRoom(room)}
                className={`aspect-square rounded-xl border-2
                  ${selectedRoom?.roomNumber === room.roomNumber
                    ? 'border-yellow-400'
                    : 'border-white/20'}`}
              >
                <p className="font-bold">Xona {room.roomNumber}</p>
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT – SIDEBAR */}
        <div className="space-y-4">

          {selectedRoom && (
            <div className="bg-white/5 rounded-2xl p-4">
              <h3 className="font-bold flex gap-2 items-center">
                <Bed /> Xona {selectedRoom.roomNumber}
              </h3>
              <p className="text-sm text-gray-300">
                Mebel: {selectedRoom.furniture.length}
              </p>
            </div>
          )}

          <div className="bg-white/5 rounded-2xl p-4">
            <h3 className="font-bold flex gap-2 items-center">
              <ShoppingCart /> Do‘kon
            </h3>

            <div className="flex gap-2 mt-3">
              <button
                onClick={() => setShopCategory('furniture')}
                className={`flex-1 py-2 rounded-xl ${
                  shopCategory === 'furniture'
                    ? 'bg-white text-black'
                    : 'bg-white/10'
                }`}
              >
                Mebel
              </button>
              <button
                onClick={() => setShopCategory('cars')}
                className={`flex-1 py-2 rounded-xl ${
                  shopCategory === 'cars'
                    ? 'bg-white text-black'
                    : 'bg-white/10'
                }`}
              >
                Mashina
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* 3D MODAL */}
      {show3D && selectedRoom && (
        <HouseViewer
          house={house}
          room={selectedRoom}
          onClose={() => setShow3D(false)}
          onUpdated={fetchHouse}
        />
      )}
    </div>
  );
};

export default House3DViewer;
