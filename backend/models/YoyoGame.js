import mongoose from 'mongoose';

const yoyoGameSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  subject: {
    type: String,
    required: true,
    enum: ['html', 'css', 'js', 'java', 'react', 'redux', 'tailwind', 'c++']
  },
  score: {
    type: Number,
    required: true
  },
  coinsEarned: {
    type: Number,
    required: true
  },
  lastPlayedDate: {
    type: Date,
    default: Date.now
  },
  canEarnCoins: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

export default mongoose.model('YoyoGame', yoyoGameSchema);
