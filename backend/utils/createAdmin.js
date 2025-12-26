import bcrypt from 'bcryptjs';
import User from '../models/User.js';

export async function createDefaultAdmin() {
  try {
    const adminExists = await User.findOne({ username: 'admin123' });
    
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      
      const admin = new User({
        fullName: 'Admin',
        username: 'admin123',
        password: hashedPassword,
        role: 'admin'
      });
      
      await admin.save();
      console.log('✅ Default admin yaratildi: admin123 / admin123');
    } else {
      console.log('ℹ️  Admin allaqachon mavjud');
    }
  } catch (error) {
    console.error('❌ Admin yaratishda xato:', error);
  }
}
