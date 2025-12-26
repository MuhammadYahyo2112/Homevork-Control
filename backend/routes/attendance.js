import express from 'express';
import Attendance from '../models/Attendance.js';
import Group from '../models/Group.js';
import User from '../models/User.js';
import House from '../models/House.js';
import { authenticateToken, authorizeRoles } from '../middleware/auth.js';

const router = express.Router();

// Davomat olish (O'qituvchi)
router.post('/', authenticateToken, authorizeRoles('teacher', 'admin'), async (req, res) => {
  try {
    const { groupId, studentId, date, lessonNumber, present } = req.body;

    const existingAttendance = await Attendance.findOne({
      groupId,
      studentId,
      date,
      lessonNumber
    });

    if (existingAttendance) {
      existingAttendance.present = present;
      await existingAttendance.save();
      
      // Agar present bo'lsa, coin berish
      if (present) {
        const house = await House.findOne({ userId: studentId });
        if (house) {
          house.coins += house.dailyCoinsRate;
          await house.save();
        }
      }
      
      return res.json(existingAttendance);
    }

    const attendance = new Attendance({
      groupId,
      studentId,
      date,
      lessonNumber,
      present,
      month: new Date(date).getMonth() + 1,
      year: new Date(date).getFullYear(),
      createdBy: req.user.id
    });

    await attendance.save();
    
    // Agar present bo'lsa, coin berish
    if (present) {
      const house = await House.findOne({ userId: studentId });
      if (house) {
        house.coins += house.dailyCoinsRate;
        await house.save();
      }
    }
    
    res.status(201).json(attendance);
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// Guruh davomatini olish
router.get('/group/:groupId', authenticateToken, async (req, res) => {
  try {
    const { month, year } = req.query;
    const currentMonth = month || new Date().getMonth() + 1;
    const currentYear = year || new Date().getFullYear();

    const attendance = await Attendance.find({
      groupId: req.params.groupId,
      month: parseInt(currentMonth),
      year: parseInt(currentYear)
    })
    .populate('studentId', 'fullName')
    .sort({ date: 1, lessonNumber: 1 });

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// O'quvchi davomatini olish
router.get('/student/:studentId', authenticateToken, async (req, res) => {
  try {
    const { month, year } = req.query;
    const currentMonth = month || new Date().getMonth() + 1;
    const currentYear = year || new Date().getFullYear();

    const attendance = await Attendance.find({
      studentId: req.params.studentId,
      month: parseInt(currentMonth),
      year: parseInt(currentYear)
    })
    .populate('groupId', 'name')
    .sort({ date: 1, lessonNumber: 1 });

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// Davomat statistikasi
router.get('/stats/:studentId', authenticateToken, async (req, res) => {
  try {
    const { month, year } = req.query;
    const currentMonth = month || new Date().getMonth() + 1;
    const currentYear = year || new Date().getFullYear();

    const attendance = await Attendance.find({
      studentId: req.params.studentId,
      month: parseInt(currentMonth),
      year: parseInt(currentYear)
    });

    const total = attendance.length;
    const present = attendance.filter(a => a.present).length;
    const absent = total - present;
    const percentage = total > 0 ? Math.round((present / total) * 100) : 0;

    res.json({ total, present, absent, percentage });
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// Davomatni o'chirish
router.delete('/:id', authenticateToken, authorizeRoles('teacher', 'admin'), async (req, res) => {
  try {
    await Attendance.findByIdAndDelete(req.params.id);
    res.json({ message: 'Davomat o\'chirildi' });
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// Oylik davomat hisoboti
router.get('/report/:groupId', authenticateToken, async (req, res) => {
  try {
    const { month, year } = req.query;
    const currentMonth = month || new Date().getMonth() + 1;
    const currentYear = year || new Date().getFullYear();

    const group = await Group.findById(req.params.groupId).populate('students', 'fullName');
    
    const attendanceData = await Attendance.aggregate([
      {
        $match: {
          groupId: group._id,
          month: parseInt(currentMonth),
          year: parseInt(currentYear)
        }
      },
      {
        $group: {
          _id: '$studentId',
          total: { $sum: 1 },
          present: { $sum: { $cond: ['$present', 1, 0] } }
        }
      }
    ]);

    const report = group.students.map(student => {
      const stats = attendanceData.find(a => a._id.toString() === student._id.toString()) || { total: 0, present: 0 };
      return {
        studentId: student._id,
        fullName: student.fullName,
        total: stats.total,
        present: stats.present,
        absent: stats.total - stats.present,
        percentage: stats.total > 0 ? Math.round((stats.present / stats.total) * 100) : 0
      };
    });

    res.json(report);
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

export default router;
