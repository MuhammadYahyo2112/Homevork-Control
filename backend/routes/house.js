import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import House from '../models/House.js';
import { houses, furniture, cars, garages } from '../data/shopItems.js';

const router = express.Router();

// O'quvchining uyini olish
router.get('/my-house', authenticateToken, async (req, res) => {
  try {
    let house = await House.findOne({ userId: req.user.id });
    
    if (!house) {
      // Yangi uy yaratish - 1 xona = 4kv metr
      house = new House({
        userId: req.user.id,
        roomCount: 1,
        hasGarage: false,
        garageLevel: 0,
        coins: 100, // Boshlang'ich coin
        dailyCoinsRate: 2,
        rooms: [{ 
          roomNumber: 1, 
          roomType: 'bedroom',
          name: '1-xona',
          color: '#f5f5f5',
          wallColor: '#e0e0e0',
          floorColor: '#d4a574',
          dimensions: { width: 2, length: 2, height: 2.5 },
          furniture: [] 
        }],
        cars: [],
        purchases: [],
        view3DEnabled: true
      });
      await house.save();
    }
    
    // Kunlik coinlarni hisoblash
    house.dailyCoinsRate = house.calculateDailyCoins();
    await house.save();
    
    res.json(house);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Compatibility: GET /api/house -> returns the same as /my-house
router.get('/', authenticateToken, async (req, res) => {
  try {
    let house = await House.findOne({ userId: req.user.id });
    if (!house) {
      house = new House({
        userId: req.user.id,
        roomCount: 1,
        hasGarage: false,
        garageLevel: 0,
        coins: 100,
        dailyCoinsRate: 2,
        rooms: [{ 
          roomNumber: 1, 
          roomType: 'bedroom',
          name: '1-xona',
          color: '#f5f5f5',
          wallColor: '#e0e0e0',
          floorColor: '#d4a574',
          dimensions: { width: 2, length: 2, height: 2.5 },
          furniture: [] 
        }],
        cars: [],
        purchases: [],
        view3DEnabled: true
      });
      await house.save();
    }

    house.dailyCoinsRate = house.calculateDailyCoins();
    await house.save();

    res.json(house);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Uyni yangilash (xona qo'shish)
router.post('/upgrade', authenticateToken, async (req, res) => {
  try {
    const house = await House.findOne({ userId: req.user.id });
    
    if (!house) {
      return res.status(404).json({ error: 'Uy topilmadi' });
    }

    if (house.roomCount >= 12) {
      return res.status(400).json({ error: 'Uy maksimal darajada (12 xona)' });
    }

    const nextLevel = houses.find(h => h.rooms === house.roomCount + 1);
    if (!nextLevel) {
      return res.status(400).json({ error: 'Keyingi daraja topilmadi' });
    }

    if (house.coins < nextLevel.price) {
      return res.status(400).json({ 
        error: `Yetarli coin yo'q. Kerak: ${nextLevel.price}, Sizda: ${house.coins}`,
        required: nextLevel.price,
        current: house.coins
      });
    }

    // Coin'larni olib tashlash
    house.coins -= nextLevel.price;
    
    // Yangi xona qo'shish
    house.addRoom('bedroom');

    // Kunlik coin darajasini yangilash
    house.dailyCoinsRate = house.calculateDailyCoins();

    // Xaridni ro'yxatga olish
    house.purchases.push({
      itemId: `room-${house.roomCount}`,
      itemType: 'room',
      itemName: nextLevel.name,
      price: nextLevel.price
    });

    await house.save();
    
    res.json({ 
      message: `${nextLevel.name} ga muvaffaqiyatli yangilandi!`, 
      house,
      newRoom: house.rooms[house.rooms.length - 1]
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Garaj sotib olish
router.post('/buy-garage', authenticateToken, async (req, res) => {
  try {
    const { level } = req.body;
    const house = await House.findOne({ userId: req.user.id });
    
    if (!house) {
      return res.status(404).json({ error: 'Uy topilmadi' });
    }

    if (house.roomCount < 4) {
      return res.status(400).json({ error: 'Garaj sotib olish uchun kamida 4 xona kerak!' });
    }

    const garage = garages.find(g => g.level === level);
    if (!garage) {
      return res.status(404).json({ error: 'Garaj topilmadi' });
    }

    if (house.hasGarage && house.garageLevel >= level) {
      return res.status(400).json({ error: 'Siz allaqachon bu yoki yuqori darajadagi garajga egasiz' });
    }

    if (house.coins < garage.price) {
      return res.status(400).json({ 
        error: `Yetarli coin yo'q. Kerak: ${garage.price}, Sizda: ${house.coins}`,
        required: garage.price,
        current: house.coins
      });
    }

    house.coins -= garage.price;
    house.hasGarage = true;
    house.garageLevel = level;
    house.dailyCoinsRate = house.calculateDailyCoins();

    house.purchases.push({
      itemId: `garage-${level}`,
      itemType: 'garage',
      itemName: garage.name,
      price: garage.price
    });

    await house.save();
    
    res.json({ 
      message: `${garage.name} muvaffaqiyatli sotib olindi! 🚗`, 
      house 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Mashina sotib olish
router.post('/buy-car', authenticateToken, async (req, res) => {
  try {
    const { carId, color } = req.body;
    const house = await House.findOne({ userId: req.user.id });
    
    if (!house) {
      return res.status(404).json({ error: 'Uy topilmadi' });
    }

    if (!house.hasGarage) {
      return res.status(400).json({ error: 'Avval garaj sotib oling!' });
    }

    const garage = garages.find(g => g.level === house.garageLevel);
    if (house.cars.length >= garage.capacity) {
      return res.status(400).json({ 
        error: `Garajingizda joy yo'q! Maksimal: ${garage.capacity} ta mashina`
      });
    }

    const car = cars.find(c => c.id === carId);
    if (!car) {
      return res.status(404).json({ error: 'Mashina topilmadi' });
    }

    if (house.coins < car.price) {
      return res.status(400).json({ 
        error: `Yetarli coin yo'q. Kerak: ${car.price}, Sizda: ${house.coins}`,
        required: car.price,
        current: house.coins
      });
    }

    house.coins -= car.price;
    house.cars.push({
      carId: car.id,
      model: car.name,
      brand: car.brand,
      color: color || 'black',
      image: car.image,
      position: { x: 0, y: 0, z: 0 },
      rotation: 0
    });
    house.dailyCoinsRate = house.calculateDailyCoins();

    house.purchases.push({
      itemId: carId,
      itemType: 'car',
      itemName: car.name,
      price: car.price
    });

    await house.save();
    
    res.json({ 
      message: `${car.name} muvaffaqiyatli sotib olindi! 🎉`, 
      house 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Xonaga mebel qo'shish
router.post('/room/:roomNumber/furniture', authenticateToken, async (req, res) => {
  try {
    const { itemId, position } = req.body;
    const roomNumber = parseInt(req.params.roomNumber);
    const house = await House.findOne({ userId: req.user.id });
    
    if (!house) {
      return res.status(404).json({ error: 'Uy topilmadi' });
    }

    const room = house.rooms.find(r => r.roomNumber === roomNumber);
    if (!room) {
      return res.status(404).json({ error: `${roomNumber}-xona topilmadi` });
    }

    const furnitureItem = furniture.find(f => f.id === itemId);
    if (!furnitureItem) {
      return res.status(404).json({ error: 'Mebel topilmadi' });
    }

    if (house.coins < furnitureItem.price) {
      return res.status(400).json({ 
        error: `Yetarli coin yo'q. Kerak: ${furnitureItem.price}, Sizda: ${house.coins}`,
        required: furnitureItem.price,
        current: house.coins
      });
    }

    house.coins -= furnitureItem.price;
    
    room.furniture.push({
      itemId: furnitureItem.id,
      name: furnitureItem.name,
      type: furnitureItem.type,
      category: furnitureItem.category,
      image: furnitureItem.image,
      position: position || { x: 0, y: 0, z: 0 },
      rotation: 0,
      scale: 1,
      roomNumber
    });

    house.dailyCoinsRate = house.calculateDailyCoins();

    house.purchases.push({
      itemId,
      itemType: 'furniture',
      itemName: furnitureItem.name,
      price: furnitureItem.price
    });

    await house.save();
    
    res.json({ 
      message: `${furnitureItem.name} muvaffaqiyatli qo'shildi! ✨`, 
      house,
      room 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Mebelni ko'chirish (drag & drop)
router.put('/room/:roomNumber/furniture/:furnitureIndex/move', authenticateToken, async (req, res) => {
  try {
    const { position, rotation } = req.body;
    const roomNumber = parseInt(req.params.roomNumber);
    const furnitureIndex = parseInt(req.params.furnitureIndex);
    
    const house = await House.findOne({ userId: req.user.id });
    if (!house) {
      return res.status(404).json({ error: 'Uy topilmadi' });
    }

    const room = house.rooms.find(r => r.roomNumber === roomNumber);
    if (!room) {
      return res.status(404).json({ error: 'Xona topilmadi' });
    }

    if (!room.furniture[furnitureIndex]) {
      return res.status(404).json({ error: 'Mebel topilmadi' });
    }

    if (position) {
      room.furniture[furnitureIndex].position = position;
    }
    if (rotation !== undefined) {
      room.furniture[furnitureIndex].rotation = rotation;
    }

    await house.save();
    
    res.json({ 
      message: 'Mebel ko\'chirildi',
      furniture: room.furniture[furnitureIndex]
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Mebelni o'chirish
router.delete('/room/:roomNumber/furniture/:furnitureIndex', authenticateToken, async (req, res) => {
  try {
    const roomNumber = parseInt(req.params.roomNumber);
    const furnitureIndex = parseInt(req.params.furnitureIndex);
    
    const house = await House.findOne({ userId: req.user.id });
    if (!house) {
      return res.status(404).json({ error: 'Uy topilmadi' });
    }

    const room = house.rooms.find(r => r.roomNumber === roomNumber);
    if (!room) {
      return res.status(404).json({ error: 'Xona topilmadi' });
    }

    if (!room.furniture[furnitureIndex]) {
      return res.status(404).json({ error: 'Mebel topilmadi' });
    }

    const removedFurniture = room.furniture[furnitureIndex];
    room.furniture.splice(furnitureIndex, 1);
    
    house.dailyCoinsRate = house.calculateDailyCoins();
    await house.save();
    
    res.json({ 
      message: `${removedFurniture.name} o'chirildi`,
      house
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Xona rangini o'zgartirish
router.put('/room/:roomNumber/color', authenticateToken, async (req, res) => {
  try {
    const { color, wallColor, floorColor } = req.body;
    const roomNumber = parseInt(req.params.roomNumber);
    const house = await House.findOne({ userId: req.user.id });
    
    if (!house) {
      return res.status(404).json({ error: 'Uy topilmadi' });
    }

    const room = house.rooms.find(r => r.roomNumber === roomNumber);
    if (!room) {
      return res.status(404).json({ error: 'Xona topilmadi' });
    }

    if (color) room.color = color;
    if (wallColor) room.wallColor = wallColor;
    if (floorColor) room.floorColor = floorColor;

    await house.save();
    res.json({ message: 'Ranglar o\'zgartirildi', room });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Kunlik coinlarni yig'ish
router.post('/collect-coins', authenticateToken, async (req, res) => {
  try {
    const house = await House.findOne({ userId: req.user.id });
    
    if (!house) {
      return res.status(404).json({ error: 'Uy topilmadi' });
    }

    const now = new Date();
    const lastCollection = new Date(house.lastCoinCollection);
    
    // 24 soat o'tganini tekshirish
    const hoursSinceLastCollection = (now - lastCollection) / (1000 * 60 * 60);
    
    if (hoursSinceLastCollection < 24) {
      const remainingHours = Math.ceil(24 - hoursSinceLastCollection);
      return res.status(400).json({ 
        error: `Yana ${remainingHours} soatdan keyin coin yig'ishingiz mumkin`,
        remainingHours,
        nextCollection: new Date(lastCollection.getTime() + 24 * 60 * 60 * 1000)
      });
    }

    const dailyCoins = house.calculateDailyCoins();
    
    house.coins += dailyCoins;
    house.lastCoinCollection = now;
    house.dailyCoinsRate = dailyCoins;

    await house.save();
    
    res.json({ 
      message: `${dailyCoins} coin yig'ildi! 💰`,
      collectedCoins: dailyCoins,
      totalCoins: house.coins,
      nextCollection: new Date(now.getTime() + 24 * 60 * 60 * 1000),
      house 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// O'qituvchi coin berish
router.post('/add-coins/:studentId', authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== 'teacher' && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Faqat o\'qituvchilar va adminlar coin qo\'sha oladi' });
    }

    const { amount, reason } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Noto\'g\'ri miqdor' });
    }

    const house = await House.findOne({ userId: req.params.studentId });
    
    if (!house) {
      return res.status(404).json({ error: 'O\'quvchining uyi topilmadi' });
    }

    house.coins += amount;
    await house.save();

    res.json({ 
      message: `${amount} coin qo'shildi`,
      house,
      reason: reason || 'O\'qituvchi tomonidan'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Statistika
router.get('/stats', authenticateToken, async (req, res) => {
  try {
    const house = await House.findOne({ userId: req.user.id });
    
    if (!house) {
      return res.status(404).json({ error: 'Uy topilmadi' });
    }

    const totalFurniture = house.rooms.reduce((sum, room) => sum + (room.furniture?.length || 0), 0);
    const totalPurchaseValue = house.purchases.reduce((sum, p) => sum + (p.price || 0), 0);

    const stats = {
      totalRooms: house.roomCount,
      totalArea: house.roomCount * 4, // har xona 4 kv metr
      totalFurniture,
      totalCars: house.cars?.length || 0,
      totalPurchases: house.purchases?.length || 0,
      totalSpent: totalPurchaseValue,
      totalCoins: house.coins,
      dailyIncome: house.dailyCoinsRate,
      hasGarage: house.hasGarage,
      garageLevel: house.garageLevel,
      garageCapacity: house.hasGarage ? garages.find(g => g.level === house.garageLevel)?.capacity : 0,
      monthlyIncome: house.dailyCoinsRate * 30,
      yearlyIncome: house.dailyCoinsRate * 365
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
