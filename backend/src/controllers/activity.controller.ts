
import { Request, Response } from 'express';
import * as activityService from '../services/activity.service.js';
import * as ticketRepository from '../repositories/ticket.repository.js';

export const getTicketActivity = async (req: Request, res: Response) => {
  try {
    const ticketId = req.params.ticketId as string;

    const ticket = await ticketRepository.getTicketById(ticketId);

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: 'Ticket not found'
      });
    }

    const isAdmin = req.user?.role === 'admin';
    const isOwner = ticket.user_id === req.user?.userId;

    if (!isAdmin && !isOwner) {
      return res.status(403).json({
        success: false,
        message: 'You are not allowed to view this ticket activity'
      });
    }

    const activities = await activityService.getActivityService(ticketId);

    return res.status(200).json({
      success: true,
      data: activities
    });
  } catch (error) {
    console.error('Get ticket activity error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch ticket activity'
    });
  }
};
