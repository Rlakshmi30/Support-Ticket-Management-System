import cors from 'cors';
import express from "express";
import 'dotenv/config';
import { pool } from './config/database.js'
import authRoutes from './routes/auth.routes.js';
import userRoutes from './routes/user.routes.js';
import ticketRoutes from './routes/ticket.routes.js';
const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173'
}));
app.use(express.json());
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/tickets', ticketRoutes);
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: "Support Ticket Management System API is running"
    });
});
app.get('/api/db-health', async (req, res) => {
    try {
        await pool.query('SELECT NOW()');
         
        res.status(200).json({
            success: true,
            message: 'PostgreSQL connected successfully!'

        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Database connection failed'
        });
    }
});
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});