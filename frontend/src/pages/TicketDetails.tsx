
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

interface Ticket {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: string;
  status: string;
}

interface Comment {
  id: string;
  content: string;
  user_name: string;
  user_role: string;
  created_at: string;
}

interface Activity {
  id: string;
  event_type: string;
  description: string;
  user_name: string;
  created_at: string;
}

export default function TicketDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [comment, setComment] = useState('');
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    title: '',
    description: '',
    category: '',
    priority: 'medium'
  });

  const fetchDetails = async () => {
    try {
      const [ticketRes, commentRes, activityRes] =
        await Promise.all([
          api.get(`/tickets/${id}`),
          api.get(`/tickets/${id}/comments`),
          api.get(`/tickets/${id}/activity`)
        ]);

      const data = ticketRes.data.data;

      setTicket(data);
      setComments(commentRes.data.data);
      setActivities(activityRes.data.data);

      setForm({
        title: data.title,
        description: data.description,
        category: data.category,
        priority: data.priority
      });

      setError('');
    } catch {
      setError('Failed to load ticket details.');
    }
  };

  useEffect(() => {
    fetchDetails();
  }, [id]);

  const addComment = async (e: FormEvent) => {
    e.preventDefault();

    if (!comment.trim()) return;

    try {
      await api.post(`/tickets/${id}/comments`, {
        content: comment
      });

      setComment('');
      fetchDetails();
    } catch {
      setError('Failed to add comment.');
    }
  };

  const updateTicket = async (e: FormEvent) => {
    e.preventDefault();

    try {
      await api.patch(`/tickets/${id}`, form);

      setEditing(false);
      fetchDetails();
    } catch {
      setError('Failed to update ticket.');
    }
  };

  if (!ticket) {
    return (
      <div className="container py-5">
        <button
          className="btn btn-outline-primary mb-3"
          onClick={() => navigate(-1)}
        >
          Back to Dashboard
        </button>
        <p>{error || 'Loading ticket...'}</p>
      </div>
    );
  }

  return (
    <div className="container py-4">

      <button
        className="btn btn-outline-primary mb-4"
        onClick={() => navigate(-1)}
      >
        ← Back to Dashboard
      </button>

      {error && (
        <div className="alert alert-danger">{error}</div>
      )}

      <div className="card p-4 mb-4">

        <div className="d-flex justify-content-between">
          <h2>{ticket.title}</h2>

          <button
            className="btn btn-outline-primary"
            onClick={() => setEditing(!editing)}
          >
            {editing ? 'Cancel' : 'Edit Ticket'}
          </button>
        </div>

        <p className="text-muted">{ticket.description}</p>

        <div className="d-flex flex-wrap gap-3">
          <span>Category: {ticket.category}</span>

          <span className={`priority-${ticket.priority}`}>
            {ticket.priority}
          </span>

          <span className={`status-${ticket.status}`}>
            {ticket.status.replace('_', ' ')}
          </span>
        </div>

        {editing && (
          <form onSubmit={updateTicket} className="mt-4">

            <label className="form-label">Title</label>
            <input
              className="form-control mb-3"
              value={form.title}
              onChange={e =>
                setForm({ ...form, title: e.target.value })
              }
              minLength={3}
              required
            />

            <label className="form-label">Description</label>
            <textarea
              className="form-control mb-3"
              value={form.description}
              onChange={e =>
                setForm({
                  ...form,
                  description: e.target.value
                })
              }
              minLength={5}
              required
            />

            <label className="form-label">Category</label>
            <input
              className="form-control mb-3"
              value={form.category}
              onChange={e =>
                setForm({ ...form, category: e.target.value })
              }
              minLength={2}
              required
            />

            <label className="form-label">Priority</label>
            <select
              className="form-select mb-3"
              value={form.priority}
              onChange={e =>
                setForm({ ...form, priority: e.target.value })
              }
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>

            <button className="btn btn-primary">
              Save Changes
            </button>

          </form>
        )}

      </div>

      <div className="row g-4">

        <div className="col-lg-7">
          <div className="card p-4">

            <h4>Comments</h4>

            {comments.length === 0 && (
              <p className="text-muted">No comments yet.</p>
            )}

            {comments.map(item => (
              <div className="comment-box" key={item.id}>

                <strong>{item.user_name}</strong>

                <span className="badge bg-secondary ms-2">
                  {item.user_role}
                </span>

                <p className="mt-2 mb-1">{item.content}</p>

                <small className="text-muted">
                  {new Date(item.created_at).toLocaleString()}
                </small>

              </div>
            ))}

            <form onSubmit={addComment} className="mt-3">

              <textarea
                className="form-control mb-3"
                placeholder="Write a comment..."
                value={comment}
                onChange={e => setComment(e.target.value)}
                maxLength={2000}
                required
              />

              <button className="btn btn-primary">
                Add Comment
              </button>

            </form>

          </div>
        </div>

        <div className="col-lg-5">
          <div className="card p-4">

            <h4>Activity Timeline</h4>

            {activities.length === 0 && (
              <p className="text-muted">No activity yet.</p>
            )}

            {activities.map(item => (
              <div className="timeline-item" key={item.id}>

                <strong>
                  {item.event_type.replaceAll('_', ' ')}
                </strong>

                <p className="mb-1">{item.description}</p>

                <small className="text-muted">
                  {item.user_name || 'System'}
                  {' · '}
                  {new Date(item.created_at).toLocaleString()}
                </small>

              </div>
            ))}

          </div>
        </div>

      </div>

    </div>
  );
}
