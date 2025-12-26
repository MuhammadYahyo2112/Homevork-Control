import mongoose from 'mongoose';

const carSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  brand: {
    type: String,
    required: true
  },
  model: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  dailyCoins: {
    type: Number,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  colors: [{
    name: String,
    code: String
  }]
}, { timestamps: true });

export default mongoose.model('Car', carSchema);
