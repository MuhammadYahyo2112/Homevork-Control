import express from 'express';
import Submission from '../models/Submission.js';
import User from '../models/User.js';
import { authenticateToken, authorizeRoles } from '../middleware/auth.js';

const router = express.Router();

// Barcha topshiriqlarni olish
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { assignmentId, studentId, status } = req.query;
    
    let filter = {};
    
    if (assignmentId) filter.assignmentId = assignmentId;
    if (studentId) filter.studentId = studentId;
    if (status) filter.status = status;
    
    if (req.user.role === 'student') {
      filter.studentId = req.user.id;
    }

    const submissions = await Submission.find(filter)
      .populate('assignmentId')
      .populate('studentId', 'fullName')
      .sort({ submittedAt: -1 });
    
    res.json(submissions);
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// Vazifa yuborish
router.post('/', authenticateToken, authorizeRoles('student'), async (req, res) => {
  try {
    const { assignmentId, link } = req.body;

    const existingSubmission = await Submission.findOne({
      assignmentId,
      studentId: req.user.id
    });

    if (existingSubmission) {
      existingSubmission.link = link;
      existingSubmission.status = 'submitted';
      existingSubmission.submittedAt = new Date();
      await existingSubmission.save();
      return res.json(existingSubmission);
    }

    const newSubmission = new Submission({
      assignmentId,
      studentId: req.user.id,
      link,
      status: 'submitted'
    });

    await newSubmission.save();
    res.status(201).json(newSubmission);
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// Vazifani tekshirish (ball qo'yish)
router.put('/:id/review', authenticateToken, authorizeRoles('teacher', 'admin'), async (req, res) => {
  try {
    const { score, status, teacherComment } = req.body;

    const submission = await Submission.findById(req.params.id)
      .populate('studentId');

    if (!submission) {
      return res.status(404).json({ message: 'Topshiriq topilmadi' });
    }

    const oldScore = submission.score || 0;
    submission.score = score;
    submission.status = status;
    submission.teacherComment = teacherComment;
    submission.reviewedAt = new Date();
    await submission.save();

    // O'quvchining umumiy ballini yangilash
    if (status === 'approved') {
      const student = await User.findById(submission.studentId._id);
      student.totalScore = student.totalScore - oldScore + score;
      await student.save();
    }

    res.json(submission);
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

export default router;
