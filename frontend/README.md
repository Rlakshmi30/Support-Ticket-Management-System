# Support Ticket Management System - Frontend

## Introduction

This is the frontend of the Support Ticket Management
System. It is developed using React and TypeScript.
The application provides separate dashboards for users
and admins to manage support tickets.

## Technologies Used

- React.js
- TypeScript
- Vite
- HTML
- CSS
- Bootstrap
- Axios
- React Router DOM

## User Features

- Register and login
- Create support tickets
- View personal tickets
- Edit and delete tickets
- Track ticket status
- Add and view comments
- View ticket activity history

## Admin Features

- View all support tickets
- Filter tickets by status and priority
- Update ticket status and priority
- Respond to comments
- Manage and resolve tickets

## Folder Structure

- pages: Contains login, registration, dashboard
  and ticket details pages.
- services: Contains API configuration.
- App.tsx: Handles application routing.
- index.css: Contains application styling.
- main.tsx: Entry point of the application.

## How to Run the Frontend

Install the dependencies:
npm install
Make sure the backend server is running.
Start the frontend:
npm run dev
Open http://localhost:5173 in the browser.

## API Integration

Axios is used to connect the frontend with the backend.
Backend API URL:
http://localhost:5001/api/v1
The API URL can also be configured using the
VITE_API_URL environment variable.

## Authentication

After successful login, the JWT token is stored
in sessionStorage.
The token is sent with protected API requests.
Users and admins are redirected to their respective
dashboards based on their roles.
Access permissions are verified by the backend.

## Application Pages

- Login page
- Registration page
- User dashboard
- Admin dashboard
- Ticket details page

## Production Build

To create a production build:
npm run build

## Testing

The frontend production build was successful.
Login, dashboard rendering and backend connectivity
were verified locally.

## Future Improvements

- Automated frontend testing
- Improved dashboard statistics
- Search functionality
- Improved user interface
