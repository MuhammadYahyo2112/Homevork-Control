import express from 'express';
import Curator from '../models/Curator.js';
import User from '../models/User.js';
import Group from '../models/Group.js';
import Submission from '../models/Submission.js';
import Attendance from '../models/Attendance.js';
import { authenticateToken, authorizeRoles } from '../middleware/auth.js';

const router = express.Router();

// ============================================
// KURATOR MA'LUMOTLARINI OLISH
// ============================================

// Kurator o'z ma'lumotlarini olish
router.get('/me', authenticateToken, authorizeRoles('curator'), async (req, res) => {
  try {
    const curator = await Curator.findOne({ userId: req.user.id })
      .populate({
        path: 'teachers.teacherId',
        select: 'fullName username'
      })
      .populate({
        path: 'teachers.accessibleGroups',
        populate: {
          path: 'students',
          select: 'fullName username totalScore coins'
        }
      });

    if (!curator) {
      return res.status(404).json({ message: 'Kurator topilmadi' });
    }

    res.json(curator);
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// Barcha kuratorlarni olish (Admin)
router.get('/', authenticateToken, authorizeRoles('admin', 'super_admin'), async (req, res) => {
  try {
    const curators = await Curator.find()
      .populate('userId', 'fullName username')
      .populate({
        path: 'teachers.teacherId',
        select: 'fullName username'
      });

    res.json(curators);
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// ============================================
// KURATOR YARATISH VA O'CHIRISH
// ============================================

// Yangi kurator yaratish (Admin)
router.post('/', authenticateToken, authorizeRoles('admin', 'super_admin'), async (req, res) => {
  try {
    const { userId } = req.body;

    // User mavjudligini tekshirish
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'Foydalanuvchi topilmadi' });
    }

    if (user.role !== 'curator') {
      return res.status(400).json({ message: 'Foydalanuvchi kurator emas' });
    }

    // Kurator allaqachon mavjudmi?
    const existingCurator = await Curator.findOne({ userId });
    if (existingCurator) {
      return res.status(400).json({ message: 'Bu foydalanuvchi allaqachon kurator' });
    }

    const curator = new Curator({
      userId,
      teachers: []
    });

    await curator.save();

    const populatedCurator = await Curator.findById(curator._id)
      .populate('userId', 'fullName username');

    res.status(201).json({
      message: 'Kurator muvaffaqiyatli yaratildi',
      curator: populatedCurator
    });
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// Kurator o'z profilini yaratishi (agar foydalanuvchi role === 'curator')
router.post('/self', authenticateToken, authorizeRoles('curator'), async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'Foydalanuvchi topilmadi' });
    if (user.role !== 'curator') return res.status(400).json({ message: 'Siz kurator roliga ega emassiz' });

    const existing = await Curator.findOne({ userId });
    if (existing) return res.status(400).json({ message: 'Kurator allaqachon mavjud' });

    const curator = new Curator({ userId, teachers: [] });
    await curator.save();

    const populated = await Curator.findById(curator._id).populate('userId', 'fullName username');
    res.status(201).json({ message: 'Kurator profili yaratildi', curator: populated });
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// Kuratorni o'chirish (Admin)
router.delete('/:id', authenticateToken, authorizeRoles('admin', 'super_admin'), async (req, res) => {
  try {
    const curator = await Curator.findByIdAndDelete(req.params.id);
    
    if (!curator) {
      return res.status(404).json({ message: 'Kurator topilmadi' });
    }

    res.json({ message: 'Kurator o\'chirildi' });
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// ============================================
// O'QITUVCHILARNI BOSHQARISH
// ============================================

// Kuratorga o'qituvchi qo'shish (Admin)
router.post('/:curatorId/teachers', authenticateToken, authorizeRoles('admin', 'super_admin'), async (req, res) => {
  try {
    const { teacherId, groupIds } = req.body;
    const curator = await Curator.findById(req.params.curatorId);

    if (!curator) {
      return res.status(404).json({ message: 'Kurator topilmadi' });
    }

    // O'qituvchi mavjudligini tekshirish
    const teacher = await User.findById(teacherId);
    if (!teacher || teacher.role !== 'teacher') {
      return res.status(404).json({ message: 'O\'qituvchi topilmadi' });
    }

    // O'qituvchi allaqachon qo'shilganmi?
    const existingTeacher = curator.teachers.find(
      t => t.teacherId.toString() === teacherId
    );

    if (existingTeacher) {
      return res.status(400).json({ message: 'O\'qituvchi allaqachon qo\'shilgan' });
    }

    // Guruhlarni tekshirish
    const validGroupIds = [];
    if (groupIds && groupIds.length > 0) {
      for (const groupId of groupIds) {
        const group = await Group.findById(groupId);
        if (group && group.teacherIds.some(id => id.toString() === teacherId)) {
          validGroupIds.push(groupId);
        }
      }
    }

    curator.teachers.push({
      teacherId,
      accessibleGroups: validGroupIds
    });

    await curator.save();

    const updatedCurator = await Curator.findById(curator._id)
      .populate('teachers.teacherId', 'fullName username')
      .populate('teachers.accessibleGroups');

    res.json({
      message: 'O\'qituvchi qo\'shildi',
      curator: updatedCurator
    });
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// Kuratordan o'qituvchini olib tashlash (Admin)
router.delete('/:curatorId/teachers/:teacherId', authenticateToken, authorizeRoles('admin', 'super_admin'), async (req, res) => {
  try {
    const curator = await Curator.findById(req.params.curatorId);

    if (!curator) {
      return res.status(404).json({ message: 'Kurator topilmadi' });
    }

    curator.teachers = curator.teachers.filter(
      t => t.teacherId.toString() !== req.params.teacherId
    );

    await curator.save();

    const updatedCurator = await Curator.findById(curator._id)
      .populate('teachers.teacherId', 'fullName username')
      .populate('teachers.accessibleGroups');

    res.json({
      message: 'O\'qituvchi olib tashlandi',
      curator: updatedCurator
    });
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// ============================================
// GURUHLARNI BOSHQARISH
// ============================================

// Kuratorga guruh qo'shish (Admin)
router.post('/:curatorId/teachers/:teacherId/groups', authenticateToken, authorizeRoles('admin', 'super_admin'), async (req, res) => {
  try {
    const { groupId } = req.body;
    const curator = await Curator.findById(req.params.curatorId);

    if (!curator) {
      return res.status(404).json({ message: 'Kurator topilmadi' });
    }

    // O'qituvchini topish
    const teacher = curator.teachers.find(
      t => t.teacherId.toString() === req.params.teacherId
    );

    if (!teacher) {
      return res.status(404).json({ message: 'O\'qituvchi kuratorga qo\'shilmagan' });
    }

    // Guruh mavjudligini tekshirish
    const group = await Group.findById(groupId);
    if (!group) {
      return res.status(404).json({ message: 'Guruh topilmadi' });
    }

    // Guruh o'qituvchiga tegishlimi?
    if (!group.teacherIds.some(id => id.toString() === req.params.teacherId)) {
      return res.status(400).json({ message: 'Guruh bu o\'qituvchiga tegishli emas' });
    }

    // Guruh allaqachon qo'shilganmi?
    if (teacher.accessibleGroups.some(g => g.toString() === groupId)) {
      return res.status(400).json({ message: 'Guruh allaqachon qo\'shilgan' });
    }

    teacher.accessibleGroups.push(groupId);
    await curator.save();

    const updatedCurator = await Curator.findById(curator._id)
      .populate('teachers.teacherId', 'fullName username')
      .populate('teachers.accessibleGroups');

    res.json({
      message: 'Guruh qo\'shildi',
      curator: updatedCurator
    });
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// Kuratordan guruhni olib tashlash (Admin)
router.delete('/:curatorId/teachers/:teacherId/groups/:groupId', authenticateToken, authorizeRoles('admin', 'super_admin'), async (req, res) => {
  try {
    const curator = await Curator.findById(req.params.curatorId);

    if (!curator) {
      return res.status(404).json({ message: 'Kurator topilmadi' });
    }

    const teacher = curator.teachers.find(
      t => t.teacherId.toString() === req.params.teacherId
    );

    if (!teacher) {
      return res.status(404).json({ message: 'O\'qituvchi topilmadi' });
    }

    teacher.accessibleGroups = teacher.accessibleGroups.filter(
      g => g.toString() !== req.params.groupId
    );

    await curator.save();

    const updatedCurator = await Curator.findById(curator._id)
      .populate('teachers.teacherId', 'fullName username')
      .populate('teachers.accessibleGroups');

    res.json({
      message: 'Guruh olib tashlandi',
      curator: updatedCurator
    });
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

// ============================================
// O'QUVCHI STATISTIKASI
// ============================================

// O'quvchi statistikasini olish
router.get('/student/:studentId/stats', authenticateToken, authorizeRoles('curator', 'admin', 'super_admin'), async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    // Default: oxirgi 7 kun
    const start = startDate ? new Date(startDate) : new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const end = endDate ? new Date(endDate) : new Date();

    const student = await User.findById(req.params.studentId)
      .populate('groupId', 'name');

    if (!student || student.role !== 'student') {
      return res.status(404).json({ message: 'O\'quvchi topilmadi' });
    }

    // Topshiriqlar statistikasi
    const submissions = await Submission.find({
      studentId: req.params.studentId,
      submittedAt: { $gte: start, $lte: end }
    }).populate('assignmentId', 'title description');

    const submittedCount = submissions.length;
    const checkedCount = submissions.filter(s => s.status === 'checked').length;
    const returnedCount = submissions.filter(s => s.status === 'returned').length;

    // Davomat statistikasi
    const attendance = await Attendance.find({
      studentId: req.params.studentId,
      date: { $gte: start, $lte: end }
    });

    const presentCount = attendance.filter(a => a.status === 'present').length;
    const absentCount = attendance.filter(a => a.status === 'absent').length;

    // Baholar va kommentlar
    const grades = submissions
      .filter(s => s.score !== undefined)
      .map(s => ({
        assignmentTitle: s.assignmentId?.title || 'Topshiriq',
        score: s.score,
        comment: s.comment,
        submittedAt: s.submittedAt,
        checkedAt: s.checkedAt
      }));

    res.json({
      student: {
        _id: student._id,
        fullName: student.fullName,
        username: student.username,
        totalScore: student.totalScore,
        coins: student.coins,
        groupName: student.groupId?.name || 'Guruhsiz'
      },
      period: { start, end },
      homework: {
        submitted: submittedCount,
        checked: checkedCount,
        returned: returnedCount
      },
      attendance: {
        present: presentCount,
        absent: absentCount,
        total: attendance.length
      },
      grades
    });
  } catch (error) {
    res.status(500).json({ message: 'Server xatosi', error: error.message });
  }
});

export default router;
