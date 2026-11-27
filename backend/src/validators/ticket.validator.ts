
import { z } from 'zod';

export const createTicketSchema = z.object({
  title: z.string().min(3).max(200),
  description: z.string().min(5),
  category: z.string().min(2).max(100).default('general'),
  priority: z.enum(['low', 'medium', 'high', 'urgent']).default('medium')
});

export const updateTicketSchema = z.object({
  title: z.string().min(3).max(200).optional(),
  description: z.string().min(5).optional(),
  category: z.string().min(2).max(100).optional(),
  priority: z.enum(['low', 'medium', 'high', 'urgent']).optional(),
  status: z.enum(['open', 'in_progress', 'resolved', 'closed']).optional()
});
