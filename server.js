const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const { initializeDatabase, insertRegistration, getAllRegistrations } = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Initialize database
initializeDatabase()
    .then(() => {
        console.log('Database initialized successfully');
    })
    .catch((err) => {
        console.error('Failed to initialize database:', err);
        process.exit(1);
    });

// Routes
// Serve the registration form
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Serve API documentation
app.get('/api-docs', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'api-docs.html'));
});

// Serve API specification JSON
app.get('/api/spec', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'api-spec.json'));
});

// Handle registration form submission
app.post('/api/register', async (req, res) => {
    try {
        const { name, email, country } = req.body;

        // Validate input
        if (!name || !email || !country) {
            return res.status(400).json({
                success: false,
                message: 'กรุณากรอกข้อมูลให้ครบถ้วน (Please fill in all fields)'
            });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'รูปแบบอีเมลไม่ถูกต้อง (Invalid email format)'
            });
        }

        // Insert registration
        const result = await insertRegistration(name, email, country);
        
        res.status(201).json({
            success: true,
            message: 'ลงทะเบียนสำเร็จ (Registration successful)',
            data: result
        });

    } catch (error) {
        console.error('Registration error:', error);
        
        // Handle duplicate email error
        if (error.code === 'SQLITE_CONSTRAINT' && error.message.includes('UNIQUE')) {
            return res.status(409).json({
                success: false,
                message: 'อีเมลนี้ถูกใช้แล้ว (This email is already registered)'
            });
        }

        res.status(500).json({
            success: false,
            message: 'เกิดข้อผิดพลาดในระบบ (Internal server error)'
        });
    }
});

// Get all registrations (for admin purposes)
app.get('/api/registrations', async (req, res) => {
    try {
        const registrations = await getAllRegistrations();
        res.json({
            success: true,
            data: registrations,
            count: registrations.length
        });
    } catch (error) {
        console.error('Error fetching registrations:', error);
        res.status(500).json({
            success: false,
            message: 'เกิดข้อผิดพลาดในระบบ (Internal server error)'
        });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'Server is running',
        timestamp: new Date().toISOString()
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\nShutting down server...');
    process.exit(0);
});

module.exports = app;