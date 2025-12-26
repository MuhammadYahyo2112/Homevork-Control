import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    trim: true
  },
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['super_admin', 'admin', 'teacher', 'student', 'parent', 'registrar', 'curator'],
    required: true
  },
  adminType: {
    type: String,
    enum: ['global', 'middle'],
    default: function() {
      return this.role === 'super_admin' ? 'global' : (this.role === 'admin' ? 'middle' : undefined);
    }
  },
  groupId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Group'
  },
  // O'qituvchi bir nechta guruhlarga ega bo'lishi mumkin
  groupIds: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Group'
  }],
  childId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  totalScore: {
    type: Number,
    default: 0
  },
  coins: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

export default mongoose.model('User', userSchema);
