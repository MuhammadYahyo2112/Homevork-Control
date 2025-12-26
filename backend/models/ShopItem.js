import mongoose from 'mongoose';

const shopItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  stock: {
    type: String,
    required: true
  },
  stockType: {
    type: String,
    enum: ['count', 'range', 'preorder'],
    required: true
  },
  category: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  dailyCoins: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

export default mongoose.model('ShopItem', shopItemSchema);
