import express, { json, urlencoded } from 'express';
import cookieParser from 'cookie-parser';
import pkg from 'passport';
const { passport, initialize } = pkg;
import './config/passport.js';

import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';

const app = express();

app.use(json());
app.use(urlencoded({ extended: true }));
app.use(cookieParser());
app.use(passport.initialize());


// init passport
app.use(initialize());
require('./config/passport')(passport);

// routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// health check
app.get('/health', (req, res) => res.json({ ok: true }));

// error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ message: 'Internal server error' });
});

export default app;
