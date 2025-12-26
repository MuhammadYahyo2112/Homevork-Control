import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import Car from '../models/Car.js';
import House from '../models/House.js';
import { cars as shopCars, garages } from '../data/shopItems.js';

const router = express.Router();

// Return user's owned cars (compatibility with frontend expecting /api/cars)
router.get('/', authenticateToken, async (req, res) => {
  try {
    const house = await House.findOne({ userId: req.user.id });
    if (!house) return res.json([]);
    res.json(house.cars || []);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Catalog endpoint: all available car models
router.get('/catalog', authenticateToken, async (req, res) => {
  try {
    // Return static shop car data
    res.json(shopCars);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Buy car - frontend calls POST /api/cars/buy
router.post('/buy', authenticateToken, async (req, res) => {
  try {
    const { carId, color } = req.body;
    const house = await House.findOne({ userId: req.user.id });
    if (!house) return res.status(404).json({ error: 'Uy topilmadi' });

    if (!house.hasGarage) {
      return res.status(400).json({ error: 'Avval garaj sotib oling!' });
    }

    const garage = garages.find(g => g.level === house.garageLevel);
    if (house.cars.length >= (garage?.capacity || 0)) {
      return res.status(400).json({ error: 'Garajda joy yo\'q' });
    }

    const car = shopCars.find(c => c.id === carId);
    if (!car) return res.status(404).json({ error: 'Mashina topilmadi' });

    if (house.coins < car.price) {
      return res.status(400).json({ error: 'Coin yetarli emas', required: car.price, current: house.coins });
    }

    house.coins -= car.price;
    house.cars.push({
      carId: car.id,
      model: car.name,
      brand: car.brand || '',
      color: color || car.colors?.[0] || 'black',
      image: car.image,
      position: { x: 0, y: 0, z: 0 },
      rotation: 0
    });

    house.dailyCoinsRate = house.calculateDailyCoins();
    house.purchases.push({ itemId: carId, itemType: 'car', itemName: car.name, price: car.price });
    await house.save();

    res.json({ message: `${car.name} sotib olindi`, house });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Mashina sotib olish
router.post('/purchase/:carId', authenticateToken, async (req, res) => {
  try {
    const { color } = req.body;
    const car = await Car.findById(req.params.carId);
    
    if (!car) {
      return res.status(404).json({ error: 'Mashina topilmadi' });
    }

    const house = await House.findOne({ userId: req.user.id });
    if (!house) {
      return res.status(404).json({ error: 'Uy topilmadi' });
    }

    if (house.coins < car.price) {
      return res.status(400).json({ error: 'Yetarli coin yo\'q' });
    }

    house.coins -= car.price;
    house.purchases.push({
      itemId: car._id,
      itemType: 'car'
    });

    await house.save();
    res.json({ message: 'Mashina sotib olindi', house });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
