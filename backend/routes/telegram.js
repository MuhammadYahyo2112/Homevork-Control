import express from 'express';
import TelegramRequest from '../models/TelegramRequest.js';
import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import { authenticateToken, authorizeRoles } from '../middleware/auth.js';
import { sendTelegramMessage, formatRegistrationMessage } from '../utils/telegram.js';

const router = express.Router();

// Yangi ro'yxatdan o'tish so'rovi (Public registrator)
router.post('/register', async (req, res) => {
  try {
    const { fullName, role, childName, childUsername, childPassword, groupId, desiredUsername, desiredPassword } = req.body;

    // Telegram requestni yaratish
    const telegramRequest = new TelegramRequest({
      fullName,
      role,
      childName: role === 'parent' ? childName : undefined,
      childUsername: role === 'parent' ? childUsername : undefined,
      childPassword: role === 'parent' ? childPassword : undefined,
      groupId,
      desiredUsername: desiredUsername || undefined,
      desiredPassword: desiredPassword || undefined,
      status: 'pending'
    });

    await telegramRequest.save();

    // Telegram botga yuborish
    const message = formatRegistrationMessage({
      fullName,
      role,
      childName,
      childUsername,
      groupId,
      requestId: telegramRequest._id,
      desiredUsername
    });

    const telegramResult = await sendTelegramMessage(message);
    
    if (telegramResult.success) {
      telegramRequest.telegramSent = true;
      await telegramRequest.save();
    }

    res.status(201).json({
      message: 'So\'rov yuborildi! Admin tasdiqlashini kuting.',
      requestId: telegramRequest._id
    });
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// Barcha so'rovlarni ko'rish (Admin)
router.get('/', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  try {
    const requests = await TelegramRequest.find()
      .populate('groupId', 'name')
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// So'rovni tasdiqlash (Admin)
router.put('/:id/approve', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  try {
    const request = await TelegramRequest.findById(req.params.id);
    
    if (!request) {
      return res.status(404).json({ message: 'So\'rov topilmadi' });
    }

    if (request.status !== 'pending') {
      return res.status(400).json({ message: 'So\'rov allaqachon ko\'rib chiqilgan' });
    }

    // Use desired credentials if provided, otherwise generate username and password
    let username;
    let password;
    if (request.desiredUsername) {
      username = request.desiredUsername;
      password = request.desiredPassword || Math.random().toString(36).slice(-8);
    } else {
      const baseUsername = request.fullName.toLowerCase().replace(/\s+/g, '');
      const randomNum = Math.floor(Math.random() * 1000);
      username = `${baseUsername}${randomNum}`;
      password = `${baseUsername}${randomNum}`;
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    if (request.role === 'parent' && request.childName) {
      // Avval farzandni yaratish
      const childPassword = await bcrypt.hash(request.childPassword || password, 10);
      const child = new User({
        fullName: request.childName,
        username: request.childUsername || `${request.childName.toLowerCase().replace(/\s+/g, '')}${randomNum}`,
        password: childPassword,
        role: 'student',
        groupId: request.groupId
      });
      await child.save();

      // Keyin ota-onani yaratish
      const parent = new User({
        fullName: request.fullName,
        username,
        password: hashedPassword,
        role: 'parent',
        childId: child._id
      });
      await parent.save();

      request.status = 'approved';
      await request.save();

      // Telegram orqali xabar yuborish
      const successMessage = `✅ <b>So'rov tasdiqlandi!</b>\n\n` +
        `👨‍👩‍👧 Ota-ona:\n` +
        `   - Username: <code>${username}</code>\n` +
        `   - Parol: <code>${password}</code>\n\n` +
        `👶 Farzand:\n` +
        `   - Username: <code>${child.username}</code>\n` +
        `   - Parol: <code>${request.childPassword || password}</code>`;
      
      await sendTelegramMessage(successMessage);

      return res.json({ message: 'Ota-ona va farzand yaratildi', parent, child });
    }

    // Oddiy foydalanuvchi yaratish
    const user = new User({
      fullName: request.fullName,
      username,
      password: hashedPassword,
      role: request.role,
      groupId: request.groupId
    });
    await user.save();

    request.status = 'approved';
    await request.save();

    // Telegram orqali xabar yuborish
    const successMessage = `✅ <b>So'rov tasdiqlandi!</b>\n\n` +
      `👤 Foydalanuvchi:\n` +
      `   - Username: <code>${username}</code>\n` +
      `   - Parol: <code>${password}</code>`;
    
    await sendTelegramMessage(successMessage);

    res.json({ message: 'Foydalanuvchi yaratildi', user });
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// So'rovni rad etish (Admin)
router.put('/:id/reject', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  try {
    const request = await TelegramRequest.findById(req.params.id);
    
    if (!request) {
      return res.status(404).json({ message: 'So\'rov topilmadi' });
    }

    request.status = 'rejected';
    await request.save();

    // Telegram orqali xabar yuborish
    const rejectMessage = `❌ <b>So'rov rad etildi</b>\n\n` +
      `👤 Ism: ${request.fullName}\n` +
      `🎭 Rol: ${request.role}`;
    
    await sendTelegramMessage(rejectMessage);

    res.json({ message: 'So\'rov rad etildi' });
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// So'rovni o'chirish
router.delete('/:id', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  try {
    await TelegramRequest.findByIdAndDelete(req.params.id);
    res.json({ message: 'So\'rov o\'chirildi' });
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

export default router;
