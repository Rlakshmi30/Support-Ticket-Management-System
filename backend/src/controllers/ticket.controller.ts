
import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware.js';
import * as ticketService from '../services/ticket.service.js';
import {
  createTicketSchema,
  updateTicketSchema
} from '../validators/ticket.validator.js';

// CREATE TICKET
export const createTicket = async (req: AuthRequest, res: Response) => {
  try {
    const data = createTicketSchema.parse(req.body);

    const ticket = await ticketService.createTicketService(
      req.user!.userId,
      data
    );

    return res.status(201).json({
      success: true,
      message: 'Ticket created successfully',
      data: ticket
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// GET ALL TICKETS
export const getTickets = async (req: AuthRequest, res: Response) => {
  try {
    const isAdmin = req.user!.role === 'admin';

    const status = req.query.status as string | undefined;
    const priority = req.query.priority as string | undefined;

    const tickets = await ticketService.getTicketsService(
      req.user!.userId,
      isAdmin,
      status,
      priority
    );

    return res.status(200).json({
      success: true,
      data: tickets
    });
  } catch {
    return res.status(500).json({
      success: false,
      message: 'Could not retrieve tickets'
    });
  }
};

// GET SINGLE TICKET
export const getTicket = async (req: AuthRequest, res: Response) => {
  try {
    const ticketId = req.params.id as string;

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

    return res.status(200).json({
      success: true,
      data: ticket
    });
  } catch {
    return res.status(500).json({
      success: false,
      message: 'Could not retrieve ticket'
    });
  }
};

// UPDATE TICKET
export const updateTicket = async (req: AuthRequest, res: Response) => {
  try {
    const ticketId = req.params.id as string;
    const data = updateTicketSchema.parse(req.body);

    const existing = await ticketService.getTicketService(ticketId);

    if (
      !existing ||
      (req.user!.role !== 'admin' &&
        existing.user_id !== req.user!.userId)
    ) {
      return res.status(404).json({
        success: false,
        message: 'Ticket not found'
      });
    }

    if (req.user!.role !== 'admin' && data.status !== undefined) {
      return res.status(403).json({
        success: false,
        message: 'Only admins can change ticket status'
      });
    }

    const ticket = await ticketService.updateTicketService(
      ticketId,
      data,
      req.user!.userId
    );

    return res.status(200).json({
      success: true,
      message: 'Ticket updated successfully',
      data: ticket
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

export const deleteTicket = async (req: AuthRequest, res: Response) => {
  try {
    const ticketId = req.params.id as string;

    const existing = await ticketService.getTicketService(ticketId);

    if (
      !existing ||
      (req.user!.role !== 'admin' &&
        existing.user_id !== req.user!.userId)
    ) {
      return res.status(404).json({
        success: false,
        message: 'Ticket not found'
      });
    }

    await ticketService.deleteTicketService(ticketId);

    return res.status(200).json({
      success: true,
      message: 'Ticket deleted successfully'
    });
  } catch {
    return res.status(500).json({
      success: false,
      message: 'Could not delete ticket'
    });
  }
};
