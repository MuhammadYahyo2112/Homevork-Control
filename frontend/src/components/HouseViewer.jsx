import React, { useState, useEffect } from 'react';
import { X, RotateCw } from 'lucide-react';
import api from '../utils/api';

export default function HouseViewer({ house, room, onClose, onUpdated }) {
  const [side, setSide] = useState('front');
  const [selectedFurnitureIndex, setSelectedFurnitureIndex] = useState(null);

  useEffect(() => {
    setSelectedFurnitureIndex(null);
  }, [room]);

  const sides = ['front', 'right', 'back', 'left', 'top'];

  const handlePlaceAt = async (xPct, yPct) => {
    if (selectedFurnitureIndex === null) return;
    try {
      await api.put(`/house/room/${room.roomNumber}/furniture/${selectedFurnitureIndex}/move`, {
        position: { x: xPct, y: yPct, z: 0 }
      });
      const res = await api.get('/house/my-house');
      onUpdated(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleColorChange = async (payload) => {
    try {
      await api.put(`/house/room/${room.roomNumber}/color`, payload);
      const res = await api.get('/house/my-house');
      onUpdated(res.data);
    } catch (err) { console.error(err); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      <div className="relative w-full max-w-5xl bg-gradient-to-br from-black via-gray-900 to-black rounded-2xl p-6 border border-white/5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold">Xona {room.roomNumber} — 3D ko'rish</h3>
          <div className="flex items-center gap-2">
            <button onClick={() => setSide(s => { const i = sides.indexOf(s); return sides[(i+1)%sides.length]; })} className="px-3 py-2 bg-white/5 rounded-md">Rotate <RotateCw className="inline w-4 h-4 ml-1" /></button>
            <button onClick={onClose} className="px-3 py-2 bg-red-600 rounded-md flex items-center gap-2"><X /></button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-2">
            <div className="bg-black/40 rounded-xl p-4 h-96 relative overflow-hidden border border-white/10">
              <div className="absolute top-4 left-4 z-10">
                <div className="bg-white/5 px-3 py-1 rounded-md text-sm">Tomoni: {side}</div>
              </div>

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-full relative">
                  {room.furniture?.map((f, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedFurnitureIndex(idx)}
                      title={f.name}
                      className={`absolute transform -translate-x-1/2 -translate-y-1/2 p-2 rounded-md border ${selectedFurnitureIndex===idx ? 'border-yellow-400 bg-yellow-500/10' : 'border-white/10 bg-white/5'}`}
                      style={{ left: `${(f.position?.x || 50)}%`, top: `${(f.position?.y || 50)}%` }}
                    >
                      <div className="text-sm font-semibold text-white">{f.name}</div>
                    </button>
                  ))}

                  <div
                    className="absolute inset-0"
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const x = ((e.clientX - rect.left) / rect.width) * 100;
                      const y = ((e.clientY - rect.top) / rect.height) * 100;
                      handlePlaceAt(Math.round(x), Math.round(y));
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-white/5 rounded-xl p-4 mb-4">
              <p className="text-sm text-gray-300 mb-2">Mebellar</p>
              <div className="space-y-2 max-h-44 overflow-auto">
                {room.furniture?.map((f, i) => (
                  <div key={i} className={`p-2 rounded-md flex items-center justify-between ${selectedFurnitureIndex===i ? 'bg-yellow-500/10' : 'bg-white/5'}`}>
                    <div>
                      <div className="font-semibold">{f.name}</div>
                      <div className="text-xs text-gray-400">x:{f.position?.x || 50}% y:{f.position?.y || 50}%</div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <button onClick={() => setSelectedFurnitureIndex(i)} className="px-2 py-1 bg-black/70 rounded-md text-sm">Tanla</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/5 rounded-xl p-4 mb-4">
              <p className="text-sm font-semibold mb-2">Ranglarni o'zgartirish</p>
              <div className="grid grid-cols-1 gap-2">
                <input type="color" defaultValue={room.color || '#ffffff'} onChange={(e) => handleColorChange({ color: e.target.value })} />
                <input type="color" defaultValue={room.wallColor || '#ffffff'} onChange={(e) => handleColorChange({ wallColor: e.target.value })} />
                <input type="color" defaultValue={room.floorColor || '#ffffff'} onChange={(e) => handleColorChange({ floorColor: e.target.value })} />
              </div>
            </div>

            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-sm font-semibold mb-2">Joylashtirish</p>
              <p className="text-xs text-gray-400 mb-2">Mebelni ro'yxatdan tanlab, so'ng chap tomonda joyga bosing.</p>
              <p className="text-sm">Tanlangan: {selectedFurnitureIndex !== null ? room.furniture[selectedFurnitureIndex].name : 'Hech narsa'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
