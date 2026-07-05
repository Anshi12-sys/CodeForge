const { verifyAccessToken } = require('../utils/jwt')
const User = require('../models/User.model')
const logger = require('../utils/logger')

module.exports = (io) => {
  // Authenticate socket connections
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token || socket.handshake.headers?.authorization?.split(' ')[1]
      if (token) {
        const decoded = verifyAccessToken(token)
        const user = await User.findById(decoded.userId).select('username role')
        if (user) {
          socket.user = user
          socket.join(`user:${user._id}`)
        }
      }
    } catch {
      // Allow unauthenticated connections (for public rooms)
    }
    next()
  })

  io.on('connection', (socket) => {
    logger.info(`Socket connected: ${socket.id} ${socket.user ? `(${socket.user.username})` : '(guest)'}`)

    // ── Contest rooms ──
    socket.on('contest:join', ({ contestId }) => {
      socket.join(`contest:${contestId}`)
      socket.to(`contest:${contestId}`).emit('contest:user_joined', {
        userId: socket.user?._id,
        username: socket.user?.username,
      })
    })

    socket.on('contest:leave', ({ contestId }) => {
      socket.leave(`contest:${contestId}`)
    })

    // ── Submission events (fired by server when status changes) ──
    socket.on('submission:watch', ({ submissionId }) => {
      socket.join(`submission:${submissionId}`)
    })

    // ── Notifications ──
    socket.on('notifications:read', () => {
      if (socket.user) {
        socket.to(`user:${socket.user._id}`).emit('notifications:updated')
      }
    })

    // ── Real-time cursor (collaboration - future) ──
    socket.on('editor:cursor', (data) => {
      socket.to(data.roomId).emit('editor:cursor', { ...data, userId: socket.user?._id })
    })

    // ── Typing indicator in discussions ──
    socket.on('discussion:typing', ({ discussionId }) => {
      socket.to(`discussion:${discussionId}`).emit('discussion:typing', {
        username: socket.user?.username,
      })
    })

    socket.on('discussion:join', ({ discussionId }) => {
      socket.join(`discussion:${discussionId}`)
    })

    socket.on('disconnect', () => {
      logger.info(`Socket disconnected: ${socket.id}`)
    })
  })

  // Helper: broadcast contest leaderboard update
  const broadcastLeaderboard = (contestId, leaderboard) => {
    io.to(`contest:${contestId}`).emit('contest:leaderboard', leaderboard)
  }

  // Helper: notify user
  const notifyUser = (userId, notification) => {
    io.to(`user:${userId}`).emit('notification:new', notification)
  }

  return { broadcastLeaderboard, notifyUser }
}
