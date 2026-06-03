import express from 'express';
import { body } from 'express-validator';
import { register, login, getMe, updateProfile, getAllStudents, updatePlacementStatus } from '../controllers/auth.controller.js';
import { verifyToken } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/register', [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('college').notEmpty().withMessage('College is required')
], register);

router.post('/login', [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required')
], login);

router.get('/me', verifyToken, getMe);
router.put('/profile', verifyToken, updateProfile);
router.get('/students', verifyToken, getAllStudents);
router.put('/students/:userId/placement', verifyToken, updatePlacementStatus);

export default router;
