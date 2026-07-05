const router = require('express').Router()
const { getContests, getContest, createContest, joinContest, getLeaderboard } = require('../controllers/contest.controller')
const { authenticate } = require('../middleware/auth.middleware')
const { authorize } = require('../middleware/rbac.middleware')

router.get('/', getContests)
router.get('/:id', getContest)
router.get('/:id/leaderboard', getLeaderboard)
router.post('/', authenticate, authorize('admin', 'moderator'), createContest)
router.post('/:id/join', authenticate, joinContest)

module.exports = router
