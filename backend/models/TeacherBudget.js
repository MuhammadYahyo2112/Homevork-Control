import mongoose from 'mongoose';

const teacherBudgetSchema = new mongoose.Schema({
  teacherId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  groupId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Group',
    required: true
  },
  month: {
    type: Number,
    required: true
  },
  year: {
    type: Number,
    required: true
  },
  totalBudget: {
    type: Number,
    default: 1500
  },
  spentCoins: {
    type: Number,
    default: 0
  },
  remainingCoins: {
    type: Number,
    default: 1500
  },
  transactions: [{
    studentId: mongoose.Schema.Types.ObjectId,
    amount: Number,
    reason: String,
    date: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

export default mongoose.model('TeacherBudget', teacherBudgetSchema);
