import express from 'express';
import { verifyToken } from '../middleware/auth.middleware.js';
import {
  getPosts,
  createPost,
  getPostById,
  updatePost,
  deletePost,
  toggleUpvote,
  addComment,
  getUserComments,
  getUserPosts
} from '../controllers/post.controller.js';

const router = express.Router();

router.get('/', getPosts);
router.get('/me', verifyToken, getUserPosts);
router.get('/comments/me', verifyToken, getUserComments);
router.post('/', verifyToken, createPost);
router.get('/:id', getPostById);
router.put('/:id', verifyToken, updatePost);
router.delete('/:id', verifyToken, deletePost);
router.post('/:id/upvote', verifyToken, toggleUpvote);
router.post('/:id/comments', verifyToken, addComment);

export default router;
