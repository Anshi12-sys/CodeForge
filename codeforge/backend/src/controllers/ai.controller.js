const aiService = require('../services/ai.service')
const { success, error } = require('../utils/apiResponse')
const { asyncHandler } = require('../middleware/errorHandler.middleware')

/** POST /api/ai/explain-error */
const explainError = asyncHandler(async (req, res) => {
  const { code, error: errorMsg, language } = req.body
  if (!code || !errorMsg || !language) return error(res, 'code, error, and language required', 400)
  const result = await aiService.explainError(code, errorMsg, language)
  return success(res, result)
})

/** POST /api/ai/review-code */
const reviewCode = asyncHandler(async (req, res) => {
  const { code, language, problemTitle = '' } = req.body
  if (!code || !language) return error(res, 'code and language required', 400)
  const result = await aiService.reviewCode(code, language, problemTitle)
  return success(res, result)
})

/** POST /api/ai/hint */
const generateHint = asyncHandler(async (req, res) => {
  const { problemDescription, attemptedCode, language } = req.body
  if (!problemDescription || !attemptedCode || !language) return error(res, 'problemDescription, attemptedCode, language required', 400)
  const result = await aiService.generateHint(problemDescription, attemptedCode, language)
  return success(res, result)
})

/** POST /api/ai/complexity */
const analyzeComplexity = asyncHandler(async (req, res) => {
  const { code, language } = req.body
  if (!code || !language) return error(res, 'code and language required', 400)
  const result = await aiService.analyzeComplexity(code, language)
  return success(res, result)
})

/** POST /api/ai/find-bugs */
const findBugs = asyncHandler(async (req, res) => {
  const { code, language } = req.body
  if (!code || !language) return error(res, 'code and language required', 400)
  const result = await aiService.findBugs(code, language)
  return success(res, result)
})

/** POST /api/ai/optimize */
const optimizeCode = asyncHandler(async (req, res) => {
  const { code, language } = req.body
  if (!code || !language) return error(res, 'code and language required', 400)
  const result = await aiService.optimizeCode(code, language)
  return success(res, result)
})

/** POST /api/ai/interview/start */
const startInterview = asyncHandler(async (req, res) => {
  const { difficulty = 'Medium', topic = 'Arrays' } = req.body
  const result = await aiService.generateInterviewQuestion(difficulty, topic)
  return success(res, result)
})

/** POST /api/ai/interview/submit */
const submitInterviewAnswer = asyncHandler(async (req, res) => {
  const { question, code, language } = req.body
  if (!question || !code || !language) return error(res, 'question, code, language required', 400)
  const result = await aiService.reviewInterviewAnswer(question, code, language)
  return success(res, result)
})

module.exports = { explainError, reviewCode, generateHint, analyzeComplexity, findBugs, optimizeCode, startInterview, submitInterviewAnswer }
