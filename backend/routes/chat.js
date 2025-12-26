import express from 'express';
import Chat from '../models/Chat.js';
import User from '../models/User.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Search users by name/username (for chat search)
router.get('/search-users', authenticateToken, async (req, res) => {
  try {
    const q = (req.query.q || '').trim();
    if (!q) return res.json([]);

    const regex = new RegExp('^' + q, 'i');
    const users = await User.find({
      $or: [
        { fullName: { $regex: regex } },
        { username: { $regex: regex } }
      ]
    }).limit(20).select('fullName username role groupId');

    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Xatolik yuz berdi' });
  }
});

// Get chats for current user
router.get('/', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const chats = await Chat.find({ members: userId })
      .sort({ updatedAt: -1 })
      .populate('members', 'fullName username role')
      .lean();

    // attach lastMessage
    const result = chats.map(c => {
      const last = c.messages && c.messages.length ? c.messages[c.messages.length - 1] : null;
      return { ...c, lastMessage: last };
    });

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Xatolik yuz berdi' });
  }
});

// Create or open private/group chat
router.post('/create', authenticateToken, async (req, res) => {
  try {
    const { memberIds = [], isGroup = false, name } = req.body;
    const userId = req.user.id;

    if (!Array.isArray(memberIds) || memberIds.length === 0) {
      return res.status(400).json({ message: "A'zolar kerak" });
    }

    // Private chat between two users: check existing
    if (!isGroup && memberIds.length === 1) {
      const other = memberIds[0];
      let chat = await Chat.findOne({ isGroup: false, members: { $all: [userId, other], $size: 2 } });
      if (chat) return res.json(chat);
      chat = new Chat({ isGroup: false, members: [userId, other] });
      await chat.save();
      return res.json(chat);
    }

    // Group chat
    const members = Array.from(new Set([userId, ...memberIds]));
    const chat = new Chat({ isGroup: !!isGroup, name: name || 'Guruh', members, admins: [userId] });
    await chat.save();
    res.json(chat);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Xatolik yuz berdi' });
  }
});

// Get messages for chat
router.get('/:chatId/messages', authenticateToken, async (req, res) => {
  try {
    const { chatId } = req.params;
    const userId = req.user.id;
    const chat = await Chat.findById(chatId).populate('messages.sender', 'fullName username');
    if (!chat) return res.status(404).json({ message: 'Chat topilmadi' });
    if (!chat.members.map(String).includes(String(userId))) return res.status(403).json({ message: 'Ruxsat yo\'q' });

    // filter out messages deleted for this user
    const msgs = chat.messages.filter(m => !m.deletedFor?.some(d => String(d) === String(userId)) && !m.deletedForAll);
    res.json(msgs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Xatolik yuz berdi' });
  }
});

// Send message
router.post('/:chatId/message', authenticateToken, async (req, res) => {
  try {
    const { chatId } = req.params;
    const { content, attachments } = req.body;
    const userId = req.user.id;
    const chat = await Chat.findById(chatId);
    if (!chat) return res.status(404).json({ message: 'Chat topilmadi' });
    if (!chat.members.map(String).includes(String(userId))) return res.status(403).json({ message: 'Ruxsat yo\'q' });

    const msg = { sender: userId, content: content || '', attachments: attachments || [] };
    chat.messages.push(msg);
    await chat.save();
    const populated = await Chat.findById(chat._id).populate('messages.sender', 'fullName username');
    const last = populated.messages[populated.messages.length - 1];
    res.json(last);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Xatolik yuz berdi' });
  }
});

// Delete message (scope: me | all)
router.delete('/:chatId/message/:messageId', authenticateToken, async (req, res) => {
  try {
    const { chatId, messageId } = req.params;
    const { scope } = req.query; // 'me' or 'all'
    const userId = req.user.id;
    const chat = await Chat.findById(chatId);
    if (!chat) return res.status(404).json({ message: 'Chat topilmadi' });
    const msg = chat.messages.id(messageId);
    if (!msg) return res.status(404).json({ message: 'Xabar topilmadi' });

    if (scope === 'all') {
      // only sender or chat admin can delete for all
      const isSender = String(msg.sender) === String(userId);
      const isAdmin = chat.admins.map(String).includes(String(userId));
      if (!isSender && !isAdmin) return res.status(403).json({ message: 'Ruxsat yetarli emas' });
      msg.deletedForAll = true;
    } else {
      // delete for self
      msg.deletedFor = msg.deletedFor || [];
      if (!msg.deletedFor.map(String).includes(String(userId))) msg.deletedFor.push(userId);
    }

    await chat.save();
    res.json({ message: 'O\'chirildi' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Xatolik yuz berdi' });
  }
});

// Group management: add/remove members (admins only)
router.post('/:chatId/add-member', authenticateToken, async (req, res) => {
  try {
    const { chatId } = req.params;
    const { memberId } = req.body;
    const userId = req.user.id;
    const chat = await Chat.findById(chatId);
    if (!chat) return res.status(404).json({ message: 'Chat topilmadi' });
    const isAdmin = chat.admins.map(String).includes(String(userId));
    if (!isAdmin) return res.status(403).json({ message: 'Ruxsat yo\'q' });
    if (!chat.members.map(String).includes(String(memberId))) chat.members.push(memberId);
    await chat.save();
    res.json(chat);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Xatolik yuz berdi' });
  }
});

router.post('/:chatId/remove-member', authenticateToken, async (req, res) => {
  try {
    const { chatId } = req.params;
    const { memberId } = req.body;
    const userId = req.user.id;
    const chat = await Chat.findById(chatId);
    if (!chat) return res.status(404).json({ message: 'Chat topilmadi' });
    const isAdmin = chat.admins.map(String).includes(String(userId));
    if (!isAdmin) return res.status(403).json({ message: 'Ruxsat yo\'q' });
    chat.members = chat.members.filter(m => String(m) !== String(memberId));
    chat.admins = chat.admins.filter(a => String(a) !== String(memberId));
    await chat.save();
    res.json(chat);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Xatolik yuz berdi' });
  }
});

export default router;
