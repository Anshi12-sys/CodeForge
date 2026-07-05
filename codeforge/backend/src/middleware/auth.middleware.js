const { verifyAccessToken } = require('../utils/jwt')
const { error } = require('../utils/apiResponse')
const User = require('../models/User.model')
const logger = require('../utils/logger')

/**
 * Authenticate — requires valid JWT
 */
const authenticate = async (req, res, next) => {
  try {
    let token = null

    // Check Authorization header
    const authHeader = req.headers.authorization
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1]
    }

    // Fallback: check cookie
    if (!token && req.cookies?.accessToken) {
      token = req.cookies.accessToken
    }

    if (!token) {
      return error(res, 'Authentication required', 401)
    }

    const decoded = verifyAccessToken(token)
    const user = await User.findById(decoded.userId).select('-password -refreshTokens -emailVerificationToken -passwordResetToken')

    if (!user) return error(res, 'User not found', 401)
    if (user.isBanned) return error(res, 'Your account has been suspended', 403)

    req.user = user
    next()
  } catch (err) {
    if (err.name === 'TokenExpiredError') return error(res, 'Token expired', 401)
    if (err.name === 'JsonWebTokenError') return error(res, 'Invalid token', 401)
    logger.error(`Auth middleware error: ${err.message}`)
    return error(res, 'Authentication failed', 401)
  }
}

/**
 * Optional authentication — attaches user if token is present but doesn't block
 */
const optionalAuth = async (req, res, next) => {
  try {
    let token = req.headers.authorization?.split(' ')[1] || req.cookies?.accessToken
    if (token) {
      const decoded = verifyAccessToken(token)
      const user = await User.findById(decoded.userId).select('-password -refreshTokens')
      if (user && !user.isBanned) req.user = user
    }
  } catch {
    // Silently ignore — user just won't be set
  }
  next()
}

module.exports = { authenticate, optionalAuth }
