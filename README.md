# Support Ticket Management System

## About the Project

This is a full-stack web application developed as part
of a Full Stack Developer Technical Assignment.
The main purpose of this project is to allow users
to raise support tickets and track their progress.
Admins can view, manage and resolve these tickets.

## Technologies Used

Frontend:

- React.js
- TypeScript
- Bootstrap
- HTML and CSS
- Axios

Backend:

- Node.js
- Express.js
- TypeScript
- JWT
- bcryptjs
- Zod

Database:

- PostgreSQL

Tools:

- Postman
- Git and GitHub
- Visual Studio Code

## Project Features

User:

- Register and login
- Create support tickets
- View, edit and delete personal tickets
- Track ticket status
- Add comments
- View ticket activity history

Admin:

- View all support tickets
- Filter tickets by status and priority
- Update ticket status and priority
- Respond to comments
- Manage and resolve tickets

## Ticket Status

- Open
- In Progress
- Resolved
- Closed

## Ticket Priority

- Low
- Medium
- High
- Urgent

## Project Structure

The project is divided into two main folders:

- backend: Contains APIs, authentication, business
  logic and database operations.
- frontend: Contains the user interface and
  frontend application logic.

Both folders have separate README files containing
their setup instructions and other details.

## How the Project Works

The user interacts with the React frontend.
The frontend sends API requests to the Express backend.
The backend processes these requests, checks user
permissions and performs the required database operations.
PostgreSQL is used to store application data.

## Database Design

The database contains four main tables:

- users: Stores user information and roles.
- tickets: Stores support ticket information.
- comments: Stores comments related to tickets.
- activity_logs: Stores ticket activity history.

Database relationships:

- One user can create multiple tickets.
- One ticket can have multiple comments.
- One user can add multiple comments.
- One ticket can have multiple activity logs.
- One user can be associated with multiple activity logs.

Primary keys and foreign keys are used to maintain
relationships between the tables.

## Event Handling

The application records the following events:

- Ticket Created
- Ticket Updated
- Status Changed
- Comment Added
- Ticket Resolved

These events are stored in the activity_logs table
and help track changes made to a ticket.

## Installation and Setup

Requirements:

- Node.js
- npm
- PostgreSQL

### Backend Setup

Open the backend folder.
cd backend
npm install
Create a PostgreSQL database named support_ticket_db.
Run the SQL migration files in numbered order and
configure the .env file using .env.example.
Start the backend:
npm run dev
Backend URL: http://localhost:5001

### Frontend Setup

Open another terminal from the main project folder.
cd frontend
npm install
npm run dev
Frontend URL: http://localhost:5173
Both the frontend and backend servers should be running.

## Implementation Decisions

- PostgreSQL was used because users, tickets and
  comments are related to each other.
- TypeScript was used to improve type safety.
- JWT was used for user authentication.
- React was used to create the user interface.
- Backend code was divided into different folders
  to keep it organized.
- Activity logs were used to track ticket-related events.

## Testing

- Backend APIs were manually tested using Postman.
- Database connectivity was verified.
- Backend compilation was successful.
- Frontend and backend integration was verified.
- Frontend production build was successful.

## Documentation

- [Backend README](./backend/README.md)
- [Frontend README](./frontend/README.md)

API endpoint details are available in the backend README.

## Live Deployment

Frontend:
https://support-ticket-management-system-three.vercel.app

Backend:
https://support-ticket-management-system-s1h1.onrender.com

The application is deployed using Vercel,
Render and PostgreSQL.

The free backend may take some time to start.
The free database expires on December 27, 2026.

## Future Improvements

- Search and pagination
- Email notifications
- Automated testing
- Docker support
- Improved dashboard statistics
- Additional security improvements
- Database transactions for ticket updates and activity logs

## Author

Raj Lakshmi
