const axios = require('axios')
const logger = require('../utils/logger')

const OPENAI_KEY = process.env.OPENAI_API_KEY
const OPENAI_MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini'

/**
 * Call OpenAI API
 */
const callOpenAI = async (systemPrompt, userMessage) => {
  if (!OPENAI_KEY) return null // Use mock

  const { data } = await axios.post(
    'https://api.openai.com/v1/chat/completions',
    {
      model: OPENAI_MODEL,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
      ],
      temperature: 0.7,
      max_tokens: 1000,
    },
    {
      headers: { Authorization: `Bearer ${OPENAI_KEY}`, 'Content-Type': 'application/json' },
      timeout: 30000,
    }
  )
  return data.choices[0].message.content
}

// ══ Mock responses ══

const MOCK_ERROR_EXPLANATION = {
  errorType: 'IndexError',
  explanation: 'You are accessing an array index that does not exist. On line 5, `nums[i+1]` can be out of bounds when `i` is the last index.',
  whyItHappened: 'The loop condition `i < nums.length` allows `i` to reach `nums.length - 1`, but then accessing `nums[i+1]` goes beyond the array.',
  fix: 'Change the loop to `i < nums.length - 1` or add a bounds check.',
  correctedCode: 'for (let i = 0; i < nums.length - 1; i++) { ... }',
}

const MOCK_CODE_REVIEW = {
  summary: 'Your solution is functional but has room for optimization. The current approach uses O(n²) time complexity.',
  timeComplexity: 'O(n²)',
  spaceComplexity: 'O(1)',
  bugs: [],
  suggestions: [
    'Use a hash map to reduce time complexity from O(n²) to O(n).',
    'Consider edge cases: empty array, single element, negative numbers.',
    'Variable names could be more descriptive.',
  ],
  optimizedCode: `// O(n) solution using hash map
function twoSum(nums, target) {
  const numToIndex = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (numToIndex.has(complement)) return [numToIndex.get(complement), i];
    numToIndex.set(nums[i], i);
  }
}`,
  interviewTip: 'Always start with brute force, state its complexity, then optimize. This shows structured thinking.',
}

const MOCK_HINT = {
  hint: 'Think about what data structure allows O(1) lookups. If you store values you\'ve already seen, can you check in constant time if the complement exists?',
  approach: 'Consider using a hash map where keys are array values and values are their indices.',
}

const MOCK_COMPLEXITY = {
  timeComplexity: 'O(n)',
  spaceComplexity: 'O(n)',
  explanation: 'The single loop gives O(n) time. The hash map stores up to n entries giving O(n) space.',
  bigOBreakdown: [
    { operation: 'Loop', complexity: 'O(n)' },
    { operation: 'Hash map lookup', complexity: 'O(1) avg' },
    { operation: 'Hash map insert', complexity: 'O(1) avg' },
  ],
}

// ══ Service methods ══

const explainError = async (code, errorMessage, language) => {
  const response = await callOpenAI(
    `You are an expert ${language} developer and coding teacher. Explain compiler/runtime errors in simple, clear language suitable for learning developers. Always provide: 1) Error type, 2) Plain explanation, 3) Why it happened, 4) How to fix it, 5) Corrected code snippet. Respond in JSON.`,
    `Code:\n\`\`\`${language}\n${code}\n\`\`\`\nError:\n${errorMessage}`
  )
  if (!response) {
    logger.warn('OpenAI not configured — returning mock AI response')
    return MOCK_ERROR_EXPLANATION
  }
  try { return JSON.parse(response) } catch { return { explanation: response } }
}

const reviewCode = async (code, language, problemTitle = '') => {
  const response = await callOpenAI(
    `You are a Senior Software Engineer conducting technical code reviews. Analyze the code for: correctness, time complexity (Big-O), space complexity, bugs, code style, interview-readiness, and suggest optimizations. Always include an optimizedCode example. Respond in JSON with keys: summary, timeComplexity, spaceComplexity, bugs[], suggestions[], optimizedCode, interviewTip.`,
    `Problem: ${problemTitle}\nLanguage: ${language}\n\nCode:\n\`\`\`${language}\n${code}\n\`\`\``
  )
  if (!response) return MOCK_CODE_REVIEW
  try { return JSON.parse(response) } catch { return { summary: response } }
}

