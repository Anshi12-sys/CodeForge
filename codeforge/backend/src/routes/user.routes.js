const router = require('express').Router()
const { getProfile, updateProfile, getStats, getLeaderboard, getCalendarData } = require('../controllers/user.controller')
const { authenticate } = require('../middleware/auth.middleware')

router.get('/leaderboard', getLeaderboard)
router.get('/profile/:username', getProfile)
router.get('/stats', authenticate, getStats)
router.get('/calendar', authenticate, getCalendarData)
router.put('/profile', authenticate, updateProfile)

module.exports = router
