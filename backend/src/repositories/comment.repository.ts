
import { pool } from '../config/database.js';

export const createComment = async (
  ticketId: string,
  userId: string,
  content: string
) => {
  const result = await pool.query(
    `INSERT INTO comments (ticket_id, user_id, content)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [ticketId, userId, content]
  );

  return result.rows[0];
};

export const getCommentsByTicket = async (ticketId: string) => {
  const result = await pool.query(
    `SELECT
       comments.id,
       comments.ticket_id,
       comments.user_id,
       comments.content,
       comments.created_at,
       users.name AS user_name,
       users.role AS user_role
     FROM comments
     JOIN users ON comments.user_id = users.id
     WHERE comments.ticket_id = $1
     ORDER BY comments.created_at ASC`,
    [ticketId]
  );

  return result.rows;
};
