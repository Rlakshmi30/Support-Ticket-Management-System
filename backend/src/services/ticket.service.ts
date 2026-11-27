
import * as ticketRepository from '../repositories/ticket.repository.js';
import { logActivity } from './activity.service.js';

export const createTicketService = async (
  userId: string,
  data: {
    title: string;
    description: string;
    category: string;
    priority: string;
  }
) => {
  const ticket = await ticketRepository.createTicket(userId, data);

  await logActivity(
    ticket.id,
    userId,
    'ticket_created',
    'Ticket was created'
  );

  return ticket;
};

export const getTicketsService = (
  userId: string,
  isAdmin: boolean,
  status?: string,
  priority?: string
) => {
  return ticketRepository.getAllTickets(userId, isAdmin, status, priority);
};

export const getTicketService = (ticketId: string) => {
  return ticketRepository.getTicketById(ticketId);
};

export const updateTicketService = async (
  ticketId: string,
  data: Record<string, unknown>,
  userId: string
) => {
  const existingTicket = await ticketRepository.getTicketById(ticketId);

  if (!existingTicket) return null;

  const updatedTicket = await ticketRepository.updateTicket(ticketId, data);

  if (!updatedTicket) return null;

  await logActivity(
    ticketId,
    userId,
    'ticket_updated',
    'Ticket details were updated'
  );

  if (data.status !== undefined && data.status !== existingTicket.status) {
    await logActivity(
      ticketId,
      userId,
      'status_changed',
      `Ticket status changed from ${existingTicket.status} to ${data.status}`
    );
  }

  if (data.status === 'resolved' && existingTicket.status !== 'resolved') {
    await logActivity(
      ticketId,
      userId,
      'ticket_resolved',
      'Ticket was resolved'
    );
  }

  return updatedTicket;
};

export const deleteTicketService = (ticketId: string) => {
  return ticketRepository.deleteTicket(ticketId);
};
