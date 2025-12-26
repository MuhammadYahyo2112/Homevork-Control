import React, { useState, useEffect } from 'react';
import { Home, ArrowUpCircle, Coins, Palette, Sofa, Monitor, Gamepad } from 'lucide-react';

const HousePage = () => {
  const [house, setHouse] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [selectedColor, setSelectedColor] = useState('#ffffff');
  const [cart, setCart] = useState([]);

  const furnitureItems = [
    { type: 'table', name: 'Stol', price: 50, icon: '🪑', dailyCoins: 3 },
    { type: 'chair', name: 'Stul', price: 25, icon: '🪑', dailyCoins: 3 },
    { type: 'computer', name: 'Kompyuter', price: 77, icon: '💻', dailyCoins: 3 },
    { type: 'playstation', name: 'PlayStation', price: 150, icon: '🎮', dailyCoins: 3 }
  ];

  const upgradeCosts = {
    1: 200, 2: 300, 3: 400, 4: 500, 5: 600,
    6: 700, 7: 800, 8: 900, 9: 1000, 10: 1100, 11: 1200
  };

  const dailyCoinsRates = {
    1: 2, 2: 4, 3: 6, 4: 8, 5: 10,
    6: 12, 7: 14, 8: 16, 9: 18, 10: 20, 11: 22, 12: 24
  };

  useEffect(() => {
    fetchHouse();
  }, []);

  const fetchHouse = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/house/my-house', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      setHouse(data);
      if (data.rooms.length > 0) {
        setSelectedRoom(data.rooms[0]);
      }
    } catch (error) {
      console.error('Xato:', error);
    }
  };

  const upgradeHouse = async () => {
    if (!house || house.level >= 12) return;
    
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/house/upgrade', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (response.ok) {
        fetchHouse();
        alert('Uy muvaffaqiyatli yangilandi!');
      } else {
        const data = await response.json();
        alert(data.error || 'Xatolik yuz berdi');
      }
    } catch (error) {
      console.error('Xato:', error);
      alert('Xatolik yuz berdi');
    }
  };

  const changeRoomColor = async (color) => {
    if (!selectedRoom) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(
        `http://localhost:5000/api/house/room/${selectedRoom.roomNumber}/color`,
        {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ color })
        }
      );

      if (response.ok) {
        fetchHouse();
        setShowColorPicker(false);
      }
    } catch (error) {
      console.error('Xato:', error);
    }
  };

  const addFurniture = async (furnitureType) => {
    if (!selectedRoom) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(
        `http://localhost:5000/api/house/room/${selectedRoom.roomNumber}/furniture`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            type: furnitureType,
            x: Math.random() * 200,
            y: Math.random() * 200
          })
        }
      );

      if (response.ok) {
        fetchHouse();
      }
    } catch (error) {
      console.error('Xato:', error);
    }
  };

  if (!house) {
    return <div className="flex items-center justify-center h-screen">Yuklanmoqda...</div>;
  }

  const colors = [
    '#ffffff', '#f3f4f6', '#fecaca', '#fed7aa', '#fef3c7',
    '#d9f99d', '#bbf7d0', '#a5f3fc', '#bfdbfe', '#ddd6fe',
    '#fbcfe8', '#fca5a5', '#fb923c', '#facc15', '#a3e635'
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                <Home className="w-8 h-8" />
                Mening Uyim
              </h1>
              <p className="text-gray-600 mt-1">
                {house.level} darajali uy • {house.rooms.length} xona
              </p>
            </div>
            <div className="flex gap-4">
              <div className="bg-yellow-100 px-6 py-3 rounded-xl">
                <p className="text-sm text-gray-600">Coinlarim</p>
                <p className="text-2xl font-bold text-yellow-600 flex items-center gap-1">
                  <Coins className="w-6 h-6" />
                  {house.coins}
                </p>
              </div>
              <div className="bg-blue-100 px-6 py-3 rounded-xl">
                <p className="text-sm text-gray-600">Kunlik daromad</p>
                <p className="text-2xl font-bold text-blue-600">
                  +{dailyCoinsRates[house.level]} coin
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Uy ko'rinishi */}
          <div className="col-span-2 bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4">Uy ko'rinishi</h2>
            
            {/* 3 qavatli uy */}
            <div className="space-y-2">
              {[3, 2, 1].map(floor => (
                <div key={floor} className="border-2 border-gray-300 rounded-lg p-4 bg-gray-50">
                  <p className="text-sm font-semibold text-gray-600 mb-2">{floor}-qavat</p>
                  <div className="grid grid-cols-4 gap-2">
                    {house.rooms
                      .filter(r => Math.ceil(r.roomNumber / 4) === floor)
                      .map(room => (
                        <button
                          key={room.roomNumber}
                          onClick={() => setSelectedRoom(room)}
                          className={`aspect-square rounded-lg border-2 transition-all ${
                            selectedRoom?.roomNumber === room.roomNumber
                              ? 'border-blue-500 ring-2 ring-blue-200'
                              : 'border-gray-300 hover:border-blue-300'
                          }`}
                          style={{ backgroundColor: room.color }}
                        >
                          <div className="h-full flex flex-col items-center justify-center p-2">
                            <p className="text-xs font-semibold">Xona {room.roomNumber}</p>
                            {room.furniture.map((f, i) => (
                              <span key={i} className="text-lg">
                                {furnitureItems.find(fi => fi.type === f.type)?.icon}
                              </span>
                            ))}
                          </div>
                        </button>
                      ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Upgrade button */}
            {house.level < 12 && (
              <button
                onClick={upgradeHouse}
                className="mt-4 w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 transition-all flex items-center justify-center gap-2"
              >
                <ArrowUpCircle className="w-5 h-5" />
                Uyni yangilash ({upgradeCosts[house.level]} coin)
              </button>
            )}
          </div>

          {/* Sozlamalar */}
          <div className="space-y-6">
            {/* Xona sozlamalari */}
            {selectedRoom && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold mb-4">Xona {selectedRoom.roomNumber}</h3>
                
                <button
                  onClick={() => setShowColorPicker(!showColorPicker)}
                  className="w-full bg-purple-500 text-white py-2 rounded-lg mb-4 hover:bg-purple-600 transition-all flex items-center justify-center gap-2"
                >
                  <Palette className="w-5 h-5" />
                  Rang o'zgartirish
                </button>

                {showColorPicker && (
                  <div className="grid grid-cols-5 gap-2 mb-4">
                    {colors.map(color => (
                      <button
                        key={color}
                        onClick={() => changeRoomColor(color)}
                        className="w-full aspect-square rounded-lg border-2 border-gray-300 hover:scale-110 transition-transform"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Mebel do'koni */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold mb-4">Mebel do'koni</h3>
              <div className="space-y-3">
                {furnitureItems.map(item => (
                  <button
                    key={item.type}
                    onClick={() => addFurniture(item.type)}
                    className="w-full bg-green-50 hover:bg-green-100 p-3 rounded-lg transition-all text-left"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{item.icon}</span>
                        <div>
                          <p className="font-semibold">{item.name}</p>
                          <p className="text-sm text-gray-600">+{item.dailyCoins} coin/kun</p>
                        </div>
                      </div>
                      <p className="text-green-600 font-bold">{item.price} coin</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HousePage;
