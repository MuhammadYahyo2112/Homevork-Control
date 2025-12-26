import mongoose from 'mongoose';

const telegramRequestSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['teacher', 'student', 'parent'],
    required: true
  },
  childName: String, // Faqat ota-ona uchun
  childUsername: String, // Faqat ota-ona uchun
  childPassword: String, // Faqat ota-ona uchun
  desiredUsername: String,
  desiredPassword: String,
  groupId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Group'
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  telegramSent: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

export default mongoose.model('TelegramRequest', telegramRequestSchema);
