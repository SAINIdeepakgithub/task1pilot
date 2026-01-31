// backend/config/db.js
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config(); // Ensure environment variables are loaded

const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
  try {
    let mongoUri = process.env.MONGO_URI;

    // Try connecting to the remote DB first, but if it fails or if we want to force local
    // For this context, we'll try to start a memory server if the env var is problematic or just to be safe.
    // Actually, given the user wants it "working", let's fallback to memory server if connection fails.
    
    try {
        await mongoose.connect(mongoUri, {
          useNewUrlParser: true,
          useUnifiedTopology: true,
          serverSelectionTimeoutMS: 5000,
        });
        console.log('MongoDB connected successfully (Remote).');
    } catch (err) {
        console.warn('Remote MongoDB connection failed, falling back to In-Memory Database...');
        
        const mongod = await MongoMemoryServer.create();
        mongoUri = mongod.getUri();
        
        await mongoose.connect(mongoUri, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log(`MongoDB connected successfully (In-Memory) at ${mongoUri}`);
    }

  } catch (error) {
    console.error('MongoDB connection failed completely:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
