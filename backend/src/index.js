const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// ✅ Manual .env loader
const envPath = path.join(__dirname, '../../.env');
if (fs.existsSync(envPath)) {
    const envConfig = fs.readFileSync(envPath, 'utf8');
    envConfig.split('\n').forEach(line => {
        const [key, ...valueParts] = line.split('=');
        if (key && valueParts.length > 0) {
            process.env[key.trim()] = valueParts.join('=').trim();
        }
    });
}

const app = express();
const PORT = process.env.PORT || 3000;

// ✅ Middleware
app.use(cors());
app.use(express.json());

// ✅ Routes
app.use('/', require('./routes/auth'));
app.use('/', require('./routes/orders'));
app.use('/', require('./routes/messages'));
app.use('/', require('./routes/ai'));
app.use('/api', require('./routes/fuel'));
app.use('/api/alerts', require('./routes/alerts'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/careers', require('./routes/careers'));

// ✅ Static Files (Serving React from frontend/dist)
app.use(express.static(path.join(__dirname, '../../frontend/dist')));

// ✅ SPA Fallback
app.use((req, res) => {
    res.sendFile(path.join(__dirname, '../../frontend/dist', 'index.html'));
});

// ✅ Start Server
const startServer = async () => {
    try {
        const server = app.listen(PORT, () => {
            console.log(`✅ FuelXpress Server running on http://localhost:${PORT}`);
        });

        server.on('error', (err) => {
            if (err.code === 'EADDRINUSE') {
                console.error(`❌ Port ${PORT} is already in use. Please kill the process using it and try again.`);
                process.exit(1);
            } else {
                console.error(`❌ Server error: ${err.message}`);
                process.exit(1);
            }
        });

        // ✅ Connect to Database in the background
        console.log("⏳ Connecting to MongoDB Atlas...");
        connectDB().catch(err => console.log("DB Connection failed, running in offline mode."));
    } catch (err) {
        console.error("❌ Failed to start server:", err.message);
        process.exit(1);
    }
};

startServer();
