import express from 'express';
import Group from '../models/Group.js';
import User from '../models/User.js';
import { authenticateToken, authorizeRoles } from '../middleware/auth.js';

const router = express.Router();

// Barcha guruhlarni olish
router.get('/', authenticateToken, async (req, res) => {
  try {
    let filter = {};

    if (req.user.role === 'teacher') {
      // return groups where this teacher is included
      filter.teacherIds = req.user.id;
    }

    const groups = await Group.find(filter)
      .populate('teacherIds', 'fullName')
      .populate('students', 'fullName totalScore');

    res.json(groups);
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// Guruh yaratish
router.post('/', authenticateToken, authorizeRoles('admin', 'teacher'), async (req, res) => {
  try {
    const { name, days, time, teacherIds } = req.body;

    const newGroup = new Group({
      name,
      days,
      time,
      teacherIds: (teacherIds && teacherIds.length) ? teacherIds : [req.user.id]
    });

    await newGroup.save();
    res.status(201).json(newGroup);
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// Guruhga o'quvchi qo'shish
router.post('/:id/add-student', authenticateToken, authorizeRoles('admin', 'registrar', 'teacher'), async (req, res) => {
  try {
    const { studentId } = req.body;
    
    const group = await Group.findById(req.params.id);
    
    if (!group.students.includes(studentId)) {
      group.students.push(studentId);
      await group.save();
      
      await User.findByIdAndUpdate(studentId, { groupId: group._id });
    }

    res.json(group);
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// Guruhdan o'quvchini o'chirish
router.post('/:id/remove-student', authenticateToken, authorizeRoles('admin', 'registrar', 'teacher'), async (req, res) => {
  try {
    const { studentId } = req.body;
    
    const group = await Group.findById(req.params.id);
    group.students = group.students.filter(id => id.toString() !== studentId);
    await group.save();
    
    await User.findByIdAndUpdate(studentId, { groupId: null });

    res.json(group);
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// Admin: Move student from one group to another
router.post('/move-student', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  try {
    const { studentId, toGroupId } = req.body;

    if (!studentId || !toGroupId) return res.status(400).json({ message: 'studentId and toGroupId required' });

    // Remove from old group(s)
    await Group.updateMany({ students: studentId }, { $pull: { students: studentId } });

    // Add to the new group
    const toGroup = await Group.findById(toGroupId);
    if (!toGroup) return res.status(404).json({ message: 'Target group not found' });

    if (!toGroup.students.includes(studentId)) {
      toGroup.students.push(studentId);
      await toGroup.save();
    }

    // Update user's groupId
    await User.findByIdAndUpdate(studentId, { groupId: toGroup._id });

    res.json({ message: 'O\'quvchi muvaffaqiyatli ko\'chirildi', group: toGroup });
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// Add teacher to group (allow multiple groups per teacher)
router.post('/:id/add-teacher', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  try {
    const { teacherId } = req.body;
    const group = await Group.findById(req.params.id);
    if (!group) return res.status(404).json({ message: 'Guruh topilmadi' });

    if (!group.teacherIds.map(String).includes(String(teacherId))) {
      group.teacherIds.push(teacherId);
      await group.save();
    }

    res.json(group);
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// Remove teacher from group
router.post('/:id/remove-teacher', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  try {
    const { teacherId } = req.body;
    const group = await Group.findById(req.params.id);
    if (!group) return res.status(404).json({ message: 'Guruh topilmadi' });

    group.teacherIds = group.teacherIds.filter(id => id.toString() !== teacherId);
    await group.save();

    res.json(group);
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// Guruhni o'zgartirish
router.put('/:id', authenticateToken, authorizeRoles('admin', 'teacher'), async (req, res) => {
  try {
    const { name, days, time } = req.body;
    
    const updatedGroup = await Group.findByIdAndUpdate(
      req.params.id,
      { name, days, time },
      { new: true }
    );

    res.json(updatedGroup);
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// Guruhni o'chirish
router.delete('/:id', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  try {
    await Group.findByIdAndDelete(req.params.id);
    await User.updateMany({ groupId: req.params.id }, { groupId: null });
    res.json({ message: 'Guruh o\'chirildi' });
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

export default router;
