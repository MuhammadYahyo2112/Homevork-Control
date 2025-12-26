import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const PendingRegistrationSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  username: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['student','teacher','parent','registrar','curator','admin'], default: 'student' },
  groupId: { type: mongoose.Schema.Types.ObjectId, ref: 'Group' },
  createdAt: { type: Date, default: Date.now }
}, { timestamps: true });

PendingRegistrationSchema.statics.createPending = async function({ fullName, username, password, role, groupId }) {
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);
  const pending = new this({ fullName, username, passwordHash: hash, role, groupId });
  return pending.save();
};

export default mongoose.model('PendingRegistration', PendingRegistrationSchema);
