const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
  let uri = process.env.MONGO_URI;
  try {
    if (!uri) {
      throw new Error('MONGO_URI not defined');
    }

    const conn = await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`MongoDB connected: ${conn.connection.host}`);
    return;
  } catch (initialError) {
    console.warn(`Primary MongoDB connection failed: ${initialError.message}`);
    console.warn('Falling back to in-memory MongoDB for local development.');

    try {
      const mongoServer = await MongoMemoryServer.create();
      uri = mongoServer.getUri();
      const conn = await mongoose.connect(uri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      console.log(`In-memory MongoDB connected: ${conn.connection.host}`);
    } catch (memoryError) {
      console.error(`In-memory MongoDB connection failed: ${memoryError.message}`);
      process.exit(1);
    }
  }
};

module.exports = connectDB;
