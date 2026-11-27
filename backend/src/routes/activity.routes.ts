
import { Router } from 'express';
import { authenticateToken } from '../middleware/auth.middleware.js';
import { getTicketActivity } from '../controllers/activity.controller.js';

const router = Router({ mergeParams: true });

router.use(authenticateToken);
router.get('/', getTicketActivity);

export default router;
