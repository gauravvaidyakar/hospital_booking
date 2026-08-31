const express = require('express');
const http = require('http');
const mongoose = require('mongoose');
const path = require('path');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const mongoSanitize = require('express-mongo-sanitize');
const xss = require('xss-clean');
const hpp = require('hpp');

// ==========================================
// LOAD ENVIRONMENT VARIABLES
// ==========================================
// The backend's .env file is stored alongside this entry point.
// const envPath = path.resolve(__dirname, '.env');
// console.log(`📁 Loading .env from: ${envPath}`);
const result = dotenv.config(
  // { path: envPath }
);

// if (result.error) {
//   console.error(`❌ Failed to load .env file: ${result.error.message}`);
//   console.error('📌 Create a .env file in the project root directory');
//   console.error('📌 Use .env.example as a template');
//   process.exit(1);
// }

console.log(`✅ Environment loaded successfully`);
console.log(`ℹ️  NODE_ENV=${process.env.NODE_ENV || 'development'}`);
console.log(`ℹ️  PORT=${process.env.PORT || 5000}`);
console.log(`ℹ️  MONGODB_URI=${(process.env.MONGODB_URI || 'NOT SET').substring(0, 50)}...`);

// Validate required environment variables
const requiredVars = ['MONGODB_URI', 'JWT_SECRET'];
const missingVars = requiredVars.filter(v => !process.env[v]);

if (missingVars.length > 0) {
  console.error(`❌ Missing required environment variables: ${missingVars.join(', ')}`);
  process.exit(1);
}

// Import configurations
const connectDB = require('./config/db');
const corsOptions = require('./config/cors');
const { errorHandler, notFound } = require('./middleware/errorHandler');
const { apiLimiter } = require('./middleware/rateLimiter');

// Initialize express
const app = express();

// Create HTTP server
const server = http.createServer(app);

// ==========================================
// MIDDLEWARE
// ==========================================

// Security headers
app.use(helmet());

// CORS
app.use(cors(corsOptions));

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Cookie parser
app.use(cookieParser());

// Dev logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Sanitize data
app.use(mongoSanitize());

// Prevent XSS attacks
app.use(xss());

// Prevent parameter pollution
app.use(hpp({
  whitelist: [
    'specialization',
    'city',
    'ratings',
    'consultationFee',
    'experience',
    'status',
    'type',
    'page',
    'limit',
  ],
}));

// Rate limiting
app.use('/api', apiLimiter);

// ==========================================
// HEALTH CHECK
// ==========================================
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'MediConnect AI API is running',
    environment: process.env.NODE_ENV || 'development',
    mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// ==========================================
// ROUTES
// ==========================================
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/doctors', require('./routes/doctorRoutes'));
app.use('/api/hospitals', require('./routes/hospitalRoutes'));
app.use('/api/appointments', require('./routes/appointmentRoutes'));
app.use('/api/reviews', require('./routes/reviewRoutes'));
app.use('/api/payments', require('./routes/paymentRoutes'));
app.use('/api/ambulance', require('./routes/ambulanceRoutes'));
app.use('/api/emergency', require('./routes/emergencyRoutes'));
app.use('/api/ai', require('./routes/aiRoutes'));
app.use('/api/health-records', require('./routes/healthRoutes'));
app.use('/api/notifications', require('./routes/notificationRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));

// ==========================================
// ERROR HANDLING
// ==========================================
app.use(notFound);
app.use(errorHandler);

// ==========================================
// DATABASE CONNECTION & SERVER START
// ==========================================
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Connect to MongoDB (required - will exit if fails)
    await connectDB();
    
    console.log(`
╔═══════════════════════════════════════════════╗
║         🏥 MediConnect AI Server             ║
║───────────────────────────────────────────────║
║  Status: ✅ Running                          ║
║  Port:   ${PORT.padEnd(42)}║
║  Mode:   ${(process.env.NODE_ENV || 'development').padEnd(42)}║
║  API:    ${(`http://localhost:${PORT}/api`).padEnd(42)}║
║  MongoDB: ✅ Connected                       ║
╚═══════════════════════════════════════════════╝
    `);
    
    // Start the HTTP server only after MongoDB connects
    server.listen(PORT, () => {
      console.log(`🚀 Server ready at http://localhost:${PORT}`);
      console.log(`📚 API docs at http://localhost:${PORT}/api/health`);
    });
    
  } catch (error) {
    console.error(`
╔═══════════════════════════════════════════════╗
║         ❌ SERVER STARTUP FAILED              ║
║───────────────────────────────────────────────║
║  Reason: ${error.message.padEnd(41)}║
║                                               ║
║  📌 Please fix the database connection and    ║
║     restart the server.                       ║
╚═══════════════════════════════════════════════╝
    `);
    process.exit(1);
  }
};

startServer();

// ==========================================
// UNHANDLED REJECTIONS & CAUGHT EXCEPTIONS
// ==========================================
process.on('unhandledRejection', (err) => {
  console.error('❌ UNHANDLED REJECTION! Shutting down...');
  console.error(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});

process.on('uncaughtException', (err) => {
  console.error('❌ UNCAUGHT EXCEPTION! Shutting down...');
  console.error(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('👋 SIGTERM received. Shutting down gracefully...');
  server.close(() => {
    mongoose.connection.close(false).then(() => {
      process.exit(0);
    });
  });
});

module.exports = { app, server };
