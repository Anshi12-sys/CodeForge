const router = require('express').Router()
const { getProblems, getProblem, getRandomProblem, createProblem, updateProblem, deleteProblem } = require('../controllers/problem.controller')
const { authenticate, optionalAuth } = require('../middleware/auth.middleware')
const { authorize } = require('../middleware/rbac.middleware')

router.get('/', optionalAuth, getProblems)
router.get('/random', optionalAuth, getRandomProblem)
router.get('/:slug', optionalAuth, getProblem)
router.post('/', authenticate, authorize('admin', 'moderator'), createProblem)
router.put('/:id', authenticate, authorize('admin', 'moderator'), updateProblem)
router.delete('/:id', authenticate, authorize('admin'), deleteProblem)

module.exports = router
