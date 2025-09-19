import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import passport from 'passport';
import './config/passport.js';   // 🔑 this loads your GoogleStrategy

import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';
import connectDB from './config/db.js';

connectDB()
const app = express();
app.use(express.json());

// 🔑 must come BEFORE routes
app.use(passport.initialize());

// routes
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
