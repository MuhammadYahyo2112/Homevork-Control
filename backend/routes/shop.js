import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import User from '../models/User.js';
import { furniture, houses, cars, calculateDailyCoins } from '../data/shopItems.js';

const router = express.Router();

router.get('/items', authenticateToken, async (req, res) => {
  try {
    res.json({ furniture, houses, cars });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/buy/furniture', authenticateToken, async (req, res) => {
  try {
    const { itemId, roomNumber } = req.body;
    const user = await User.findById(req.user.id);
    const item = furniture.find(i => i.id === itemId);
    
    if (!item) return res.status(404).json({ message: 'Topilmadi' });
    if (user.coins < item.price) return res.status(400).json({ message: 'Coin yetarli emas' });
    
    user.coins -= item.price;
    if (!user.house) user.house = { rooms: 1, items: [], lastCollected: new Date() };
    user.house.items.push({ itemId, roomNumber: roomNumber || 1 });
    await user.save();
    
    res.json({ message: 'Sotib olindi', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Generic buy endpoint to match frontend: POST /api/shop/buy
router.post('/buy', authenticateToken, async (req, res) => {
  try {
    const { itemId, quantity = 1 } = req.body;
    const user = await User.findById(req.user.id);

    // Search in furniture
    const f = furniture.find(i => i.id === itemId);
    if (f) {
      const price = f.price * quantity;
      if (user.coins < price) return res.status(400).json({ message: 'Coin yetarli emas' });
      user.coins -= price;
      // For this simple endpoint we add to user's purchases array
      if (!user.purchases) user.purchases = [];
      user.purchases.push({ itemId: f.id, itemType: 'furniture', itemName: f.name, price, quantity });
      await user.save();
      return res.json({ message: 'Sotib olindi', user });
    }

    // Search in cars
    const c = cars.find(i => i.id === itemId);
    if (c) {
      // delegate to house car purchase - prefer using House model via house route, but do a simple debit here
      if (user.coins < c.price) return res.status(400).json({ message: 'Coin yetarli emas' });
      user.coins -= c.price;
      if (!user.car) user.car = [];
      user.car.push({ carId: c.id, model: c.name, color: c.colors?.[0] || 'black', purchaseDate: new Date() });
      await user.save();
      return res.json({ message: 'Mashina sotib olindi', user });
    }

    // Houses
    const h = houses.find(i => i.rooms && ('roomCount' in i ? i.roomCount : i.rooms === i.rooms));
    // Note: frontend upgrades houses with /house/upgrade, so we skip complex house buy here

    res.status(404).json({ message: 'Item topilmadi' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/upgrade/house', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const current = user.house?.rooms || 1;
    
    if (current >= 12) return res.status(400).json({ message: 'Maksimal' });
    
    const upgrade = houses.find(h => h.rooms === current + 1);
    if (user.coins < upgrade.price) return res.status(400).json({ message: 'Coin yetarli emas' });
    
    user.coins -= upgrade.price;
    if (!user.house) user.house = { rooms: 1, items: [], lastCollected: new Date() };
    user.house.rooms = current + 1;
    await user.save();
    
    res.json({ message: 'Uy yangilandi', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/buy/car', authenticateToken, async (req, res) => {
  try {
    const { carId, color } = req.body;
    const user = await User.findById(req.user.id);
    const car = cars.find(c => c.id === carId);
    
    if (!car) return res.status(404).json({ message: 'Topilmadi' });
    if (user.coins < car.price) return res.status(400).json({ message: 'Coin yetarli emas' });
    
    user.coins -= car.price;
    user.car = { model: carId, color: color || 'white', purchaseDate: new Date() };
    await user.save();
    
    res.json({ message: 'Mashina sotib olindi', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/collect-daily', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const lastCollected = user.house?.lastCollected ? new Date(user.house.lastCollected) : new Date(0);
    const hoursDiff = (new Date() - lastCollected) / (1000 * 60 * 60);
    
    if (hoursDiff < 24) return res.status(400).json({ message: 'Hali vaqt bo\'lmadi' });
    
    const dailyCoins = calculateDailyCoins(user);
    user.coins += dailyCoins;
    if (!user.house) user.house = { rooms: 1, items: [], lastCollected: new Date() };
    else user.house.lastCollected = new Date();
    await user.save();
    
    res.json({ message: `${dailyCoins} coin olindi!`, coins: dailyCoins, user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
