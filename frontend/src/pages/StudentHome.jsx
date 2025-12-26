import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Home, 
  ShoppingCart, 
  Gamepad2, 
  Trophy,
  Coins,
  ArrowUpCircle
} from 'lucide-react';

const StudentHome = () => {
  const navigate = useNavigate();
  const [house, setHouse] = useState(null);
  const [stats, setStats] = useState({
    totalCoins: 0,
    houseLevel: 1,
    gamesPlayed: 0
  });

  useEffect(() => {
    fetchHouseData();
  }, []);

  const fetchHouseData = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/house/my-house', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      setHouse(data);
      setStats({
        totalCoins: data.coins,
        houseLevel: data.level,
        gamesPlayed: 0
      });
    } catch (error) {
      console.error('Xato:', error);
    }
  };

  const menuItems = [
    {
      title: 'Mening Uyim',
      description: `${stats.houseLevel} darajali uy, ${stats.totalCoins} coin`,
      icon: Home,
      color: 'bg-gradient-to-br from-blue-500 to-blue-600',
      route: '/student/house'
    },
    {
      title: 'Do\'kon',
      description: 'Mahsulotlar, mashinalar va aksessuarlar',
      icon: ShoppingCart,
      color: 'bg-gradient-to-br from-green-500 to-green-600',
      route: '/student/shop'
    },
    {
      title: 'YoYo O\'yini',
      description: 'Savollarga javob berib coin yutib oling',
      icon: Gamepad2,
      color: 'bg-gradient-to-br from-purple-500 to-purple-600',
      route: '/student/yoyo'
    },
    {
      title: 'Statistika',
      description: `${stats.gamesPlayed} ta o'yin o'ynalgan`,
      icon: Trophy,
      color: 'bg-gradient-to-br from-orange-500 to-orange-600',
      route: '/student/stats'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black p-6 text-white">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="gradient-card rounded-2xl shadow-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                Xush kelibsiz! 🎉
              </h1>
              <p className="text-gray-300">
                O'quvchi paneliga xush kelibsiz
              </p>
            </div>
            <div className="flex items-center space-x-2 bg-black/30 px-6 py-3 rounded-xl">
              <Coins className="w-8 h-8 text-yellow-400" />
              <div>
                <p className="text-sm text-gray-600">Jami coinlarim</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.totalCoins}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={() => navigate(item.route)}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
                <div className={`gradient-card p-8 text-white`}>
                  <item.icon className="w-16 h-16 mb-4 transform group-hover:scale-110 transition-transform duration-300" />
                  <h2 className="text-2xl font-bold mb-2">{item.title}</h2>
                  <p className="text-white/90">{item.description}</p>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
                </div>
            </button>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="max-w-7xl mx-auto mt-8">
        <div className="gradient-card rounded-2xl shadow-xl p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Tez Ko'rsatkichlar</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 gradient-card rounded-xl">
              <Home className="w-8 h-8 mx-auto mb-2 text-white" />
              <p className="text-2xl font-bold text-white">{stats.houseLevel}</p>
              <p className="text-sm text-gray-300">Uy darajasi</p>
            </div>
            <div className="text-center p-4 gradient-card rounded-xl">
              <Coins className="w-8 h-8 mx-auto mb-2 text-white" />
              <p className="text-2xl font-bold text-white">{stats.totalCoins}</p>
              <p className="text-sm text-gray-300">Coinlar</p>
            </div>
            <div className="text-center p-4 gradient-card rounded-xl">
              <Trophy className="w-8 h-8 mx-auto mb-2 text-white" />
              <p className="text-2xl font-bold text-white">{stats.gamesPlayed}</p>
              <p className="text-sm text-gray-300">O'yinlar</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentHome;
