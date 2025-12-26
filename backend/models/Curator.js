import mongoose from 'mongoose';

const curatorSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  // Kurator qaysi o'qituvchilarni kuzatadi
  teachers: [{
    teacherId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    // Bu o'qituvchining qaysi guruhlarini kurator ko'radi
    accessibleGroups: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Group'
    }]
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

// O'qituvchini topish
curatorSchema.methods.hasTeacher = function(teacherId) {
  return this.teachers.some(t => t.teacherId.toString() === teacherId.toString());
};

// Guruhga kirish huquqi bormi
curatorSchema.methods.canAccessGroup = function(groupId) {
  return this.teachers.some(t => 
    t.accessibleGroups.some(g => g.toString() === groupId.toString())
  );
};

export default mongoose.model('Curator', curatorSchema);
