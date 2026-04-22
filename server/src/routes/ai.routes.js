import express from 'express';
import { verifyToken } from '../middleware/auth.middleware.js';
import { chat } from '../controllers/ai.controller.js';

const router = express.Router();

router.post('/chat', verifyToken, chat);

export default router;
