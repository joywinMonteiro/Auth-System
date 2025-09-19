import { Router } from 'express';
const router = Router();
import { body } from 'express-validator';
import passport from 'passport';
// const { authenticate } = pkg;

import { register, login, refresh, logout, forgotPassword, resetPassword, googleAuthRedirect } from '../controllers/authController.js';
import { authMiddleware } from '../middleware/auth.js';

// Register
router.post(
  '/register',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email required'),
    body('password').isLength({ min: 6 }).withMessage('Password min 6 chars')
  ],
  register
);

// Login
router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Valid email required'),
    body('password').notEmpty().withMessage('Password required')
  ],
  login
);

// Refresh
router.post('/refresh', refresh);

// Logout
router.post('/logout', logout);

// Forgot / Reset
router.post('/forgot', forgotPassword);
router.post('/reset/:userId/:token', resetPassword);

// Google OAuth
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get('/google/callback', passport.authenticate('google', { session: false, failureRedirect: '/login' }), googleAuthRedirect);

router.get('/me', authMiddleware, (req, res) => {
  res.json({ user: req.user });
});



export default router;
 
