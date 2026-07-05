const rateLimit = require('express-rate-limit')
const logger = require('../utils/logger')

const createLimiter = (windowMs, max, message) =>
  rateLimit({
    windowMs,
    max: 100000,
    message: { success: false, message },
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res, _next, options) => {
      logger.warn(`Rate limit exceeded: ${req.ip} ${req.path}`)
      res.status(429).json(options.message)
    },
  })

// General API limiter
const apiLimiter = createLimiter(15 * 60 * 1000, 300, 'Too many requests. Please try again later.')

// Auth limiter (stricter)
const authLimiter = createLimiter(15 * 60 * 1000, 10, 'Too many authentication attempts. Please wait 15 minutes.')

// Code execution limiter
const executionLimiter = createLimiter(60 * 1000, 20, 'Code execution rate limit exceeded. Please wait a minute.')

// AI limiter
const aiLimiter = createLimiter(60 * 1000, 10, 'AI request rate limit exceeded. Please wait a minute.')

module.exports = { apiLimiter, authLimiter, executionLimiter, aiLimiter }
