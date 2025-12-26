import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

// Routes import
import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';
import groupRoutes from './routes/groups.js';
import assignmentRoutes from './routes/assignments.js';
import submissionRoutes from './routes/submissions.js';
import attendanceRoutes from './routes/attendance.js';
import telegramRoutes from './routes/telegram.js';
import shopRoutes from './routes/shop.js';
import houseRoutes from './routes/house.js';
import carsRoutes from './routes/cars.js';
import yoyoRoutes from './routes/yoyo.js';
import chatRoutes from './routes/chat.js';
import curatorRoutes from './routes/curators.js';

dotenv.config();

const app = express();

// CORS configuration
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health check
app.get('/', (req, res) => {
  res.json({ 
    message: 'Homework Control API ishlamoqda!',
    version: '2.0.0',
    status: 'online'
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/groups', groupRoutes);
app.use('/api/assignments', assignmentRoutes);
app.use('/api/submissions', submissionRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/telegram', telegramRoutes);
app.use('/api/shop', shopRoutes);
app.use('/api/house', houseRoutes);
app.use('/api/cars', carsRoutes);
app.use('/api/yoyo', yoyoRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/curators', curatorRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server xatosi:', err);
  res.status(err.status || 500).json({
    message: err.message || 'Server xatosi',
    error: process.env.NODE_ENV === 'development' ? err : {}
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Yo\'nalish topilmadi' });
});

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/homework-control';
const PORT = process.env.PORT || 5000;

mongoose.set('strictQuery', false);

mongoose.connect(MONGODB_URI, {
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
})
  .then(async () => {
    console.log('✅ MongoDB ga muvaffaqiyatli ulandi!');
    console.log(`📊 Database: ${mongoose.connection.name}`);
    
    // Default admin yaratish
    const { createDefaultAdmin } = await import('./utils/createAdmin.js');
    await createDefaultAdmin();
    
    // Server ishga tushirish with port fallback if in use
    let server;
    const startServer = (port) => {
      server = app.listen(port, () => {
        console.log(`\n🚀 Server ${port} portda ishlamoqda!`);
        console.log(`🌐 API: http://localhost:${port}`);
        console.log(`📝 Health check: http://localhost:${port}/\n`);
      });

      server.on('error', async (err) => {
        if (err.code === 'EADDRINUSE') {
          console.warn(`⚠️ Port ${port} band. ${port + 1} portga o'zgartirilmoqda...`);
          startServer(port + 1);
        } else {
          console.error('Server error:', err);
          process.exit(1);
        }
      });
    };

    startServer(PORT);
  })
  .catch((err) => {
    console.error('❌ MongoDB ulanish xatosi:', err.message);
    console.error('\n💡 MongoDB ishga tushirilganiga ishonch hosil qiling:');
    console.error('   - Local: mongod');
    console.error('   - Cloud: MongoDB Atlas connection string\n');
    process.exit(1);
  });

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n⏳ Server to\'xtatilmoqda...');
  await mongoose.connection.close();
  console.log('✅ MongoDB ulanishi yopildi');
  process.exit(0);
});

export default app;
