
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

interface Ticket {
    id: string;
    title: string;
    description: string;
    category: string;
    priority: string;
    status: string;
    created_at: string;
}

export default function Dashboard() {
    const navigate = useNavigate();

    const user = JSON.parse(
        sessionStorage.getItem('user') || '{}'
    );

    const isAdmin = user.role === 'admin';

    const [tickets, setTickets] = useState<Ticket[]>([]);
    const [status, setStatus] = useState('');
    const [priority, setPriority] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [error, setError] = useState('');

    const [form, setForm] = useState({
        title: '',
        description: '',
        category: 'Technical',
        priority: 'medium'
    });

    const fetchTickets = async () => {
        try {
            const response = await api.get('/tickets', {
                params: {
                    status: status || undefined,
                    priority: priority || undefined
                }
            });

            setTickets(response.data.data);
            setError('');
        } catch {
            setError('Failed to load tickets.');
        }
    };

    useEffect(() => {
        fetchTickets();
    }, [status, priority]);

    const createTicket = async (e: FormEvent) => {
        e.preventDefault();

        try {
            await api.post('/tickets', form);

            setShowForm(false);
            setForm({
                title: '',
                description: '',
                category: 'Technical',
                priority: 'medium'
            });

            fetchTickets();
        } catch (err) {
  console.error('Ticket creation error:', err);
  setError('Failed to create ticket.');
}
    };

    const deleteTicket = async (id: string) => {
        if (!window.confirm('Delete this ticket?')) return;

        try {
            await api.delete(`/tickets/${id}`);
            fetchTickets();
        } catch {
            setError('Failed to delete ticket.');
        }
    };

    const updateStatus = async (id: string, value: string) => {
        try {
            await api.patch(`/tickets/${id}`, {
                status: value
            });

            fetchTickets();
        } catch {
            setError('Failed to update status.');
        }
    };

    const updatePriority = async (id: string, value: string) => {
        try {
            await api.patch(`/tickets/${id}`, {
                priority: value
            });

            fetchTickets();
        } catch {
            setError('Failed to update priority.');
        }
    };

    const logout = () => {
        sessionStorage.removeItem('token');
        sessionStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <div className="dashboard-layout">

            <aside className="sidebar">
                <h3>SupportDesk</h3>
                <p className="sidebar-subtitle">
                    Ticket Management System
                </p>

                <hr />

                <p>Dashboard</p>
                <p>{isAdmin ? 'All Tickets' : 'My Tickets'}</p>

                <button
                    className="btn btn-outline-light mt-4"
                    onClick={logout}
                >
                    Logout
                </button>
            </aside>

            <main className="dashboard-content">

                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h2>{isAdmin ? 'Admin Dashboard' : 'My Dashboard'}</h2>
                        <p className="text-muted">
                            Welcome, {user.name}
                        </p>
                    </div>

                    {!isAdmin && (
                        <button
                            className="btn btn-primary"
                            type="button"
                            onClick={() => setShowForm(prev => !prev)}
                        >
                            + Create Ticket
                        </button>
                    )}
                </div>

                {error && (
                    <div className="alert alert-danger">{error}</div>
                )}

                <div className="row g-3 mb-4">
                    {[
                        { label: 'Total Tickets', value: tickets.length },
                        {
                            label: 'Open',
                            value: tickets.filter(t => t.status === 'open').length
                        },
                        {
                            label: 'In Progress',
                            value: tickets.filter(t => t.status === 'in_progress').length
                        },
                        {
                            label: 'Resolved',
                            value: tickets.filter(t => t.status === 'resolved').length
                        }
                    ].map(item => (
                        <div className="col-md-3" key={item.label}>
                            <div className="stat-card">
                                <p>{item.label}</p>
                                <h2>{item.value}</h2>
                            </div>
                        </div>
                    ))}
                </div>

                {showForm && (
                    <div className="card p-4 mb-4">
                        <h4>Create New Ticket</h4>

                        <form onSubmit={createTicket}>

                            <input
                                className="form-control mb-3"
                                placeholder="Ticket title"
                                value={form.title}
                                onChange={e =>
                                    setForm({ ...form, title: e.target.value })
                                }
                                minLength={3}
                                required
                            />

                            <textarea
                                className="form-control mb-3"
                                placeholder="Describe your issue"
                                value={form.description}
                                onChange={e =>
                                    setForm({ ...form, description: e.target.value })
                                }
                                minLength={5}
                                required
                            />

                            <select
                                className="form-select mb-3"
                                value={form.category}
                                onChange={e =>
                                    setForm({ ...form, category: e.target.value })
                                }
                            >
                                <option>Technical</option>
                                <option>Billing</option>
                                <option>Account</option>
                                <option>General</option>
                            </select>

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

                            <button type="submit" className="btn btn-primary">
                                Submit Ticket
                            </button>

                        </form>
                    </div>
                )}

                <div className="card p-4">

                    <h4>{isAdmin ? 'All Tickets' : 'My Tickets'}</h4>

                    <div className="d-flex gap-3 my-3">

                        <select
                            className="form-select"
                            value={status}
                            onChange={e => setStatus(e.target.value)}
                        >
                            <option value="">All Statuses</option>
                            <option value="open">Open</option>
                            <option value="in_progress">In Progress</option>
                            <option value="resolved">Resolved</option>
                            <option value="closed">Closed</option>
                        </select>

                        <select
                            className="form-select"
                            value={priority}
                            onChange={e => setPriority(e.target.value)}
                        >
                            <option value="">All Priorities</option>
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                            <option value="urgent">Urgent</option>
                        </select>

                    </div>

                    <div className="table-responsive">
                        <table className="table align-middle">
                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th>Category</th>
                                    <th>Priority</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {tickets.map(ticket => (
                                    <tr key={ticket.id}>
                                        <td>{ticket.title}</td>
                                        <td>{ticket.category}</td>

                                        <td>
                                            {isAdmin ? (
                                                <select
                                                    className="form-select form-select-sm"
                                                    value={ticket.priority}
                                                    onChange={e =>
                                                        updatePriority(ticket.id, e.target.value)
                                                    }
                                                >
                                                    <option value="low">Low</option>
                                                    <option value="medium">Medium</option>
                                                    <option value="high">High</option>
                                                    <option value="urgent">Urgent</option>
                                                </select>
                                            ) : (
                                                <span className={`priority-${ticket.priority}`}>
                                                    {ticket.priority}
                                                </span>
                                            )}
                                        </td>

                                        <td>
                                            {isAdmin ? (
                                                <select
                                                    className="form-select form-select-sm"
                                                    value={ticket.status}
                                                    onChange={e =>
                                                        updateStatus(ticket.id, e.target.value)
                                                    }
                                                >
                                                    <option value="open">Open</option>
                                                    <option value="in_progress">In Progress</option>
                                                    <option value="resolved">Resolved</option>
                                                    <option value="closed">Closed</option>
                                                </select>
                                            ) : (
                                                <span className={`status-${ticket.status}`}>
                                                    {ticket.status.replace('_', ' ')}
                                                </span>
                                            )}
                                        </td>

                                        <td>
                                            <div className="d-flex gap-2">
                                                <button
                                                    className="btn btn-sm btn-outline-primary"
                                                    onClick={() =>
                                                        navigate(`/tickets/${ticket.id}`)
                                                    }
                                                >
                                                    View
                                                </button>

                                                <button
                                                    className="btn btn-sm btn-outline-danger"
                                                    onClick={() => deleteTicket(ticket.id)}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {tickets.length === 0 && (
                            <p className="text-center text-muted">
                                No tickets found.
                            </p>
                        )}
                    </div>

                </div>
            </main>
        </div>
    );
}
