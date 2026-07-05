const router = require('express').Router()
const { register, login, logout, refreshToken, getMe, forgotPassword, resetPassword, verifyEmail, googleOAuth, githubOAuth } = require('../controllers/auth.controller')
const { authenticate } = require('../middleware/auth.middleware')
const { authLimiter } = require('../middleware/rateLimiter.middleware')

router.post('/register', authLimiter, register)
router.post('/login', authLimiter, login)
router.post('/logout', authenticate, logout)
router.post('/refresh', refreshToken)
router.post('/forgot-password', authLimiter, forgotPassword)
router.post('/reset-password', resetPassword)
router.post('/verify-email', verifyEmail)
router.get('/me', authenticate, getMe)

router.get('/google', googleOAuth)
router.get('/github', githubOAuth)

module.exports = router
