import express from 'express';
import Assignment from '../models/Assignment.js';
import { authenticateToken, authorizeRoles } from '../middleware/auth.js';

const router = express.Router();

// Barcha vazifalarni olish
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { groupId } = req.query;
    
    let filter = {};
    if (groupId) {
      filter.groupId = groupId;
    }

    const assignments = await Assignment.find(filter)
      .populate('groupId', 'name')
      .populate('createdBy', 'fullName')
      .sort({ createdAt: -1 });
    
    res.json(assignments);
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// Vazifa yaratish
router.post('/', authenticateToken, authorizeRoles('admin', 'teacher'), async (req, res) => {
  try {
    const { title, description, lessonNumber, groupId, deadline } = req.body;

    const newAssignment = new Assignment({
      title,
      description,
      lessonNumber,
      groupId,
      deadline,
      createdBy: req.user.id
    });

    await newAssignment.save();
    res.status(201).json(newAssignment);
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// Vazifani o'zgartirish
router.put('/:id', authenticateToken, authorizeRoles('admin', 'teacher'), async (req, res) => {
  try {
    const { title, description, lessonNumber, deadline } = req.body;
    
    const updatedAssignment = await Assignment.findByIdAndUpdate(
      req.params.id,
      { title, description, lessonNumber, deadline },
      { new: true }
    );

    res.json(updatedAssignment);
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// Vazifani o'chirish
router.delete('/:id', authenticateToken, authorizeRoles('admin', 'teacher'), async (req, res) => {
  try {
    await Assignment.findByIdAndDelete(req.params.id);
    res.json({ message: 'Vazifa o\'chirildi' });
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

export default router;
