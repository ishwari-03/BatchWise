import express from 'express';
import { verifyToken } from '../middleware/auth.middleware.js';
import {
  getCommunities,
  getCommunityById,
  createCommunity,
  joinCommunity,
  leaveCommunity
} from '../controllers/community.controller.js';

const router = express.Router();

router.get('/', getCommunities);
router.get('/:id', getCommunityById);
router.post('/', verifyToken, createCommunity);
router.post('/:id/join', verifyToken, joinCommunity);
router.post('/:id/leave', verifyToken, leaveCommunity);

export default router;
