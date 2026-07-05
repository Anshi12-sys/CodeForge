const Contest = require('../models/Contest.model')
const Submission = require('../models/Submission.model')
const User = require('../models/User.model')
const judgeService = require('../services/judge.service')
const Problem = require('../models/Problem.model')
const { success, error, paginated } = require('../utils/apiResponse')
const { asyncHandler } = require('../middleware/errorHandler.middleware')

/** GET /api/contests */
const getContests = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 10 } = req.query
  const filter = {}
  if (status) filter.status = status

  const skip = (Number(page) - 1) * Number(limit)
  const [contests, total] = await Promise.all([
    Contest.find(filter).sort({ startTime: -1 }).skip(skip).limit(Number(limit))
      .populate('createdBy', 'username').select('-participants.solvedProblems'),
    Contest.countDocuments(filter),
  ])

  return paginated(res, contests, page, limit, total)
})

/** GET /api/contests/:id */
const getContest = asyncHandler(async (req, res) => {
  const contest = await Contest.findById(req.params.id)
    .populate('problems.problemId', 'title slug difficulty')
    .populate('createdBy', 'username')
  if (!contest) return error(res, 'Contest not found', 404)
  return success(res, contest)
})

/** POST /api/contests */
const createContest = asyncHandler(async (req, res) => {
  const contest = await Contest.create({ ...req.body, createdBy: req.user._id })
  return success(res, contest, 'Contest created', 201)
})

/** POST /api/contests/:id/join */
const joinContest = asyncHandler(async (req, res) => {
  const contest = await Contest.findById(req.params.id)
  if (!contest) return error(res, 'Contest not found', 404)
  if (contest.status === 'ended') return error(res, 'Contest has ended', 400)

  const alreadyJoined = contest.participants.some((p) => p.userId.toString() === req.user._id.toString())
  if (alreadyJoined) return error(res, 'Already registered for this contest', 400)

  contest.participants.push({ userId: req.user._id })
  await contest.save()

  await User.findByIdAndUpdate(req.user._id, { $inc: { 'stats.contestsParticipated': 1 } })
  return success(res, null, 'Joined contest successfully')
})

/** GET /api/contests/:id/leaderboard */
const getLeaderboard = asyncHandler(async (req, res) => {
  const contest = await Contest.findById(req.params.id)
    .populate('participants.userId', 'username profile.avatar')
  if (!contest) return error(res, 'Contest not found', 404)

  const leaderboard = contest.participants
    .map((p) => ({
      user: p.userId,
      score: p.score,
      rank: p.rank,
      solvedCount: p.solvedProblems?.length || 0,
      joinedAt: p.joinedAt,
    }))
    .sort((a, b) => b.score - a.score)
    .map((p, i) => ({ ...p, rank: i + 1 }))

  return success(res, leaderboard)
})

module.exports = { getContests, getContest, createContest, joinContest, getLeaderboard }
