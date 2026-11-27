
import { pool } from '../config/database.js';

export const createTicket = async (
  userId: string,
  data: {
    title: string;
    description: string;
    category: string;
    priority: string;
  }
) => {
  const result = await pool.query(
    `INSERT INTO tickets (user_id, title, description, category, priority)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [userId, data.title, data.description, data.category, data.priority]
  );

  return result.rows[0];
};

export const getAllTickets = async (
  userId: string,
  isAdmin: boolean,
  status?: string,
  priority?: string
) => {
  const conditions: string[] = [];
  const values: string[] = [];

  if (!isAdmin) {
    values.push(userId);
    conditions.push(`user_id = $${values.length}`);
  }

  if (status) {
    values.push(status);
    conditions.push(`status = $${values.length}`);
  }

  if (priority) {
    values.push(priority);
    conditions.push(`priority = $${values.length}`);
  }

  const whereClause = conditions.length
    ? `WHERE ${conditions.join(' AND ')}`
    : '';

  const result = await pool.query(
    `SELECT * FROM tickets ${whereClause} ORDER BY created_at DESC`,
    values
  );

  return result.rows;
};

export const getTicketById = async (ticketId: string) => {
  const result = await pool.query(
    'SELECT * FROM tickets WHERE id = $1',
    [ticketId]
  );

  return result.rows[0] || null;
};

export const updateTicket = async (
  ticketId: string,
  data: Record<string, unknown>
) => {
  const allowedFields = [
    'title', 'description', 'category', 'priority', 'status'
  ];

  const entries = Object.entries(data).filter(
    ([key, value]) => allowedFields.includes(key) && value !== undefined
  );

  if (entries.length === 0) {
    return getTicketById(ticketId);
  }

  const assignments = entries.map(
    ([key], index) => `${key} = $${index + 1}`
  );

  const values = entries.map(([, value]) => value);
  values.push(ticketId);

  const result = await pool.query(
    `UPDATE tickets
     SET ${assignments.join(', ')}, updated_at = CURRENT_TIMESTAMP
     WHERE id = $${values.length}
     RETURNING *`,
    values
  );

  return result.rows[0] || null;
};

export const deleteTicket = async (ticketId: string) => {
  const result = await pool.query(
    'DELETE FROM tickets WHERE id = $1 RETURNING id',
    [ticketId]
  );

  return result.rowCount !== null && result.rowCount > 0;
};
