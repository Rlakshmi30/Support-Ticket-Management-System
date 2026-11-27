
import { Router } from 'express';
import { authenticateToken } from '../middleware/auth.middleware.js';

import {
  createTicket,
  getTickets,
  getTicket,
  updateTicket,
  deleteTicket
} from '../controllers/ticket.controller.js';

import commentRoutes from './comment.routes.js';
import activityRoutes from './activity.routes.js';

const router = Router();

router.use(authenticateToken);

router.post('/', createTicket);
router.get('/', getTickets);

router.use('/:ticketId/comments', commentRoutes);
router.use('/:ticketId/activity', activityRoutes);

router.get('/:id', getTicket);
router.patch('/:id', updateTicket);
router.delete('/:id', deleteTicket);

export default router;
