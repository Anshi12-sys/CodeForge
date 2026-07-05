const jwt = require('jsonwebtoken')

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET || 'codeforge_access_secret_dev_only'
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'codeforge_refresh_secret_dev_only'
const ACCESS_EXPIRES = process.env.JWT_ACCESS_EXPIRES || '15m'
const REFRESH_EXPIRES = process.env.JWT_REFRESH_EXPIRES || '7d'

const generateAccessToken = (payload) => {
  return jwt.sign(payload, ACCESS_SECRET, { expiresIn: ACCESS_EXPIRES })
}

const generateRefreshToken = (payload) => {
  return jwt.sign(payload, REFRESH_SECRET, { expiresIn: REFRESH_EXPIRES })
}

const verifyAccessToken = (token) => {
  return jwt.verify(token, ACCESS_SECRET)
}

const verifyRefreshToken = (token) => {
  return jwt.verify(token, REFRESH_SECRET)
}

module.exports = { generateAccessToken, generateRefreshToken, verifyAccessToken, verifyRefreshToken }
