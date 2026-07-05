const mongoose = require('mongoose')
const logger = require('../utils/logger')

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/codeforge'
  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    })
    logger.info(`✅ MongoDB connected: ${conn.connection.host}`)

    mongoose.connection.on('disconnected', () => logger.warn('MongoDB disconnected'))
    mongoose.connection.on('error', (err) => logger.error(`MongoDB error: ${err.message}`))
  } catch (err) {
    logger.error(`❌ MongoDB connection failed: ${err.message}`)
    logger.warn('Running without database — some features will use mock data')
  }
}

const disconnectDB = async () => {
  await mongoose.disconnect()
  logger.info('MongoDB disconnected')
}

module.exports = { connectDB, disconnectDB }
