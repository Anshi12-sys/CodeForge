const router = require('express').Router()
const { runCode, submitCode, getSubmissions, getSubmission, getSubmissionsByProblem } = require('../controllers/submission.controller')
const { authenticate } = require('../middleware/auth.middleware')
const { executionLimiter } = require('../middleware/rateLimiter.middleware')

router.post('/run', authenticate, executionLimiter, runCode)
router.post('/submit', authenticate, executionLimiter, submitCode)
router.get('/', authenticate, getSubmissions)
router.get('/problem/:problemId', authenticate, getSubmissionsByProblem)
router.get('/:id', authenticate, getSubmission)

module.exports = router
