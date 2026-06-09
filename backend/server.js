const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const path = require('path');
const { connectDB } = require('./config/db');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: true, // Allow client requests
  credentials: true // Allow cookies to be sent back and forth
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Serve Static Frontend files
app.use(express.static(path.join(__dirname, '../frontend')));

// API Routes
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

// Fallback route for Dashboard (makes sure directly typing URL works correctly)
app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/dashboard.html'));
});

// Redirect root to login page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('[Server Error]', err);
  res.status(500).json({
    success: false,
    message: 'An unexpected error occurred on the server.'
  });
});

// Initialize database connection and start listening
async function startServer() {
  const connected = await connectDB();
  if (!connected) {
    console.error('[Server] MongoDB connection could not be established. Server startup aborted.');
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`[Server] Core running in ${process.env.NODE_ENV || 'development'} mode`);
    console.log(`[Server] Local URL: http://localhost:${PORT}`);
    console.log(`[Server] Frontend served directly from root path.`);
  });
}

startServer();
