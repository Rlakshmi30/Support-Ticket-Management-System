
import { pool } from '../config/database.js';

export const createActivityLog = async (
  ticketId: string,
  userId: string,
  eventType: string,
  description: string
) => {
  const result = await pool.query(
    `INSERT INTO activity_logs
      (ticket_id, user_id, event_type, description)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [ticketId, userId, eventType, description]
  );

  return result.rows[0];
};

export const getActivityLogs = async (ticketId: string) => {
  const result = await pool.query(
    `SELECT activity_logs.*, users.name AS user_name
     FROM activity_logs
     LEFT JOIN users ON activity_logs.user_id = users.id
     WHERE activity_logs.ticket_id = $1
     ORDER BY activity_logs.created_at DESC`,
    [ticketId]
  );

  return result.rows;
};
