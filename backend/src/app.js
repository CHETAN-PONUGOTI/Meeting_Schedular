const express = require('express');
const cors = require('cors');
const meetingRoutes = require('./modules/meeting/routes/meetingRoutes');
const errorHandler = require('./middlewares/errorHandler');
const userRoutes = require('./modules/user/routes/userRoutes');

const app = express(); // Initialize the Express instance

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use('/meetings', meetingRoutes);
app.use('/users', userRoutes);

// Health Check (Optional but helpful)
app.get('/', (req, res) => res.send('API is running...'));

// Global Error Handler (Must be last)
app.use(errorHandler);

module.exports = app; // <--- CRITICAL: This must be exported correctly