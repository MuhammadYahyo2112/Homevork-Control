import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema({
  groupId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Group',
    required: true
  },
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  lessonNumber: {
    type: Number,
    required: true
  },
  present: {
    type: Boolean,
    default: false
  },
  month: {
    type: Number,
    required: true // 1-12
  },
  year: {
    type: Number,
    required: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, { timestamps: true });

// Har bir o'quvchi uchun bir kunda bir davomat
attendanceSchema.index({ studentId: 1, date: 1, lessonNumber: 1 }, { unique: true });

export default mongoose.model('Attendance', attendanceSchema);
