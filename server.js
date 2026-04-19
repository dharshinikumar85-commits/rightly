/* ============================================
   RIGHTLY - BACKEND SERVER
   Express.js Server with MySQL Database
   ============================================ */

const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql2/promise');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// MySQL Connection Pool
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '', // Change if you have a password
    database: 'rightly_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// ============================================
// API ENDPOINTS
// ============================================

// 1. GET All Rights
app.get('/api/rights', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [rows] = await connection.query('SELECT * FROM rights');
        connection.release();
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch rights' });
    }
});

// 2. GET Rights by ID
app.get('/api/rights/:id', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [rows] = await connection.query('SELECT * FROM rights WHERE id = ?', [req.params.id]);
        connection.release();
        
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Right not found' });
        }
        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch right' });
    }
});

// 3. GET All Risk Rules
app.get('/api/risk-rules', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [rows] = await connection.query('SELECT * FROM risk_rules');
        connection.release();
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch risk rules' });
    }
});

// 4. GET Risk Rule by ID
app.get('/api/risk-rules/:id', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [rows] = await connection.query('SELECT * FROM risk_rules WHERE id = ?', [req.params.id]);
        connection.release();
        
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Risk rule not found' });
        }
        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch risk rule' });
    }
});

// 5. GET All Contract Flags
app.get('/api/contract-flags', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [rows] = await connection.query('SELECT * FROM contract_flags');
        connection.release();
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch contract flags' });
    }
});

// 6. GET All Penalties
app.get('/api/penalties', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [rows] = await connection.query('SELECT * FROM penalties');
        connection.release();
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch penalties' });
    }
});

// 7. GET Penalty by ID
app.get('/api/penalties/:id', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [rows] = await connection.query('SELECT * FROM penalties WHERE id = ?', [req.params.id]);
        connection.release();
        
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Penalty not found' });
        }
        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch penalty' });
    }
});

// 8. GET System Health Check
app.get('/api/health', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [rows] = await connection.query('SELECT COUNT(*) as count FROM rights');
        connection.release();
        
        res.json({
            status: 'healthy',
            database: 'connected',
            rights_count: rows[0].count
        });
    } catch (error) {
        res.status(500).json({
            status: 'unhealthy',
            error: 'Database connection failed'
        });
    }
});

// ============================================
// SERVE STATIC FILES
// ============================================

// Serve HTML
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 404 Handler
app.use((req, res) => {
    res.status(404).json({ error: 'Endpoint not found' });
});

// ============================================
// ERROR HANDLING
// ============================================

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Internal server error' });
});

// ============================================
// START SERVER
// ============================================

app.listen(PORT, () => {
    console.log(`
    ╔════════════════════════════════════════════╗
    ║   RIGHTLY - Legal Assistance System        ║
    ║   Server Running on http://localhost:${PORT}    ║
    ║   Database: rightly_db                     ║
    ╚════════════════════════════════════════════╝
    `);
});