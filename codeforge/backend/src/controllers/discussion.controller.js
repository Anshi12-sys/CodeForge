const Discussion = require('../models/Discussion.model')
const { success, error, paginated } = require('../utils/apiResponse')
const { asyncHandler } = require('../middleware/errorHandler.middleware')

/** GET /api/discussions */
const getDiscussions = asyncHandler(async (req, res) => {
  const { type, search, page = 1, limit = 20, problemId } = req.query
  const filter = {}
  if (type) filter.type = type
  if (problemId) filter.problem = problemId
  if (search) filter.$text = { $search: search }

  const skip = (Number(page) - 1) * Number(limit)
  const [discussions, total] = await Promise.all([
    Discussion.find(filter)
      .populate('author', 'username profile.avatar')
      .sort({ isPinned: -1, createdAt: -1 })
      .skip(skip).limit(Number(limit))
      .select('-comments'),
    Discussion.countDocuments(filter),
  ])

  return paginated(res, discussions, page, limit, total)
})

/** GET /api/discussions/:id */
const getDiscussion = asyncHandler(async (req, res) => {
  const discussion = await Discussion.findByIdAndUpdate(
    req.params.id,
    { $inc: { views: 1 } },
    { new: true }
  ).populate('author', 'username profile.avatar').populate('comments.author', 'username profile.avatar')

  if (!discussion) return error(res, 'Discussion not found', 404)
  return success(res, discussion)
})

/** POST /api/discussions */
const createDiscussion = asyncHandler(async (req, res) => {
  const { title, body, type, tags, problem } = req.body
  if (!title || !body) return error(res, 'Title and body are required', 400)

  const discussion = await Discussion.create({
    title, body, type, tags, problem: problem || null,
    author: req.user._id,
  })

  return success(res, await discussion.populate('author', 'username profile.avatar'), 'Discussion created', 201)
})

/** PUT /api/discussions/:id */
const updateDiscussion = asyncHandler(async (req, res) => {
  const discussion = await Discussion.findById(req.params.id)
  if (!discussion) return error(res, 'Discussion not found', 404)

  const isOwner = discussion.author.toString() === req.user._id.toString()
  if (!isOwner && req.user.role !== 'admin' && req.user.role !== 'moderator') {
    return error(res, 'Access denied', 403)
  }

  Object.assign(discussion, req.body)
  await discussion.save()
  return success(res, discussion, 'Discussion updated')
})

/** DELETE /api/discussions/:id */
const deleteDiscussion = asyncHandler(async (req, res) => {
  const discussion = await Discussion.findById(req.params.id)
  if (!discussion) return error(res, 'Discussion not found', 404)

  const isOwner = discussion.author.toString() === req.user._id.toString()
  if (!isOwner && req.user.role !== 'admin') return error(res, 'Access denied', 403)

  await discussion.deleteOne()
  return success(res, null, 'Discussion deleted')
})

/** POST /api/discussions/:id/vote */
const voteDiscussion = asyncHandler(async (req, res) => {
  const { vote } = req.body // 'up' | 'down' | null
  const discussion = await Discussion.findById(req.params.id)
  if (!discussion) return error(res, 'Discussion not found', 404)

  const userId = req.user._id
  discussion.upvotes.pull(userId)
  discussion.downvotes.pull(userId)
  if (vote === 'up') discussion.upvotes.push(userId)
  else if (vote === 'down') discussion.downvotes.push(userId)

  await discussion.save()
  return success(res, { upvotes: discussion.upvotes.length, downvotes: discussion.downvotes.length })
})

/** POST /api/discussions/:id/comments */
const addComment = asyncHandler(async (req, res) => {
  const { body } = req.body
  if (!body) return error(res, 'Comment body required', 400)

  const discussion = await Discussion.findById(req.params.id)
  if (!discussion) return error(res, 'Discussion not found', 404)
  if (discussion.isLocked) return error(res, 'Discussion is locked', 403)

  discussion.comments.push({ author: req.user._id, body })
  await discussion.save()
  await discussion.populate('comments.author', 'username profile.avatar')

  const newComment = discussion.comments[discussion.comments.length - 1]
  return success(res, newComment, 'Comment added', 201)
})

module.exports = { getDiscussions, getDiscussion, createDiscussion, updateDiscussion, deleteDiscussion, voteDiscussion, addComment }
