// SmartForm AI Backend Server

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const formApiRoutes = require('./routes/formApi');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
    origin: '*', // Allow all origins for browser extension
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' }));

// Logging middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// Routes
app.use('/api', formApiRoutes);

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'SmartForm AI Backend API',
        version: '1.0.0',
        endpoints: {
            health: '/api/health',
            analyzeForm: 'POST /api/analyze-form',
            mapData: 'POST /api/map-data'
        },
        documentation: 'https://github.com/smartform-ai/docs'
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        error: 'Not Found',
        message: `Route ${req.path} not found`,
        availableEndpoints: [
            'GET /',
            'GET /api/health',
            'POST /api/analyze-form',
            'POST /api/map-data'
        ]
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Server error:', err);
    res.status(500).json({
        error: 'Internal Server Error',
        message: err.message,
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
});

// Start server
app.listen(PORT, () => {
    console.log('🚀 SmartForm AI Backend Server');
    console.log(`📡 Server running on port ${PORT}`);
    console.log(`🌐 API URL: http://localhost:${PORT}`);
    console.log(`💚 Health check: http://localhost:${PORT}/api/health`);
    console.log(`📚 Documentation: http://localhost:${PORT}`);
    console.log('');
    console.log('Press Ctrl+C to stop the server');
});

module.exports = app;
