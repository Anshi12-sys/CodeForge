const axios = require('axios')
const logger = require('../utils/logger')

const JUDGE0_BASE = process.env.JUDGE0_API_URL || 'https://judge0-ce.p.rapidapi.com'
const JUDGE0_KEY = process.env.JUDGE0_API_KEY

// Language IDs for Judge0
const LANGUAGE_MAP = {
  javascript: 63,
  python: 71,
  java: 62,
  cpp: 54,
  c: 50,
  csharp: 51,
  go: 60,
  kotlin: 78,
  rust: 73,
  swift: 83,
  php: 68,
}

/**
 * Mock execution result for dev mode
 */
const getMockResult = (code, language, input) => {
  const hasError = code.includes('syntax error') || code.length < 10
  if (hasError) {
    return {
      status: { id: 6, description: 'Compilation Error' },
      stderr: 'SyntaxError: Unexpected token',
      stdout: null,
      time: null,
      memory: null,
    }
  }
  return {
    status: { id: 3, description: 'Accepted' },
    stdout: '[0,1]\n',
    stderr: null,
    time: '0.068',
    memory: 43120,
  }
}

/**
 * Submit code to Judge0 and get result
 */
const runCode = async (code, language, input = '') => {
  const languageId = LANGUAGE_MAP[language]
  if (!languageId) throw new Error(`Unsupported language: ${language}`)

  if (!JUDGE0_KEY) {
    logger.warn('JUDGE0_API_KEY not set — using mock execution')
    const mock = getMockResult(code, language, input)
    return {
      status: mock.status.description,
      stdout: mock.stdout,
      stderr: mock.stderr,
      runtime: mock.time ? `${Math.round(mock.time * 1000)}ms` : null,
      memory: mock.memory ? `${(mock.memory / 1024).toFixed(1)} MB` : null,
    }
  }

  try {
    // Create submission
    const { data: submission } = await axios.post(
      `${JUDGE0_BASE}/submissions?base64_encoded=false&wait=true`,
      {
        source_code: code,
        language_id: languageId,
        stdin: input,
        cpu_time_limit: 5,
        memory_limit: 262144,
      },
      {
        headers: {
          'X-RapidAPI-Key': JUDGE0_KEY,
          'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com',
          'Content-Type': 'application/json',
        },
        timeout: 30000,
      }
    )

    return {
      status: submission.status?.description || 'Unknown',
      stdout: submission.stdout,
      stderr: submission.stderr || submission.compile_output,
      runtime: submission.time ? `${Math.round(submission.time * 1000)}ms` : null,
      memory: submission.memory ? `${(submission.memory / 1024).toFixed(1)} MB` : null,
    }
  } catch (err) {
    logger.error(`Judge0 API error: ${err.message}`)
    throw new Error('Code execution service unavailable')
  }
}

/**
 * Run code against multiple test cases
 */
const submitCode = async (code, language, testCases) => {
  const results = []
  let passed = 0

  for (const tc of testCases) {
    const result = await runCode(code, language, tc.input)
    const actualOutput = (result.stdout || '').trim()
    const expectedOutput = tc.output.trim()
    const isCorrect = actualOutput === expectedOutput

    results.push({
      input: tc.input,
      expectedOutput,
      actualOutput,
      isCorrect,
      runtime: result.runtime,
      memory: result.memory,
      status: result.status,
      error: result.stderr,
    })

    if (isCorrect) passed++
  }

  const allPassed = passed === testCases.length
  return {
    status: allPassed ? 'Accepted' : results.some((r) => r.error) ? 'Runtime Error' : 'Wrong Answer',
    testCasesPassed: passed,
    totalTestCases: testCases.length,
    results,
    runtime: results[results.length - 1]?.runtime,
    memory: results[results.length - 1]?.memory,
  }
}

module.exports = { runCode, submitCode, LANGUAGE_MAP }
