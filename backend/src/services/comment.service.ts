
import * as commentRepository from '../repositories/comment.repository.js';
import { logActivity } from './activity.service.js';

export const createCommentService = async (
  ticketId: string,
  userId: string,
  content: string
) => {
  const comment = await commentRepository.createComment(
    ticketId,
    userId,
    content
  );

  await logActivity(
    ticketId,
    userId,
    'comment_added',
    'A comment was added to the ticket'
  );

  return comment;
};

export const getCommentsService = (ticketId: string) => {
  return commentRepository.getCommentsByTicket(ticketId);
};
