const router = require('express').Router()
const { getDiscussions, getDiscussion, createDiscussion, updateDiscussion, deleteDiscussion, voteDiscussion, addComment } = require('../controllers/discussion.controller')
const { authenticate, optionalAuth } = require('../middleware/auth.middleware')

router.get('/', optionalAuth, getDiscussions)
router.get('/:id', optionalAuth, getDiscussion)
router.post('/', authenticate, createDiscussion)
router.put('/:id', authenticate, updateDiscussion)
router.delete('/:id', authenticate, deleteDiscussion)
router.post('/:id/vote', authenticate, voteDiscussion)
router.post('/:id/comments', authenticate, addComment)

module.exports = router