const generateHint = async (problemDescription, attemptedCode, language) => {
  const response = await callOpenAI(
    'You are a patient coding tutor. Give a helpful hint that guides the student toward the solution without giving it away. Be encouraging. Respond in JSON with keys: hint (string), approach (string).',
    `Problem:\n${problemDescription}\n\nAttempted Code:\n\`\`\`${language}\n${attemptedCode}\n\`\`\``
  )
  if (!response) return MOCK_HINT
  try { return JSON.parse(response) } catch { return { hint: response } }
}

const analyzeComplexity = async (code, language) => {
  const response = await callOpenAI(
    'You are an algorithms expert. Analyze the time and space complexity of the given code. Provide Big-O notation with explanation. Respond in JSON with keys: timeComplexity, spaceComplexity, explanation, bigOBreakdown[].',
    `Language: ${language}\n\nCode:\n\`\`\`${language}\n${code}\n\`\`\``
  )
  if (!response) return MOCK_COMPLEXITY
  try { return JSON.parse(response) } catch { return { explanation: response } }
}

const findBugs = async (code, language) => {
  const response = await callOpenAI(
    'You are a code debugger. Find all bugs, logical errors, potential infinite loops, off-by-one errors, null pointer issues, and memory leaks. Respond in JSON with keys: bugs[] (each with line, description, severity, fix), hasInfiniteLoop, unusedVariables[].',
    `Language: ${language}\n\nCode:\n\`\`\`${language}\n${code}\n\`\`\``
  )
  if (!response) return { bugs: [], hasInfiniteLoop: false, unusedVariables: [] }
  try { return JSON.parse(response) } catch { return { bugs: [], analysis: response } }
}

const optimizeCode = async (code, language) => {
  const response = await callOpenAI(
    'You are a performance optimization expert. Rewrite the code to be more efficient, readable, and production-ready. Respond in JSON with keys: optimizedCode (string), improvements[] (list of changes made), complexityBefore, complexityAfter.',
    `Language: ${language}\n\nOriginal Code:\n\`\`\`${language}\n${code}\n\`\`\``
  )
  if (!response) return { optimizedCode: code, improvements: ['No OpenAI key configured'], complexityBefore: 'Unknown', complexityAfter: 'Unknown' }
  try { return JSON.parse(response) } catch { return { optimizedCode: code, analysis: response } }
}

const generateInterviewQuestion = async (difficulty = 'Medium', topic = 'Arrays') => {
  const response = await callOpenAI(
    'You are a FAANG technical interviewer. Generate a realistic coding interview question. Respond in JSON with keys: title, description, examples[], constraints[], difficulty, topic, hints[].',
    `Generate a ${difficulty} ${topic} coding interview question similar to those asked at Google/Amazon/Meta.`
  )
  if (!response) return {
    title: 'Two Sum',
    description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
    examples: [{ input: 'nums = [2,7,11,15], target = 9', output: '[0,1]' }],
    constraints: ['2 ≤ nums.length ≤ 10⁴'],
    difficulty,
    topic,
    hints: ['Try using a hash map'],
  }
  try { return JSON.parse(response) } catch { return { description: response } }
}

const reviewInterviewAnswer = async (question, code, language) => {
  const response = await callOpenAI(
    'You are a FAANG technical interviewer evaluating a candidate\'s solution. Provide honest, constructive feedback as if in a real interview. Score from 0-100. Respond in JSON with keys: score, passed (bool), feedback, timeComplexity, spaceComplexity, improvements[], interviewTip, hireDecision.',
    `Question:\n${question}\n\nCandidate\'s ${language} Solution:\n\`\`\`${language}\n${code}\n\`\`\``
  )
  if (!response) return {
    score: 75,
    passed: true,
    feedback: 'Good solution with correct approach. Communication could be improved.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    improvements: ['Communicate your thinking out loud', 'Start with brute force before optimizing'],
    interviewTip: 'Always discuss trade-offs between approaches.',
    hireDecision: 'Strong Hire',
  }
  try { return JSON.parse(response) } catch { return { feedback: response, score: 70 } }
}

module.exports = {
  explainError, reviewCode, generateHint, analyzeComplexity,
  findBugs, optimizeCode, generateInterviewQuestion, reviewInterviewAnswer,
}
