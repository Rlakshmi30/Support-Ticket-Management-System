
import { Router } from 'express';
import { authenticateToken } from '../middleware/auth.middleware.js';
import {
  addComment,
  getComments
} from '../controllers/comment.controller.js';

const router = Router({ mergeParams: true });

router.use(authenticateToken);

router.post('/', addComment);
router.get('/', getComments);

export default router;
