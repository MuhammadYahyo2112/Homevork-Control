import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../utils/api';
import { 
  ShoppingCart, Home, Car, Monitor, Armchair, 
  ArrowLeft, X, Coins, Check, Package
} from 'lucide-react';

export default function ShopPage() {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  
  const [activeTab, setActiveTab] = useState('house');
  const [houseData, setHouseData] = useState(null);
  const [shopItems, setShopItems] = useState([]);
  const [ownedCars, setOwnedCars] = useState([]);
  const [catalog, setCatalog] = useState({ furniture: [], houses: [], cars: [] });
  const [userCoins, setUserCoins] = useState(0);
  const [loading, setLoading] = useState(true);

  // catalog will be loaded from backend: { furniture, houses, cars }

  const fallbackHousePrices = {
    1: { price: 0, dailyCoins: 2, name: "1 Xonali uy" },
    2: { price: 200, dailyCoins: 4, name: "2 Xonali uy" },
    3: { price: 300, dailyCoins: 6, name: "3 Xonali uy" },
    4: { price: 450, dailyCoins: 12, name: "4 Xonali uy" },
    5: { price: 650, dailyCoins: 18, name: "5 Xonali uy" },
    6: { price: 900, dailyCoins: 30, name: "6 Xonali uy" },
    7: { price: 1200, dailyCoins: 45, name: "7 Xonali uy" },
    8: { price: 1600, dailyCoins: 60, name: "8 Xonali uy" },
    9: { price: 2100, dailyCoins: 90, name: "9 Xonali uy" },
    10: { price: 2700, dailyCoins: 120, name: "10 Xonali uy" },
    11: { price: 3400, dailyCoins: 180, name: "11 Xonali uy" },
    12: { price: 4200, dailyCoins: 240, name: "12 Xonali uy (MAX)" }
  };

  const housePrices = (catalog.houses && catalog.houses.length)
    ? Object.fromEntries(catalog.houses.map(h => [h.rooms, { price: h.price, dailyCoins: h.dailyCoins, name: h.name }]))
    : fallbackHousePrices;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      // house endpoint returns full house
      const [houseRes, itemsRes, carsRes, carsCatalogRes, userRes] = await Promise.all([
        api.get('/house').catch(() => ({ data: null })),
        api.get('/shop/items').catch(() => ({ data: [] })),
        api.get('/cars').catch(() => ({ data: [] })),
        api.get('/cars/catalog').catch(() => ({ data: [] })),
        api.get('/users/me').catch(() => ({ data: { coins: 0 } }))
      ]);

      setHouseData(houseRes.data);
      // /shop/items returns { furniture, houses, cars }
      if (itemsRes.data) {
        // if backend returns object, map appropriately
        if (itemsRes.data.furniture || itemsRes.data.houses || itemsRes.data.cars) {
          setCatalog(itemsRes.data);
          setShopItems(itemsRes.data.furniture || []);
        } else {
          setCatalog({ furniture: itemsRes.data || [], houses: [], cars: [] });
          setShopItems(itemsRes.data || []);
        }
      }
      setOwnedCars(carsRes.data || []);
      // cars catalog used for displaying available cars
      // merge with static carsData if needed
      if (carsCatalogRes.data && Array.isArray(carsCatalogRes.data)) {
        // replace local carsData with server catalog
        // (we'll keep carsData as fallback)
        // set local variable via ref: not needed here
      }

      setUserCoins(userRes.data.coins || user?.coins || 0);
    } catch (error) {
      console.error('Xato:', error);
    } finally {
      setLoading(false);
    }
  };

  const upgradeHouse = async (targetRooms) => {
    const currentRooms = houseData?.rooms || houseData?.roomCount || 1;
    if (targetRooms <= currentRooms) {
      alert('Siz allaqachon bu yoki undan yuqori darajadagi uyga egasiz!');
      return;
    }

    const price = housePrices[targetRooms].price;
    if (price > userCoins) {
      alert('Sizda yetarli coin yo\'q!');
      return;
    }

    try {
      const res = await api.post('/house/upgrade', { rooms: targetRooms });
      alert(res.data?.message || `Uyingiz ${targetRooms} xonali qilindi!`);
      fetchData();
    } catch (error) {
      console.error('Xato:', error);
      alert(error.response?.data?.error || 'Xatolik yuz berdi!');
    }
  };

  const buyCar = async (car) => {
    if (car.price > userCoins) {
      alert('Sizda yetarli coin yo\'q!');
      return;
    }

    if (ownedCars.some(c => c.carId === car.id)) {
      alert('Sizda bu mashina allaqachon bor!');
      return;
    }

    try {
      const res = await api.post('/cars/buy', {
        carId: car.id,
        color: car.colors[0]
      });
      alert(res.data?.message || `${car.name} sotib olindi!`);
      // update coins and house data
      fetchData();
    } catch (error) {
      console.error('Xato:', error);
      alert(error.response?.data?.error || 'Xatolik yuz berdi!');
    }
  };

  const buyItem = async (item) => {
    if (item.price > userCoins) {
      alert('Sizda yetarli coin yo\'q!');
      return;
    }

    try {
      const res = await api.post('/shop/buy', {
        itemId: item.id,
        quantity: 1
      });
      alert(res.data?.message || `${item.name} sotib olindi!`);
      fetchData();
    } catch (error) {
      console.error('Xato:', error);
      alert(error.response?.data?.message || 'Xatolik yuz berdi!');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </div>
    );
  }

  const carsList = catalog.cars || [];
  const furnitureList = (catalog.furniture || []).filter(i => i.category !== 'electronics');
  const electronicsList = (catalog.furniture || []).filter(i => i.category === 'electronics');

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">
      {/* Header */}
      <header className="bg-black text-white shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/student/house')}
                className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h1 className="text-xl font-bold">Do'kon</h1>
            </div>
            
            <div className="flex items-center space-x-2 bg-gradient-to-r from-yellow-500 to-yellow-600 px-4 py-2 rounded-lg">
              <Coins className="w-5 h-5" />
              <span className="font-bold text-lg">{userCoins.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-transparent border-b border-white/10 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1 overflow-x-auto">
            {[
              { id: 'house', name: 'Uy', icon: Home },
              { id: 'cars', name: 'Mashinalar', icon: Car },
              { id: 'furniture', name: 'Mebel', icon: Armchair },
              { id: 'electronics', name: 'Texnika', icon: Monitor }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-3 border-b-2 transition-all ${
                  activeTab === tab.id
                    ? 'border-red-600 text-red-600 bg-red-50'
                    : 'border-transparent text-gray-400 hover:text-gray-200'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span className="font-medium whitespace-nowrap">{tab.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Uylar */}
        {activeTab === 'house' && (
          <div className="space-y-6">
            <div className="gradient-card text-white rounded-xl p-6 shadow-lg">
              <h2 className="text-2xl font-bold mb-2">Sizning uyingiz</h2>
              <p className="text-blue-100 mb-4">
                Hozirgi: {housePrices[houseData?.rooms || 1].name}
              </p>
              <div className="flex items-center space-x-2 text-sm">
                <Coins className="w-4 h-4" />
                <span>Kunlik daromad: {housePrices[houseData?.rooms || 1].dailyCoins} coin</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Object.entries(housePrices).map(([rooms, info]) => {
                const isOwned = parseInt(rooms) <= (houseData?.rooms || 1);
                const canAfford = info.price <= userCoins;
                
                return (
                  <div
                      key={rooms}
                      className={`gradient-card rounded-xl shadow-lg overflow-hidden transition-all hover:shadow-xl ${
                        isOwned ? 'ring-2 ring-green-500' : ''
                      }`}
                    >
                      <div className="aspect-video bg-black/20 relative flex items-center justify-center">
                        <Home className="w-20 h-20 text-white/60" />
                      {isOwned && (
                        <div className="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
                          <Check className="w-3 h-3" />
                          <span>Sizniki</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="p-4">
                      <h3 className="text-lg font-bold text-white mb-3">{info.name}</h3>
                      
                      <div className="space-y-2 text-sm mb-4">
                        <div className="flex justify-between">
                          <span className="text-gray-300">Narxi:</span>
                          <span className="font-bold">{info.price.toLocaleString()} coin</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Kunlik:</span>
                          <span className="font-bold text-green-400">+{info.dailyCoins} coin</span>
                        </div>
                      </div>
                      
                      {!isOwned ? (
                        <button
                          onClick={() => upgradeHouse(parseInt(rooms))}
                          disabled={!canAfford}
                          className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
                            canAfford
                              ? 'bg-black text-white hover:bg-gray-800'
                              : 'bg-black/20 text-gray-400 cursor-not-allowed'
                          }`}
                        >
                          {canAfford ? 'Sotib olish' : 'Coin yetarli emas'}
                        </button>
                      ) : (
                        <div className="text-center py-2 text-green-600 font-medium">
                          ✓ Sizniki
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Mashinalar */}
        {activeTab === 'cars' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {carsList.map(car => {
              const isOwned = ownedCars.some(c => c.carId === car.id);
              const canAfford = car.price <= userCoins;
              
              return (
                <div 
                  key={car.id} 
                  className={`bg-white rounded-xl shadow-lg overflow-hidden transition-all hover:shadow-xl ${
                    isOwned ? 'ring-2 ring-green-500' : ''
                  }`}
                >
                  <div className="relative">
                    <img 
                      src={car.image} 
                      alt={car.name} 
                      className="w-full h-48 object-cover"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/400x300?text=Car+Image';
                      }}
                    />
                    {isOwned && (
                      <div className="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
                        <Check className="w-3 h-3" />
                        <span>Sizniki</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="p-4">
                    <h3 className="text-lg font-bold mb-2">{car.name}</h3>
                    
                    <div className="space-y-2 text-sm mb-4">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Narxi:</span>
                        <span className="font-bold">{car.price.toLocaleString()} coin</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Kunlik:</span>
                        <span className="font-bold text-green-600">+{car.dailyCoins} coin</span>
                      </div>
                      
                      <div className="pt-2">
                        <span className="text-xs text-gray-500 block mb-2">Mavjud ranglar:</span>
                        <div className="flex space-x-2">
                          {car.colors.map(color => (
                            <div
                              key={color}
                              className="w-6 h-6 rounded-full border-2 border-gray-300"
                              style={{ backgroundColor: color }}
                              title={color}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    {!isOwned ? (
                      <button
                        onClick={() => buyCar(car)}
                        disabled={!canAfford}
                        className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
                          canAfford
                            ? 'bg-red-600 hover:bg-red-700 text-white'
                            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        {canAfford ? 'Sotib olish' : 'Coin yetarli emas'}
                      </button>
                    ) : (
                      <div className="text-center py-2 text-green-600 font-medium">
                        ✓ Sizniki
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Mebel va Texnika */}
        {(activeTab === 'furniture' || activeTab === 'electronics') && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {(activeTab === 'furniture' ? furnitureList : electronicsList)
              .map(item => {
                const owned = shopItems.find(i => i.itemId === item.id);
                const canAfford = item.price <= userCoins;
                
                return (
                  <div 
                    key={item.id} 
                    className="bg-white rounded-xl shadow-lg overflow-hidden transition-all hover:shadow-xl"
                  >
                    <div className="relative">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-48 object-cover"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/400x300?text=Item+Image';
                        }}
                      />
                      {owned && (
                        <div className="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                          {owned.quantity}x
                        </div>
                      )}
                    </div>
                    
                    <div className="p-4">
                      <h3 className="text-lg font-bold mb-1">{item.name}</h3>
                      <p className="text-xs text-gray-600 mb-3">{item.description}</p>
                      
                      <div className="space-y-2 text-sm mb-4">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Narxi:</span>
                          <span className="font-bold">{item.price} coin</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Kunlik:</span>
                          <span className="font-bold text-green-600">+{item.dailyCoins} coin</span>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => buyItem(item)}
                        disabled={!canAfford}
                        className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
                          canAfford
                            ? 'bg-red-600 hover:bg-red-700 text-white'
                            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        {canAfford ? 'Sotib olish' : 'Coin yetarli emas'}
                      </button>
                    </div>
                  </div>
                );
              })}
          </div>
        )}
      </div>
    </div>
  );
}
