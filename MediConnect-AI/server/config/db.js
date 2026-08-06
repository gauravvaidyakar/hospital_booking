const mongoose = require('mongoose');
const dns = require("dns");

// change DNS
dns.setServers(["1.1.1.1","8.8.8.8"]);


/**
 * Connect to MongoDB Atlas
 * Uses connection string from environment variables
 */
const connectDB = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error(
      'MONGODB_URI is not defined in environment variables. ' +
      'Make sure .env file exists in the project root directory ' +
      'and contains MONGODB_URI=mongodb://...'
    );
  }

  if (uri === 'placeholder' || uri.includes('placeholder')) {
    console.warn('⚠️ Using placeholder MongoDB URI. Database will not connect.');
    throw new Error('Invalid MongoDB URI: placeholder value detected. Please set a real MONGODB_URI in .env');
  }

  const conn = await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
  });

  console.log(`✅ MongoDB Connected: ${conn.connection.host}`);

  // Handle connection events
  mongoose.connection.on('error', (err) => {
    console.error(`❌ MongoDB connection error: ${err.message}`);
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('⚠️ MongoDB disconnected. Attempting to reconnect...');
  });

  mongoose.connection.on('reconnected', () => {
    console.log('✅ MongoDB reconnected');
  });

  return conn;
};

module.exports = connectDB;
