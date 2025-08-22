const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Create database connection
const dbPath = path.join(__dirname, 'registration.db');
const db = new sqlite3.Database(dbPath);

// Initialize database schema
function initializeDatabase() {
    return new Promise((resolve, reject) => {
        db.serialize(() => {
            // Create registrations table
            db.run(`CREATE TABLE IF NOT EXISTS registrations (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE,
                country TEXT NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )`, (err) => {
                if (err) {
                    console.error('Error creating table:', err);
                    reject(err);
                } else {
                    console.log('Database table created successfully');
                    resolve();
                }
            });
        });
    });
}

// Insert new registration
function insertRegistration(name, email, country) {
    return new Promise((resolve, reject) => {
        const stmt = db.prepare(`INSERT INTO registrations (name, email, country) VALUES (?, ?, ?)`);
        stmt.run([name, email, country], function(err) {
            if (err) {
                reject(err);
            } else {
                resolve({ id: this.lastID, name, email, country });
            }
        });
        stmt.finalize();
    });
}

// Get all registrations
function getAllRegistrations() {
    return new Promise((resolve, reject) => {
        db.all(`SELECT * FROM registrations ORDER BY created_at DESC`, (err, rows) => {
            if (err) {
                reject(err);
            } else {
                resolve(rows);
            }
        });
    });
}

// Close database connection
function closeDatabase() {
    return new Promise((resolve) => {
        db.close((err) => {
            if (err) {
                console.error('Error closing database:', err);
            } else {
                console.log('Database connection closed.');
            }
            resolve();
        });
    });
}

module.exports = {
    initializeDatabase,
    insertRegistration,
    getAllRegistrations,
    closeDatabase
};