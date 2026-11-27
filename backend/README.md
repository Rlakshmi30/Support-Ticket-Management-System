# Support Ticket Management System - Backend

## Introduction

This is the backend of the Support Ticket Management System.
It handles authentication, ticket management, comments,
activity logs and database operations.

## Technologies Used

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- JWT
- bcryptjs
- Zod

## Features

- User registration and login
- User and Admin roles
- JWT authentication
- Create, view, update and delete tickets
- Filter tickets by status and priority
- Add and view comments
- Maintain ticket activity logs
- Input validation and error handling

## Folder Structure

- config: Contains database configuration.
- controllers: Handles requests and responses.
- middleware: Handles authentication and authorization.
- repositories: Contains database queries.
- routes: Contains API routes.
- services: Contains business logic.
- validators: Handles input validation.
- utils: Contains helper functions.
- database: Contains SQL migration files.

## How to Run the Backend

Install the dependencies:
npm install
Create a PostgreSQL database named support_ticket_db.

Run the SQL files available in the database/migrations
folder in numbered order.

Create a .env file and configure the following variables:
PORT=5001
NODE_ENV=development
DATABASE_URL=your_database_url
JWT_SECRET=your_jwt_secret
Start the server:
npm run dev
The backend runs on http://localhost:5001.

## API Endpoints

Base URL: http://localhost:5001/api/v1
Authentication:

- POST /auth/register - Register a user
- POST /auth/login - Login
- GET /users/me - Get user details

Ticket Management:

- POST /tickets - Create a ticket
- GET /tickets - View tickets
- GET /tickets/:id - View ticket details
- PATCH /tickets/:id - Update a ticket
- DELETE /tickets/:id - Delete a ticket

Comments and Activity:

- POST /tickets/:id/comments - Add a comment
- GET /tickets/:id/comments - View comments
- GET /tickets/:id/activity - View activity logs

A valid JWT token is required to access protected APIs.

## Database

PostgreSQL is used as the database.
The database contains four tables:
- users: Stores user details and roles.
- tickets: Stores support ticket details.
- comments: Stores comments added to tickets.
- activity_logs: Stores ticket activity history.

Foreign keys are used to maintain relationships
between these tables.

## Event Handling

Activity logs are created when a ticket is created,
updated, resolved, its status is changed or a new
comment is added.

## Authentication and Security

JWT is used for authentication and bcryptjs is used
for password hashing.
Users can access their own tickets, while admins
can access and manage all tickets.
Zod is used to validate incoming data.
Parameterized SQL queries are used for database operations.

## Testing

The main API endpoints were manually tested using Postman.
Database connectivity and backend compilation were
also verified.

## Future Improvements

- Automated API testing
- Email notifications
- Improved error handling
- Database transactions for ticket updates and activity logs
