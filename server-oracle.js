/* ============================================
   RIGHTLY - BACKEND SERVER (ORACLE VERSION)
   Express.js Server with Oracle Database
   ============================================ */

const express = require('express');
const bodyParser = require('body-parser');
const oracledb = require('oracledb');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize Oracle client only when a custom client path is provided.
// If ORACLE_CLIENT_PATH is not set, oracledb will fall back to PATH-based discovery.
const oracleClientPath = process.env.ORACLE_CLIENT_PATH;
if (oracleClientPath) {
    oracledb.initOracleClient({ libDir: oracleClientPath });
} else {
    console.log('ORACLE_CLIENT_PATH is not set. Waiting for Oracle libraries to be located from PATH.');
}

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Oracle Connection Pool
async function initDB() {
    await oracledb.createPool({
        user: process.env.DB_USER || 'C##rightly',
        password: process.env.DB_PASSWORD || 'rightly123',
        connectString: process.env.DB_CONNECTION || 'localhost:1521/FREE',
        poolMin: 2,
        poolMax: 10,
        poolIncrement: 1,
        poolTimeout: 60
    });
}

// ============================================
// API ENDPOINTS
// ============================================

// 1. GET All Rights
app.get('/api/rights', async (req, res) => {
    let connection;
    try {
        connection = await oracledb.getConnection(pool);
        const result = await connection.execute(
            'SELECT id, situation, rights_text, actions, suggestions FROM rights ORDER BY id',
            []
        );
        
        res.json(formatResults(result));
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch rights', details: error.message });
    } finally {
        if (connection) {
            try {
                await connection.close();
            } catch (err) {
                console.error(err);
            }
        }
    }
});

// 2. GET Rights by ID
app.get('/api/rights/:id', async (req, res) => {
    let connection;
    try {
        connection = await oracledb.getConnection(pool);
        const result = await connection.execute(
            'SELECT id, situation, rights_text, actions, suggestions FROM rights WHERE id = :id',
            [req.params.id]
        );
        
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Right not found' });
        }
        res.json(formatSingleRow(result.rows[0]));
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch right' });
    } finally {
        if (connection) {
            try {
                await connection.close();
            } catch (err) {
                console.error(err);
            }
        }
    }
});

// 3. GET All Risk Rules
app.get('/api/risk-rules', async (req, res) => {
    let connection;
    try {
        connection = await oracledb.getConnection(pool);
        const result = await connection.execute(
            'SELECT id, scenario, risk_level, reason FROM risk_rules ORDER BY id',
            []
        );
        
        res.json(formatResults(result));
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch risk rules' });
    } finally {
        if (connection) {
            try {
                await connection.close();
            } catch (err) {
                console.error(err);
            }
        }
    }
});

// 4. GET Risk Rule by ID
app.get('/api/risk-rules/:id', async (req, res) => {
    let connection;
    try {
        connection = await oracledb.getConnection(pool);
        const result = await connection.execute(
            'SELECT id, scenario, risk_level, reason FROM risk_rules WHERE id = :id',
            [req.params.id]
        );
        
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Risk rule not found' });
        }
        res.json(formatSingleRow(result.rows[0]));
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch risk rule' });
    } finally {
        if (connection) {
            try {
                await connection.close();
            } catch (err) {
                console.error(err);
            }
        }
    }
});

// 5. GET All Contract Flags
app.get('/api/contract-flags', async (req, res) => {
    let connection;
    try {
        connection = await oracledb.getConnection(pool);
        const result = await connection.execute(
            'SELECT id, keyword, explanation, severity FROM contract_flags ORDER BY id',
            []
        );
        
        res.json(formatResults(result));
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch contract flags' });
    } finally {
        if (connection) {
            try {
                await connection.close();
            } catch (err) {
                console.error(err);
            }
        }
    }
});

// 6. GET All Penalties
app.get('/api/penalties', async (req, res) => {
    let connection;
    try {
        connection = await oracledb.getConnection(pool);
        const result = await connection.execute(
            'SELECT id, violation, fine, repeat_fine, category FROM penalties ORDER BY id',
            []
        );
        
        res.json(formatResults(result));
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch penalties' });
    } finally {
        if (connection) {
            try {
                await connection.close();
            } catch (err) {
                console.error(err);
            }
        }
    }
});

// 7. GET Penalty by ID
app.get('/api/penalties/:id', async (req, res) => {
    let connection;
    try {
        connection = await oracledb.getConnection(pool);
        const result = await connection.execute(
            'SELECT id, violation, fine, repeat_fine, category FROM penalties WHERE id = :id',
            [req.params.id]
        );
        
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Penalty not found' });
        }
        res.json(formatSingleRow(result.rows[0]));
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch penalty' });
    } finally {
        if (connection) {
            try {
                await connection.close();
            } catch (err) {
                console.error(err);
            }
        }
    }
});

// 8. GET System Health Check
app.get('/api/health', async (req, res) => {
    let connection;
    try {
        connection = await oracledb.getConnection(pool);
        const result = await connection.execute('SELECT COUNT(*) as count FROM rights');
        
        res.json({
            status: 'healthy',
            database: 'Oracle Connected',
            rights_count: result.rows[0][0]
        });
    } catch (error) {
        res.status(500).json({
            status: 'unhealthy',
            error: 'Database connection failed: ' + error.message
        });
    } finally {
        if (connection) {
            try {
                await connection.close();
            } catch (err) {
                console.error(err);
            }
        }
    }
});

// ============================================
// HELPER FUNCTIONS
// ============================================

function formatResults(result) {
    if (!result.rows || result.rows.length === 0) {
        return [];
    }
    
    return result.rows.map(row => formatSingleRow(row));
}

function formatSingleRow(row) {
    // Convert array to object based on metaData
    const obj = {};
    if (row.length > 0) {
        // Oracle returns arrays, convert to object
        if (Array.isArray(row)) {
            return row; // Return as is for now
        }
    }
    return row;
}

// ============================================
// SERVE STATIC FILES
// ============================================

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
// GRACEFUL SHUTDOWN
// ============================================

async function closeConnections() {
    try {
        await oracledb.getPool().close(0);
        console.log('Connection pool closed');
        process.exit(0);
    } catch (err) {
        console.error('Error closing pool:', err);
        process.exit(1);
    }
}

process.on('SIGINT', closeConnections);
process.on('SIGTERM', closeConnections);

// ============================================
// START SERVER
// ============================================

async function startServer() {
    try {

        // 1. Create DB pool FIRST
        await oracledb.createPool({
            user: process.env.DB_USER || 'C##rightly',
            password: process.env.DB_PASSWORD || 'rightly123',
            connectString: process.env.DB_CONNECTION || 'localhost:1521/FREE',
            poolMin: 2,
            poolMax: 10,
            poolIncrement: 1,
            poolTimeout: 60
        });

        // 2. Now get pool safely
        const pool = oracledb.getPool();

        // 3. Start server
        app.listen(PORT, () => {
            console.log(`
    ╔═══════════════════════════════════════════╗
    ║   RIGHTLY - Legal Assistance System       ║
    ║   Server Running on http://localhost:${PORT}   ║
    ║   Database: Oracle                        ║
    ║   Status: Connected ✅                    ║
    ╚═══════════════════════════════════════════╝
            `);
        });

    } catch (err) {
        console.error('Failed to start server:', err);
        process.exit(1);
    }
}

startServer();