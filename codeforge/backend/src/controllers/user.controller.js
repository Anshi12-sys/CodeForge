const User = require('../models/User.model')
const Submission = require('../models/Submission.model')
const { success, error, paginated } = require('../utils/apiResponse')
const { asyncHandler } = require('../middleware/errorHandler.middleware')

/** GET /api/users/profile/:username */
const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findOne({ username: req.params.username })
    .select('-password -refreshTokens -emailVerificationToken -passwordResetToken -googleId -githubId')
  if (!user) return error(res, 'User not found', 404)
  return success(res, user)
})

/** PUT /api/users/profile */
const updateProfile = asyncHandler(async (req, res) => {
  const allowed = ['profile.bio', 'profile.country', 'profile.website', 'profile.skills', 'profile.socialLinks']
  const updates = {}

  if (req.body.bio !== undefined) updates['profile.bio'] = req.body.bio
  if (req.body.country !== undefined) updates['profile.country'] = req.body.country
  if (req.body.website !== undefined) updates['profile.website'] = req.body.website
  if (req.body.skills !== undefined) updates['profile.skills'] = req.body.skills
  if (req.body.github !== undefined) updates['profile.socialLinks.github'] = req.body.github
  if (req.body.linkedin !== undefined) updates['profile.socialLinks.linkedin'] = req.body.linkedin

  // Username change (check availability)
  if (req.body.username && req.body.username !== req.user.username) {
    const taken = await User.findOne({ username: req.body.username })
    if (taken) return error(res, 'Username already taken', 409)
    updates.username = req.body.username
  }

  const user = await User.findByIdAndUpdate(req.user._id, { $set: updates }, { new: true, runValidators: true })
    .select('-password -refreshTokens')

  return success(res, user.toSafeObject(), 'Profile updated')
})

/** GET /api/users/stats */
const getStats = asyncHandler(async (req, res) => {
  const userId = req.user._id
  const [user, recentSubmissions] = await Promise.all([
    User.findById(userId).select('stats solvedProblems badges'),
    Submission.find({ userId }).sort({ createdAt: -1 }).limit(10).populate('problemId', 'title slug difficulty'),
  ])

  return success(res, { stats: user.stats, recentSubmissions, badges: user.badges })
})

/** GET /api/users/leaderboard */
const getLeaderboard = asyncHandler(async (req, res) => {
  const { page = 1, limit = 50 } = req.query
  const skip = (Number(page) - 1) * Number(limit)

  const [users, total] = await Promise.all([
    User.find({ isBanned: false })
      .select('username profile.avatar stats.rating stats.problemsSolved stats.streak stats.ranking')
      .sort({ 'stats.rating': -1 })
      .skip(skip)
      .limit(Number(limit)),
    User.countDocuments({ isBanned: false }),
  ])

  const data = users.map((u, i) => ({
    rank: skip + i + 1,
    username: u.username,
    avatar: u.profile?.avatar,
    rating: u.stats.rating,
    problemsSolved: u.stats.problemsSolved,
    streak: u.stats.streak,
  }))

  return paginated(res, data, page, limit, total)
})

/** GET /api/users/calendar */
const getCalendarData = asyncHandler(async (req, res) => {
  const userId = req.user._id
  const oneYearAgo = new Date()
  oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1)

  const submissions = await Submission.aggregate([
    { $match: { userId, status: 'Accepted', createdAt: { $gte: oneYearAgo } } },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        count: { $sum: 1 },
      },
    },
    { $project: { _id: 0, date: '$_id', count: 1 } },
    { $sort: { date: 1 } },
  ])

  return success(res, submissions)
})

module.exports = { getProfile, updateProfile, getStats, getLeaderboard, getCalendarData }
