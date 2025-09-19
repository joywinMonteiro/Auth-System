 
import pkg from 'jsonwebtoken';
const { sign, verify } = pkg;

const generateAccessToken = (user) => {
  // short-lived
  const payload = { sub: user._id, role: user.role };
  const opts = { expiresIn: process.env.JWT_ACCESS_EXP || '15m' };
  return sign(payload, process.env.JWT_SECRET, opts);
};

const generateRefreshToken = (user) => {
  // long-lived
  const payload = { sub: user._id };
  const opts = { expiresIn: process.env.JWT_REFRESH_EXP || '7d' };
  return sign(payload, process.env.JWT_SECRET, opts);
};

const verifyToken = (token) => {
  return verify(token, process.env.JWT_SECRET);
};

export  { generateAccessToken, generateRefreshToken, verifyToken };
