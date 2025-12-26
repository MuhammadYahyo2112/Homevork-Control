import mongoose from 'mongoose';

// Mebel elementi sxemasi
const furnitureItemSchema = new mongoose.Schema({
  itemId: String,
  name: String,
  type: String, // 'bed', 'desk', 'chair', 'computer', 'tv', 'sofa', etc.
  category: String, // 'bedroom', 'office', 'living_room', 'kitchen'
  image: String,
  position: {
    x: { type: Number, default: 0 },
    y: { type: Number, default: 0 },
    z: { type: Number, default: 0 }
  },
  rotation: { type: Number, default: 0 },
  scale: { type: Number, default: 1 },
  roomNumber: Number
}, { _id: false });

// Xona sxemasi
const roomSchema = new mongoose.Schema({
  roomNumber: Number,
  roomType: { 
    type: String, 
    enum: ['bedroom', 'office', 'game_room', 'living_room', 'kitchen', 'bathroom', 'garage', 'pool'],
    default: 'bedroom'
  },
  name: String,
  color: { type: String, default: '#f5f5f5' },
  wallColor: { type: String, default: '#e0e0e0' },
  floorColor: { type: String, default: '#d4a574' },
  // 1 xona = 4kv metr (2m x 2m)
  dimensions: {
    width: { type: Number, default: 2 },
    length: { type: Number, default: 2 },
    height: { type: Number, default: 2.5 }
  },
  furniture: [furnitureItemSchema]
}, { _id: false });

// Uy sxemasi
const houseSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  roomCount: {
    type: Number,
    default: 1,
    min: 1,
    max: 12
  },
  hasGarage: {
    type: Boolean,
    default: false
  },
  garageLevel: {
    type: Number,
    default: 0,
    min: 0,
    max: 3
  },
  coins: {
    type: Number,
    default: 100
  },
  dailyCoinsRate: {
    type: Number,
    default: 2
  },
  lastCoinCollection: {
    type: Date,
    default: Date.now
  },
  rooms: [roomSchema],
  cars: [{
    carId: String,
    model: String,
    brand: String,
    color: String,
    image: String,
    position: {
      x: { type: Number, default: 0 },
      y: { type: Number, default: 0 },
      z: { type: Number, default: 0 }
    },
    rotation: { type: Number, default: 0 }
  }],
  purchases: [{
    itemId: String,
    itemType: String, // 'furniture', 'car', 'room', 'garage'
    itemName: String,
    price: Number,
    purchaseDate: { type: Date, default: Date.now }
  }],
  houseStyle: {
    type: String,
    enum: ['modern', 'classic', 'luxury', 'minimal'],
    default: 'modern'
  },
  view3DEnabled: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

// Kunlik coinlarni hisoblash
houseSchema.methods.calculateDailyCoins = function() {
  let baseCoins = 2;
  
  // Xonalar uchun
  baseCoins += this.roomCount * 2;
  
  // Garaj uchun
  if (this.hasGarage) {
    const garageBonus = [0, 5, 12, 25];
    baseCoins += garageBonus[this.garageLevel] || 0;
  }
  
  // Mebellar uchun
  this.rooms.forEach(room => {
    room.furniture.forEach(item => {
      switch(item.type) {
        case 'computer':
        case 'laptop':
          baseCoins += 5;
          break;
        case 'gaming-computer':
          baseCoins += 12;
          break;
        case 'playstation':
        case 'xbox':
        case 'game-console':
          baseCoins += 8;
          break;
        case 'tv':
          baseCoins += 5;
          break;
        case 'pool-table':
          baseCoins += 15;
          break;
        case 'piano':
          baseCoins += 20;
          break;
        case 'aquarium':
          baseCoins += 10;
          break;
        default:
          baseCoins += 2;
      }
    });
  });
  
  // Mashinalar uchun
  this.cars.forEach(car => {
    const carBonuses = {
      'gentra': 10,
      'malibu': 15,
      'mercedes': 25,
      'bmw-m5': 40,
      'porsche': 55,
      'rolls-royce': 80,
      'lamborghini': 100,
      'bugatti': 150
    };
    baseCoins += carBonuses[car.carId] || 10;
  });
  
  return baseCoins;
};

// Xona qo'shish
houseSchema.methods.addRoom = function(roomType = 'bedroom') {
  const newRoomNumber = this.roomCount + 1;
  this.rooms.push({
    roomNumber: newRoomNumber,
    roomType,
    name: `${newRoomNumber}-xona`,
    color: '#f5f5f5',
    wallColor: '#e0e0e0',
    floorColor: '#d4a574',
    dimensions: { width: 2, length: 2, height: 2.5 },
    furniture: []
  });
  this.roomCount = newRoomNumber;
};

export default mongoose.model('House', houseSchema);
