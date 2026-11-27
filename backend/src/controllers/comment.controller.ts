
import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware.js';
import * as commentService from '../services/comment.service.js';
import * as ticketService from '../services/ticket.service.js';
import { createCommentSchema } from '../validators/comment.validator.js';

// ADD COMMENT
export const addComment = async (req: AuthRequest, res: Response) => {
  try {
    const ticketId = req.params.ticketId as string;
    const data = createCommentSchema.parse(req.body);

    const ticket = await ticketService.getTicketService(ticketId);

    if (
      !ticket ||
      (req.user!.role !== 'admin' &&
        ticket.user_id !== req.user!.userId)
    ) {
      return res.status(404).json({
        success: false,
        message: 'Ticket not found'
      });
    }

    const comment = await commentService.createCommentService(
      ticketId,
      req.user!.userId,
      data.content
    );

    return res.status(201).json({
      success: true,
      message: 'Comment added successfully',
      data: comment
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// GET TICKET COMMENTS
export const getComments = async (req: AuthRequest, res: Response) => {
  try {
    const ticketId = req.params.ticketId as string;

    const ticket = await ticketService.getTicketService(ticketId);

    if (
      !ticket ||
      (req.user!.role !== 'admin' &&
        ticket.user_id !== req.user!.userId)
    ) {
      return res.status(404).json({
        success: false,
        message: 'Ticket not found'
      });
    }

    const comments = await commentService.getCommentsService(ticketId);

    return res.status(200).json({
      success: true,
      data: comments
    });
  } catch {
    return res.status(500).json({
      success: false,
      message: 'Could not retrieve comments'
    });
  }
};
