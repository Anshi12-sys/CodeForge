const Problem = require('../models/Problem.model')
const Submission = require('../models/Submission.model')
const User = require('../models/User.model')
const judgeService = require('../services/judge.service')
const { success, error, paginated } = require('../utils/apiResponse')
const { asyncHandler } = require('../middleware/errorHandler.middleware')
const logger = require('../utils/logger')

/** POST /api/submissions/run */
const runCode = asyncHandler(async (req, res) => {
  const { code, language, input = '', problemId } = req.body
  if (!code || !language) return error(res, 'Code and language are required', 400)

  const result = await judgeService.runCode(code, language, input)
  return success(res, result, 'Code executed')
})

/** POST /api/submissions/submit */
const submitCode = asyncHandler(async (req, res) => {
  const { code, language, problemId } = req.body
  if (!code || !language || !problemId) return error(res, 'Code, language, and problemId required', 400)

  const problem = await Problem.findById(problemId)
  if (!problem) return error(res, 'Problem not found', 404)

  // Run against hidden test cases
  const testCases = problem.hiddenTestCases?.length ? problem.hiddenTestCases : problem.visibleTestCases
  const result = await judgeService.submitCode(code, language, testCases)

  // Save submission
  const submission = await Submission.create({
    userId: req.user._id,
    problemId,
    code,
    language,
    status: result.status,
    runtime: result.runtime || '—',
    memory: result.memory || '—',
    testCasesPassed: result.testCasesPassed,
    totalTestCases: result.totalTestCases,
    errorMessage: result.results?.find((r) => r.error)?.error || '',
    output: result.results?.[0]?.actualOutput || '',
  })

  // Update problem stats
  problem.totalSubmissions += 1
  if (result.status === 'Accepted') {
    problem.totalAccepted += 1
    problem.updateAcceptanceRate()
  }
  await problem.save()

  // Update user stats
  if (result.status === 'Accepted') {
    const alreadySolved = await Submission.countDocuments({
      userId: req.user._id, problemId, status: 'Accepted', _id: { $ne: submission._id },
    })
    if (!alreadySolved) {
      const diff = problem.difficulty
      await User.findByIdAndUpdate(req.user._id, {
        $inc: {
          'stats.problemsSolved': 1,
          'stats.totalSubmissions': 1,
          'stats.acceptedSubmissions': 1,
          [`stats.${diff.toLowerCase()}Count`]: 1,
        },
        $addToSet: { solvedProblems: problemId },
      })
    } else {
      await User.findByIdAndUpdate(req.user._id, {
        $inc: { 'stats.totalSubmissions': 1, 'stats.acceptedSubmissions': 1 },
      })
    }
  } else {
    await User.findByIdAndUpdate(req.user._id, { $inc: { 'stats.totalSubmissions': 1 } })
  }

  // Emit real-time event
  if (req.io && result.status === 'Accepted') {
    req.io.to(`user:${req.user._id}`).emit('submission:accepted', { problemId, submissionId: submission._id })
  }

  return success(res, {
    submissionId: submission._id,
    status: result.status,
    runtime: result.runtime,
    memory: result.memory,
    testCasesPassed: result.testCasesPassed,
    totalTestCases: result.totalTestCases,
  }, `Submission ${result.status}`)
})

/** GET /api/submissions */
const getSubmissions = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20 } = req.query
  const skip = (Number(page) - 1) * Number(limit)

  const [submissions, total] = await Promise.all([
    Submission.find({ userId: req.user._id })
      .populate('problemId', 'title slug difficulty')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .select('-code'),
    Submission.countDocuments({ userId: req.user._id }),
  ])

  return paginated(res, submissions, page, limit, total)
})

/** GET /api/submissions/:id */
const getSubmission = asyncHandler(async (req, res) => {
  const submission = await Submission.findById(req.params.id).populate('problemId', 'title slug difficulty')
  if (!submission) return error(res, 'Submission not found', 404)

  // Only owner or admin can view
  if (submission.userId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return error(res, 'Access denied', 403)
  }

  return success(res, submission)
})

/** GET /api/submissions/problem/:problemId */
const getSubmissionsByProblem = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20 } = req.query
  const skip = (Number(page) - 1) * Number(limit)

  const [submissions, total] = await Promise.all([
    Submission.find({ userId: req.user._id, problemId: req.params.problemId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Submission.countDocuments({ userId: req.user._id, problemId: req.params.problemId }),
  ])

  return paginated(res, submissions, page, limit, total)
})

module.exports = { runCode, submitCode, getSubmissions, getSubmission, getSubmissionsByProblem }
