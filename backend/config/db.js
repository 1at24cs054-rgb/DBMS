const mongoose = require('mongoose');
require('dotenv').config();

const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/auth_demo';
const connectionOptions = {
  useNewUrlParser: true,
  useUnifiedTopology: true
};

async function connectDB() {
  try {
    await mongoose.connect(mongoUri, connectionOptions);
    console.log(`[Database] Connected successfully to MongoDB at ${mongoUri}`);
    return true;
  } catch (error) {
    console.error('[Database] MongoDB connection error:', error.message);
    console.error('Please ensure MongoDB is running and MONGO_URI is correct in the .env file.');
    return false;
  }
}

async function checkConnection() {
  if (mongoose.connection.readyState === 1) {
    console.log('[Database] MongoDB connection is active.');
    return true;
  }

  return connectDB();
}

module.exports = {
  connectDB,
  checkConnection,
  mongoose
};
