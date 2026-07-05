const User = require('../models/User.model')
const Problem = require('../models/Problem.model')
const Submission = require('../models/Submission.model')
const Contest = require('../models/Contest.model')
const { success, error, paginated } = require('../utils/apiResponse')
const { asyncHandler } = require('../middleware/errorHandler.middleware')

/** GET /api/admin/dashboard */
const getDashboardStats = asyncHandler(async (req, res) => {
  const [totalUsers, totalProblems, totalSubmissions, activeContests] = await Promise.all([
    User.countDocuments(),
    Problem.countDocuments(),
    Submission.countDocuments(),
    Contest.countDocuments({ status: 'live' }),
  ])

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const [newUsersToday, submissionsToday] = await Promise.all([
    User.countDocuments({ createdAt: { $gte: today } }),
    Submission.countDocuments({ createdAt: { $gte: today } }),
  ])

  return success(res, { totalUsers, totalProblems, totalSubmissions, activeContests, newUsersToday, submissionsToday })
})

/** GET /api/admin/users */
const getAllUsers = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, search, role } = req.query
  const filter = {}
  if (role) filter.role = role
  if (search) filter.$text = { $search: search }

  const skip = (Number(page) - 1) * Number(limit)
  const [users, total] = await Promise.all([
    User.find(filter).select('-password -refreshTokens').sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    User.countDocuments(filter),
  ])

  return paginated(res, users, page, limit, total)
})

/** PUT /api/admin/users/:id/role */
const updateUserRole = asyncHandler(async (req, res) => {
  const { role } = req.body
  if (!['user', 'moderator', 'admin'].includes(role)) return error(res, 'Invalid role', 400)

  const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select('-password')
  if (!user) return error(res, 'User not found', 404)

  return success(res, user, `Role updated to ${role}`)
})

/** PUT /api/admin/users/:id/ban */
const banUser = asyncHandler(async (req, res) => {
  const { banned = true } = req.body
  const user = await User.findByIdAndUpdate(req.params.id, { isBanned: banned }, { new: true }).select('-password')
  if (!user) return error(res, 'User not found', 404)

  return success(res, user, `User ${banned ? 'banned' : 'unbanned'} successfully`)
})

/** GET /api/admin/problems */
const getAllProblems = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20 } = req.query
  const skip = (Number(page) - 1) * Number(limit)
  const [problems, total] = await Promise.all([
    Problem.find().sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).select('-hiddenTestCases'),
    Problem.countDocuments(),
  ])
  return paginated(res, problems, page, limit, total)
})

/** GET /api/admin/analytics */
const getAnalytics = asyncHandler(async (req, res) => {
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 3600000)

  const [dailySubmissions, languageStats, difficultyStats] = await Promise.all([
    Submission.aggregate([
      { $match: { createdAt: { $gte: sevenDaysAgo } } },
      { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } }, count: { $sum: 1 }, accepted: { $sum: { $cond: [{ $eq: ['$status', 'Accepted'] }, 1, 0] } } } },
      { $sort: { _id: 1 } },
    ]),
    Submission.aggregate([
      { $group: { _id: '$language', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]),
    Problem.aggregate([
      { $group: { _id: '$difficulty', count: { $sum: 1 } } },
    ]),
  ])

  return success(res, { dailySubmissions, languageStats, difficultyStats })
})

module.exports = { getDashboardStats, getAllUsers, updateUserRole, banUser, getAllProblems, getAnalytics }
