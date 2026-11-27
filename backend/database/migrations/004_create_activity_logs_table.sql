CREATE TABLE activity_logs (
    id UUID PRIMARY KEY DEFAULT  gen_random_uuid(),
    ticket_id UUID NOT NULL REFERENCES tickets(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    event_type VARCHAR(50) NOT NULL,
    description TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

CONSTRAINT valid_event_type
CHECK (
    event_type IN (
        'ticket_created',
        'ticket_updated',
        'status_changed',
        'comment_added',
        'ticket_resolved'
    )
)
);
CREATE INDEX idx_activity_logs_ticket_id
ON activity_logs(ticket_id);

CREATE INDEX idx_activity_logs_user_id
ON activity_logs(user_id);