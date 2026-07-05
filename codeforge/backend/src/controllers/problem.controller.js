const Problem = require('../models/Problem.model')
const Submission = require('../models/Submission.model')
const { success, error, paginated } = require('../utils/apiResponse')
const { asyncHandler } = require('../middleware/errorHandler.middleware')

/** GET /api/problems */
const getProblems = asyncHandler(async (req, res) => {
  const { difficulty, tags, companies, search, page = 1, limit = 20, sort = 'order' } = req.query
  const filter = { isPublished: true }

  if (difficulty && difficulty !== 'All') filter.difficulty = difficulty
  if (tags) filter.tags = { $in: Array.isArray(tags) ? tags : [tags] }
  if (companies) filter.companies = { $in: Array.isArray(companies) ? companies : [companies] }
  if (search) filter.$text = { $search: search }

  const skip = (Number(page) - 1) * Number(limit)
  const sortObj = sort === 'acceptance' ? { acceptanceRate: -1 } : sort === 'difficulty' ? { difficulty: 1 } : { order: 1 }

  const [problems, total] = await Promise.all([
    Problem.find(filter).select('-hiddenTestCases -editorial').sort(sortObj).skip(skip).limit(Number(limit)),
    Problem.countDocuments(filter),
  ])

  // If user is logged in, mark solved problems
  let solvedIds = new Set()
  if (req.user) {
    const solved = await Submission.find({ userId: req.user._id, status: 'Accepted' }).distinct('problemId')
    solvedIds = new Set(solved.map((id) => id.toString()))
  }

  const data = problems.map((p) => ({
    ...p.toObject(),
    solved: solvedIds.has(p._id.toString()),
  }))

  return paginated(res, data, page, limit, total)
})

/** GET /api/problems/random */
const getRandomProblem = asyncHandler(async (req, res) => {
  const { difficulty } = req.query
  const filter = { isPublished: true }
  if (difficulty) filter.difficulty = difficulty

  const count = await Problem.countDocuments(filter)
  const random = Math.floor(Math.random() * count)
  const problem = await Problem.findOne(filter).skip(random).select('-hiddenTestCases')

  if (!problem) return error(res, 'No problems found', 404)
  return success(res, problem)
})

/** GET /api/problems/:slug */
const getProblem = asyncHandler(async (req, res) => {
  const problem = await Problem.findOne({ slug: req.params.slug, isPublished: true }).select('-hiddenTestCases')
  if (!problem) return error(res, 'Problem not found', 404)

  let solved = false
  if (req.user) {
    const sub = await Submission.findOne({ userId: req.user._id, problemId: problem._id, status: 'Accepted' })
    solved = !!sub
  }

  return success(res, { ...problem.toObject(), solved })
})

/** POST /api/problems (admin) */
const createProblem = asyncHandler(async (req, res) => {
  const problem = await Problem.create({ ...req.body, createdBy: req.user._id })
  return success(res, problem, 'Problem created', 201)
})

/** PUT /api/problems/:id (admin) */
const updateProblem = asyncHandler(async (req, res) => {
  const problem = await Problem.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
  if (!problem) return error(res, 'Problem not found', 404)
  return success(res, problem, 'Problem updated')
})

/** DELETE /api/problems/:id (admin) */
const deleteProblem = asyncHandler(async (req, res) => {
  const problem = await Problem.findByIdAndDelete(req.params.id)
  if (!problem) return error(res, 'Problem not found', 404)
  return success(res, null, 'Problem deleted')
})

module.exports = { getProblems, getProblem, getRandomProblem, createProblem, updateProblem, deleteProblem }
