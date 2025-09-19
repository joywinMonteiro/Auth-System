 
import { Router } from 'express';
const router = Router();
import { getProfile, getAllUsers, deleteUser } from '../controllers/userController.js';
import { authMiddleware, requireRole } from '../middleware/auth.js';


// get own profile
router.get('/me', authMiddleware, getProfile);

// admin routes
router.get('/', authMiddleware, requireRole('admin'), getAllUsers);
router.delete('/:id', authMiddleware, requireRole('admin'), deleteUser);

export default router;
