 
import User from '../models/User.js';

export async function getProfile(req, res) {
  const user = req.user;
  res.json({ id: user._id, name: user.name, email: user.email, role: user.role, createdAt: user.createdAt });
}

export async function getAllUsers(req, res) {
  try {
    const users = await User.find().select('-password -refreshTokens -googleId');
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

export async function deleteUser(req, res) {
  try {
    const id = req.params.id;
    await User.findByIdAndDelete(id);
    res.json({ message: 'User deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}
