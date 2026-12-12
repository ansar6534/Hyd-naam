require('dotenv').config();

const express = require('express');
const { Pool } = require('pg');

const app = express();
app.use(express.json());

const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
});

// Check backend and database connection
app.get('/api/health', async (req, res) => {
    try {
        await pool.query('SELECT 1');
        res.json({
            status: 'OK',
            database: 'Connected'
        });
    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            error: 'Database connection failed'
        });
    }
});

// Save customer booking
// Get all customer bookings for Admin
app.get('/api/bookings', async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT booking_id, customer_name, phone, quantity
             FROM bookings
             ORDER BY booking_id DESC`
        );

        res.json(result.rows);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            error: 'Unable to fetch bookings'
        });
    }
});
app.post('/api/bookings', async (req, res) => {
    const { customer_name, phone, quantity } = req.body;

    if (
        typeof customer_name !== 'string' ||
        !customer_name.trim() ||
        typeof phone !== 'string' ||
        !phone.trim() ||
        !/^[0-9+()\-\s]{7,15}$/.test(phone.trim()) ||
        !Number.isInteger(quantity) ||
        quantity <= 0
    ) {
        return res.status(400).json({
            error: 'Please provide valid booking details'
        });
    }

    try {
        const result = await pool.query(
            `INSERT INTO bookings (customer_name, phone, quantity)
             VALUES ($1, $2, $3)
             RETURNING booking_id, customer_name, phone, quantity`,
            [customer_name.trim(), phone.trim(), quantity]
        );

        res.status(201).json({
            message: 'Booking saved successfully',
            booking: result.rows[0]
        });
    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            error: 'Unable to save booking'
        });
    }
});

const PORT = 3000;

app.listen(PORT, '127.0.0.1', () => {
    console.log(`Hyderabad Naan backend running on port ${PORT}`);
});
