const express = require('express')
const http = require('http')
const { Server } = require('socket.io')
const cors = require('cors')
const helmet = require('helmet')
const morgan = require('morgan')
const cookieParser = require('cookie-parser')
const path = require('path')

// Load env
require('dotenv').config()

const { connectDB } = require('./src/config/db')
const { connectRedis } = require('./src/config/redis')
const logger = require('./src/utils/logger')
const errorHandler = require('./src/middleware/errorHandler.middleware')
const { apiLimiter } = require('./src/middleware/rateLimiter.middleware')
const socketHandler = require('./src/socket/socket.handler')

// Import routes
const authRoutes = require('./src/routes/auth.routes')
const problemRoutes = require('./src/routes/problem.routes')
const submissionRoutes = require('./src/routes/submission.routes')
const userRoutes = require('./src/routes/user.routes')
const contestRoutes = require('./src/routes/contest.routes')
const discussionRoutes = require('./src/routes/discussion.routes')
const aiRoutes = require('./src/routes/ai.routes')
const adminRoutes = require('./src/routes/admin.routes')
const notificationRoutes = require('./src/routes/notification.routes')

const app = express()
const server = http.createServer(app)

// Socket.IO
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  },
})

// Connect databases
connectDB()
connectRedis()

// Security middleware
app.use(helmet({ contentSecurityPolicy: false }))
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
}))

// Body parsing
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())

// Logging
app.use(morgan('combined', {
  stream: { write: (message) => logger.http(message.trim()) },
}))

// Rate limiting
app.use('/api', apiLimiter)

// Attach io to requests
app.use((req, _res, next) => { req.io = io; next() })

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/problems', problemRoutes)
app.use('/api/submissions', submissionRoutes)
app.use('/api/users', userRoutes)
app.use('/api/contests', contestRoutes)
app.use('/api/discussions', discussionRoutes)
app.use('/api/ai', aiRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/notifications', notificationRoutes)

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString(), env: process.env.NODE_ENV })
})

// Socket handler
socketHandler(io)

// Error handler (must be last)
app.use(errorHandler)

const PORT = process.env.PORT || 5000
server.listen(PORT, () => {
  logger.info(`🚀 CodeForge Backend running on port ${PORT}`)
  logger.info(`📡 Environment: ${process.env.NODE_ENV || 'development'}`)
})

module.exports = { app, server, io }

