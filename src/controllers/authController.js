 
import pkg from 'bcryptjs';
const { hash, compare, bcrypt } = pkg;
import { validationResult } from 'express-validator';
import { v4 as uuidv4 } from 'uuid';
import User from '../models/User.js';
import Token from '../models/Token.js';
import { generateAccessToken, generateRefreshToken } from '../utils/token.js';
import { sendMail } from '../utils/mailer.js';
import verify  from 'jsonwebtoken';

const SALT_ROUNDS = 10;

export async function register(req, res) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const {name, email, password, role} = req.body;
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: 'Email already registered' });

    const hashed = await hash(password, SALT_ROUNDS);
    user = new User({ name, email, password: hashed, role });
    await user.save();

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    // store refresh token
    user.refreshTokens.push({ token: refreshToken, createdAt: new Date() });
    await user.save();

    res.json({ user: { id: user._id, name: user.name, email: user.email, role: user.role }, accessToken, refreshToken });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    if (!user.password) return res.status(400).json({ message: 'Use social login for this account' });

    const match = await compare(password, user.password);
    if (!match) return res.status(400).json({ message: 'Invalid credentials' });

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);
    user.refreshTokens.push({ token: refreshToken, createdAt: new Date() });
    await user.save();

    res.json({ accessToken, refreshToken, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

export async function logout(req, res) {
  try {
    // client should send refresh token to be removed
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(400).json({ message: 'Refresh token required' });

    let payload;
    try { payload = verify(refreshToken, process.env.JWT_SECRET); } catch (e) { /* ignore */ }

    if (payload) {
      const user = await User.findById(payload.sub);
      if (user) {
        user.refreshTokens = user.refreshTokens.filter((r) => r.token !== refreshToken);
        await user.save();
      }
    }

    res.json({ message: 'Logged out' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

export async function forgotPassword(req, res) {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: 'Email required' });

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(200).json({ message: 'If that email exists you will receive a reset link' });
    }

    // remove old tokens
    await Token.deleteMany({ userId: user._id, type: 'passwordReset' });

    // create reset token
    const token = uuidv4();
    const expiresAt = new Date(Date.now() + 1000 * 60 * 60); // 1 hour

    await Token.create({ userId: user._id, token, type: 'passwordReset', expiresAt });

    const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/reset-password?token=${token}&id=${user._id}`;

    await sendMail({
      to: user.email,
      subject: 'Password Reset',
      text: `Reset your password: ${resetUrl}`,
      html: `<p>Click to reset password: <a href="${resetUrl}">${resetUrl}</a></p>`
    });

    res.json({ message: 'If that email exists you will receive a reset link' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

export async function resetPassword(req, res) {
  try {
    const { userId, token } = req.params;
    const { password } = req.body;
    console.log(password)
    console.log(userId, token)
    const stored = await User.find({ userId });
    console.log(stored)
    if (!stored || stored.expiresAt < new Date()) return res.status(400).json({ message: 'Invalid or expired token' });

    const user = await User.findById(userId);
    if (!user) return res.status(400).json({ message: 'User not found' });

    const hashed = await hash(password, SALT_ROUNDS);
    user.password = hashed;
    await user.save();

    await User.deleteMany({ userId, type: 'passwordReset' });

    res.json({ message: 'Password reset successful' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

// Google OAuth handlers
export function googleAuthRedirect(req, res) {
  // After Passport authenticates, we issue tokens and redirect to FRONTEND_URL with tokens
  // Passport attaches user on req.user
  if (!req.user) return res.status(500).json({ message: 'No user from Google' });

  const accessToken = generateAccessToken(req.user);
  const refreshToken = generateRefreshToken(req.user);

  // store refresh token
  req.user.refreshTokens.push({ token: refreshToken, createdAt: new Date() });
  req.user.save().then(() => {
    // redirect user to frontend with tokens (use query params)
    const redirectUrl = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/oauth-callback?accessToken=${accessToken}&refreshToken=${refreshToken}`;
    return res.redirect(redirectUrl);
  }).catch((err) => {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  });
}
