const bcrypt = require('bcryptjs')
const crypto = require('crypto')
const User = require('../models/User.model')
const { generateAccessToken, generateRefreshToken, verifyRefreshToken } = require('../utils/jwt')
const { success, error } = require('../utils/apiResponse')
const { asyncHandler } = require('../middleware/errorHandler.middleware')
const logger = require('../utils/logger')

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
  maxAge: 7 * 24 * 60 * 60 * 1000,
}

/** POST /api/auth/register */
const register = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body

  if (!username || !email || !password) return error(res, 'All fields required', 400)
  if (password.length < 8) return error(res, 'Password must be at least 8 characters', 400)

  const exists = await User.findOne({ $or: [{ email: email.toLowerCase() }, { username }] })
  if (exists) {
    return error(res, exists.email === email.toLowerCase() ? 'Email already registered' : 'Username already taken', 409)
  }

  const user = await User.create({
    username: username.trim(),
    email: email.toLowerCase().trim(),
    password,
    isEmailVerified: true, // Skip email verification in dev; set to false in prod
  })

  logger.info(`New user registered: ${user.username} (${user.email})`)
  return success(res, { message: 'Account created successfully. You can now log in.' }, 'Registration successful', 201)
})

/** POST /api/auth/login */
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body
  if (!email || !password) return error(res, 'Email and password required', 400)

  const user = await User.findOne({ email: email.toLowerCase() })
  if (!user || !user.password) return error(res, 'Invalid email or password', 401)
  if (user.isBanned) return error(res, 'Your account has been suspended', 403)

  const isMatch = await user.comparePassword(password)
  if (!isMatch) return error(res, 'Invalid email or password', 401)

  const payload = { userId: user._id, role: user.role }
  const accessToken = generateAccessToken(payload)
  const refreshToken = generateRefreshToken(payload)

  // Store refresh token
  user.refreshTokens.push({ token: refreshToken })
  if (user.refreshTokens.length > 5) user.refreshTokens = user.refreshTokens.slice(-5)
  await user.save()

  res.cookie('refreshToken', refreshToken, COOKIE_OPTIONS)
  return success(res, {
    user: user.toSafeObject(),
    accessToken,
  }, 'Login successful')
})

/** POST /api/auth/logout */
const logout = asyncHandler(async (req, res) => {
  const refreshToken = req.cookies?.refreshToken
  if (refreshToken && req.user) {
    await User.findByIdAndUpdate(req.user._id, {
      $pull: { refreshTokens: { token: refreshToken } },
    })
  }
  res.clearCookie('refreshToken')
  return success(res, null, 'Logged out successfully')
})

/** POST /api/auth/refresh */
const refreshToken = asyncHandler(async (req, res) => {
  const token = req.cookies?.refreshToken || req.body?.refreshToken
  if (!token) return error(res, 'Refresh token required', 401)

  let decoded
  try { decoded = verifyRefreshToken(token) } catch { return error(res, 'Invalid refresh token', 401) }

  const user = await User.findOne({ _id: decoded.userId, 'refreshTokens.token': token })
  if (!user) return error(res, 'Refresh token revoked', 401)

  const payload = { userId: user._id, role: user.role }
  const newAccessToken = generateAccessToken(payload)
  const newRefreshToken = generateRefreshToken(payload)

  // Rotate refresh token
  await User.findByIdAndUpdate(user._id, {
    $pull: { refreshTokens: { token } },
    $push: { refreshTokens: { token: newRefreshToken } },
  })

  res.cookie('refreshToken', newRefreshToken, COOKIE_OPTIONS)
  return success(res, { accessToken: newAccessToken }, 'Token refreshed')
})

/** GET /api/auth/me */
const getMe = asyncHandler(async (req, res) => {
  return success(res, req.user.toSafeObject())
})

/** POST /api/auth/forgot-password */
const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body
  const user = await User.findOne({ email: email?.toLowerCase() })

  // Always return success to prevent email enumeration
  if (!user) return success(res, null, 'If that email exists, a reset link has been sent')

  const token = crypto.randomBytes(32).toString('hex')
  user.passwordResetToken = crypto.createHash('sha256').update(token).digest('hex')
  user.passwordResetExpires = Date.now() + 3600000 // 1 hour
  await user.save()

  logger.info(`Password reset requested for: ${email}`)
  return success(res, null, 'If that email exists, a reset link has been sent')
})

/** POST /api/auth/reset-password */
const resetPassword = asyncHandler(async (req, res) => {
  const { token, password } = req.body
  if (!token || !password) return error(res, 'Token and password required', 400)

  const hashedToken = crypto.createHash('sha256').update(token).digest('hex')
  const user = await User.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpires: { $gt: Date.now() },
  })

  if (!user) return error(res, 'Invalid or expired reset token', 400)

  user.password = password
  user.passwordResetToken = undefined
  user.passwordResetExpires = undefined
  user.refreshTokens = []
  await user.save()

  return success(res, null, 'Password reset successfully. Please log in.')
})

/** POST /api/auth/verify-email */
const verifyEmail = asyncHandler(async (req, res) => {
  const { token } = req.body
  const hashedToken = crypto.createHash('sha256').update(token).digest('hex')
  const user = await User.findOne({ emailVerificationToken: hashedToken })
  if (!user) return error(res, 'Invalid verification token', 400)

  user.isEmailVerified = true
  user.emailVerificationToken = undefined
  await user.save()

  return success(res, null, 'Email verified successfully')
})

/** GET /api/auth/google (MOCK OAUTH) */
const googleOAuth = asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: 'admin@codeforge.io' })
  if (!user) return error(res, 'Mock user not found', 404)
  
  const payload = { userId: user._id, role: user.role }
  const refreshToken = generateRefreshToken(payload)
  
  user.refreshTokens.push({ token: refreshToken })
  if (user.refreshTokens.length > 5) user.refreshTokens = user.refreshTokens.slice(-5)
  await user.save()

  res.cookie('refreshToken', refreshToken, COOKIE_OPTIONS)
  res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:5173'}/dashboard`)
})

/** GET /api/auth/github (MOCK OAUTH) */
const githubOAuth = asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: 'admin@codeforge.io' })
  if (!user) return error(res, 'Mock user not found', 404)
  
  const payload = { userId: user._id, role: user.role }
  const refreshToken = generateRefreshToken(payload)
  
  user.refreshTokens.push({ token: refreshToken })
  if (user.refreshTokens.length > 5) user.refreshTokens = user.refreshTokens.slice(-5)
  await user.save()

  res.cookie('refreshToken', refreshToken, COOKIE_OPTIONS)
  res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:5173'}/dashboard`)
})

module.exports = { register, login, logout, refreshToken, getMe, forgotPassword, resetPassword, verifyEmail, googleOAuth, githubOAuth }
