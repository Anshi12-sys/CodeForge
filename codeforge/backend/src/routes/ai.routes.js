const router = require('express').Router()
const { explainError, reviewCode, generateHint, analyzeComplexity, findBugs, optimizeCode, startInterview, submitInterviewAnswer } = require('../controllers/ai.controller')
const { authenticate } = require('../middleware/auth.middleware')
const { aiLimiter } = require('../middleware/rateLimiter.middleware')

// All AI routes require auth + AI rate limit
router.use(authenticate, aiLimiter)

router.post('/explain-error', explainError)
router.post('/review-code', reviewCode)
router.post('/hint', generateHint)
router.post('/complexity', analyzeComplexity)
router.post('/find-bugs', findBugs)
router.post('/optimize', optimizeCode)
router.post('/interview/start', startInterview)
router.post('/interview/submit', submitInterviewAnswer)

module.exports = router
