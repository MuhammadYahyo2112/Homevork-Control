import express from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { authenticateToken, authorizeRoles } from '../middleware/auth.js';

const router = express.Router();

// Joriy foydalanuvchi ma'lumotlarini olish
router.get('/me', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .select('-password')
      .populate('groupId')
      .populate('childId', 'fullName username');
    
    if (!user) {
      return res.status(404).json({ message: 'Foydalanuvchi topilmadi' });
    }
    
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// Barcha foydalanuvchilarni olish (Admin/Registrar)
router.get('/', authenticateToken, authorizeRoles('admin', 'registrar'), async (req, res) => {
  try {
    const users = await User.find()
      .select('-password')
      .populate('groupId')
      .populate('childId', 'fullName username');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// Yangi foydalanuvchi yaratish (Admin/Registrar)
router.post('/', authenticateToken, authorizeRoles('admin', 'registrar'), async (req, res) => {
  try {
    const { fullName, username, password, role, groupId, childId } = req.body;

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ message: 'Bu foydalanuvchi allaqachon mavjud' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      fullName,
      username,
      password: hashedPassword,
      role,
      groupId: groupId || null,
      childId: childId || null
    });

    await newUser.save();

    res.status(201).json({
      message: 'Foydalanuvchi muvaffaqiyatli yaratildi',
      user: {
        id: newUser._id,
        fullName: newUser.fullName,
        username: newUser.username,
        role: newUser.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// Foydalanuvchini o'zgartirish
router.put('/:id', authenticateToken, authorizeRoles('admin', 'registrar'), async (req, res) => {
  try {
    const { fullName, groupId, password } = req.body;
    
    const updateData = { fullName, groupId };
    
    if (password) {
      updateData.password = await bcrypt.hash(password, 10);
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    ).select('-password');

    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// Foydalanuvchini o'chirish
router.delete('/:id', authenticateToken, authorizeRoles('admin', 'registrar'), async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'Foydalanuvchi o\'chirildi' });
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// Reytingni olish
router.get('/ranking', authenticateToken, async (req, res) => {
  try {
    const { groupId } = req.query;
    
    let filter = { role: 'student' };
    if (groupId) {
      filter.groupId = groupId;
    }

    const students = await User.find(filter)
      .select('fullName totalScore groupId')
      .populate('groupId', 'name')
      .sort({ totalScore: -1 });

    const ranking = students.map((student, index) => ({
      rank: index + 1,
      id: student._id,
      fullName: student.fullName,
      groupName: student.groupId?.name || 'Guruhsiz',
      totalScore: student.totalScore
    }));

    res.json(ranking);
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// O'quvchiga coin berish (Teacher/Admin)
router.post('/:id/add-coins', authenticateToken, authorizeRoles('admin', 'teacher'), async (req, res) => {
  try {
    const { coins } = req.body;
    
    if (!coins || coins <= 0) {
      return res.status(400).json({ message: 'Coin miqdori musbat bo\'lishi kerak' });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'Foydalanuvchi topilmadi' });
    }

    if (user.role !== 'student') {
      return res.status(400).json({ message: 'Faqat o\'quvchilarga coin berish mumkin' });
    }

    user.coins = (user.coins || 0) + coins;
    await user.save();

    res.json({ 
      message: `${coins} coin muvaffaqiyatli qo'shildi`,
      newCoins: user.coins
    });
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// ============================================
// GURUHLARNI BOSHQARISH
// ============================================

// O'quvchini boshqa guruhga o'tkazish (Admin)
router.post('/:id/change-group', authenticateToken, authorizeRoles('admin', 'super_admin'), async (req, res) => {
  try {
    const { newGroupId } = req.body;
    
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'Foydalanuvchi topilmadi' });
    }

    if (user.role !== 'student') {
      return res.status(400).json({ message: 'Faqat o\'quvchilarni guruhga o\'tkazish mumkin' });
    }

    // Yangi guruhni tekshirish
    const Group = require('../models/Group.js').default;
    const newGroup = await Group.findById(newGroupId);
    if (!newGroup) {
      return res.status(404).json({ message: 'Guruh topilmadi' });
    }

    const oldGroupId = user.groupId;
    user.groupId = newGroupId;
    await user.save();

    // Eski guruhdan o'chirish
    if (oldGroupId) {
      await Group.findByIdAndUpdate(oldGroupId, {
        $pull: { students: user._id }
      });
    }

    // Yangi guruhga qo'shish
    await Group.findByIdAndUpdate(newGroupId, {
      $addToSet: { students: user._id }
    });

    const updatedUser = await User.findById(user._id).select('-password').populate('groupId');

    res.json({ 
      message: 'O\'quvchi boshqa guruhga o\'tkazildi',
      user: updatedUser
    });
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// O'qituvchiga guruh qo'shish (Admin)
router.post('/:id/add-group', authenticateToken, authorizeRoles('admin', 'super_admin'), async (req, res) => {
  try {
    const { groupId } = req.body;
    
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'Foydalanuvchi topilmadi' });
    }

    if (user.role !== 'teacher') {
      return res.status(400).json({ message: 'Faqat o\'qituvchilarga guruh qo\'shish mumkin' });
    }

    if (!user.groupIds) {
      user.groupIds = [];
    }

    if (user.groupIds.some(id => id.toString() === groupId)) {
      return res.status(400).json({ message: 'Bu guruh allaqachon qo\'shilgan' });
    }

    user.groupIds.push(groupId);
    await user.save();

    // Guruhga o'qituvchini qo'shish
    const Group = require('../models/Group.js').default;
    await Group.findByIdAndUpdate(groupId, {
      $addToSet: { teacherIds: user._id }
    });

    const updatedUser = await User.findById(user._id).select('-password').populate('groupIds');

    res.json({ 
      message: 'Guruh muvaffaqiyatli qo\'shildi',
      user: updatedUser
    });
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// O'qituvchidan guruhni olib tashlash (Admin)
router.delete('/:id/remove-group/:groupId', authenticateToken, authorizeRoles('admin', 'super_admin'), async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'Foydalanuvchi topilmadi' });
    }

    if (user.role !== 'teacher') {
      return res.status(400).json({ message: 'Faqat o\'qituvchilardan guruh olib tashlash mumkin' });
    }

    if (!user.groupIds || user.groupIds.length === 0) {
      return res.status(400).json({ message: 'O\'qituvchida guruhlar yo\'q' });
    }

    user.groupIds = user.groupIds.filter(id => id.toString() !== req.params.groupId);
    await user.save();

    // Guruhdan o'qituvchini olib tashlash
    const Group = require('../models/Group.js').default;
    await Group.findByIdAndUpdate(req.params.groupId, {
      $pull: { teacherIds: user._id }
    });

    const updatedUser = await User.findById(user._id).select('-password').populate('groupIds');

    res.json({ 
      message: 'Guruh olib tashlandi',
      user: updatedUser
    });
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

export default router;
