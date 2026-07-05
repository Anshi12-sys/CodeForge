require('dotenv').config()
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const User = require('../models/User.model')
const Problem = require('../models/Problem.model')
const Contest = require('../models/Contest.model')
const Discussion = require('../models/Discussion.model')

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/codeforge'

const PROBLEMS = [
  {
    title: 'Two Sum', difficulty: 'Easy', tags: ['Array', 'Hash Table'], companies: ['Google', 'Amazon', 'Apple'],
    description: `Given an array of integers \`nums\` and an integer \`target\`, return **indices** of the two numbers such that they add up to \`target\`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.`,
    examples: [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].' },
      { input: 'nums = [3,2,4], target = 6', output: '[1,2]', explanation: '' },
    ],
    visibleTestCases: [{ input: '2 7 11 15\n9', output: '0 1' }, { input: '3 2 4\n6', output: '1 2' }],
    hiddenTestCases: [{ input: '3 3\n6', output: '0 1' }, { input: '1 2 3 4 5\n9', output: '3 4' }],
    constraints: ['2 ≤ nums.length ≤ 10⁴', '-10⁹ ≤ nums[i] ≤ 10⁹', 'Only one valid answer exists.'],
    hints: ['Try using a hash map to store numbers you have seen.'],
    starterCode: [
      { language: 'javascript', code: 'var twoSum = function(nums, target) {\n    \n};' },
      { language: 'python', code: 'class Solution:\n    def twoSum(self, nums, target):\n        ' },
      { language: 'java', code: 'class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        \n    }\n}' },
    ],
    acceptanceRate: 49.2, totalSubmissions: 12400000, totalAccepted: 6100000,
    isPublished: true, order: 1,
  },
  {
    title: 'Valid Parentheses', difficulty: 'Easy', tags: ['String', 'Stack'], companies: ['Google', 'Facebook', 'Amazon'],
    description: `Given a string \`s\` containing just the characters \`'('\`, \`')'\`, \`'{'\`, \`'}'\`, \`'['\` and \`']'\`, determine if the input string is **valid**.\n\nAn input string is valid if:\n- Open brackets must be closed by the same type of brackets.\n- Open brackets must be closed in the correct order.`,
    examples: [
      { input: 's = "()"', output: 'true', explanation: '' },
      { input: 's = "()[]{}"', output: 'true', explanation: '' },
      { input: 's = "(]"', output: 'false', explanation: '' },
    ],
    visibleTestCases: [{ input: '()', output: 'true' }, { input: '()[]{}\n', output: 'true' }],
    hiddenTestCases: [{ input: '(]', output: 'false' }, { input: '{[]}', output: 'true' }],
    constraints: ['1 ≤ s.length ≤ 10⁴', 's consists of parentheses only "()[]{}"'],
    hints: ['Use a stack to track open brackets.'],
    starterCode: [
      { language: 'javascript', code: 'var isValid = function(s) {\n    \n};' },
      { language: 'python', code: 'class Solution:\n    def isValid(self, s: str) -> bool:\n        ' },
    ],
    acceptanceRate: 40.7, totalSubmissions: 8900000, totalAccepted: 3600000,
    isPublished: true, order: 2,
  },
  {
    title: 'Reverse Linked List', difficulty: 'Easy', tags: ['Linked List', 'Recursion'], companies: ['Amazon', 'Adobe', 'Microsoft'],
    description: 'Given the head of a singly linked list, reverse the list, and return the reversed list.',
    examples: [
      { input: 'head = [1,2,3,4,5]', output: '[5,4,3,2,1]', explanation: '' },
      { input: 'head = [1,2]', output: '[2,1]', explanation: '' },
    ],
    visibleTestCases: [{ input: '1 2 3 4 5', output: '5 4 3 2 1' }],
    hiddenTestCases: [{ input: '1 2', output: '2 1' }, { input: '1', output: '1' }],
    constraints: ['The number of nodes in the list is in the range [0, 5000]', '-5000 ≤ Node.val ≤ 5000'],
    hints: ['Think about how to change the pointers.'],
    starterCode: [{ language: 'javascript', code: 'var reverseList = function(head) {\n    \n};' }],
    acceptanceRate: 73.4, isPublished: true, order: 3,
  },
  {
    title: 'Maximum Subarray', difficulty: 'Medium', tags: ['Array', 'Dynamic Programming'], companies: ['Microsoft', 'Amazon'],
    description: 'Given an integer array nums, find the subarray with the largest sum, and return its sum.',
    examples: [{ input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]', output: '6', explanation: 'The subarray [4,-1,2,1] has the largest sum 6.' }],
    visibleTestCases: [{ input: '-2 1 -3 4 -1 2 1 -5 4', output: '6' }],
    hiddenTestCases: [{ input: '1', output: '1' }, { input: '5 4 -1 7 8', output: '23' }],
    constraints: ['1 ≤ nums.length ≤ 10⁵', '-10⁴ ≤ nums[i] ≤ 10⁴'],
    hints: ["Think about Kadane's algorithm."],
    starterCode: [{ language: 'javascript', code: 'var maxSubArray = function(nums) {\n    \n};' }],
    acceptanceRate: 49.6, isPublished: true, order: 4,
  },
  {
    title: 'Climbing Stairs', difficulty: 'Easy', tags: ['Math', 'Dynamic Programming', 'Memoization'], companies: ['Amazon', 'Adobe'],
    description: 'You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?',
    examples: [
      { input: 'n = 2', output: '2', explanation: '1. 1 step + 1 step\n2. 2 steps' },
      { input: 'n = 3', output: '3', explanation: '1. 1+1+1, 2. 1+2, 3. 2+1' },
    ],
    visibleTestCases: [{ input: '2', output: '2' }, { input: '3', output: '3' }],
    hiddenTestCases: [{ input: '5', output: '8' }, { input: '10', output: '89' }],
    constraints: ['1 ≤ n ≤ 45'],
    hints: ['This is basically a Fibonacci sequence problem.'],
    starterCode: [{ language: 'javascript', code: 'var climbStairs = function(n) {\n    \n};' }],
    acceptanceRate: 51.2, isPublished: true, order: 5,
  },
  {
    title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', tags: ['Array', 'Dynamic Programming'], companies: ['Amazon', 'Facebook', 'Bloomberg'],
    description: 'You are given an array prices where prices[i] is the price of a given stock on the ith day. Find the maximum profit you can achieve by choosing a single day to buy and a single day to sell.',
    examples: [{ input: 'prices = [7,1,5,3,6,4]', output: '5', explanation: 'Buy on day 2 (price=1) and sell on day 5 (price=6), profit = 6-1 = 5.' }],
    visibleTestCases: [{ input: '7 1 5 3 6 4', output: '5' }],
    hiddenTestCases: [{ input: '7 6 4 3 1', output: '0' }, { input: '1 2', output: '1' }],
    constraints: ['1 ≤ prices.length ≤ 10⁵', '0 ≤ prices[i] ≤ 10⁴'],
    hints: ['Track minimum price seen so far.'],
    starterCode: [{ language: 'javascript', code: 'var maxProfit = function(prices) {\n    \n};' }],
    acceptanceRate: 54.1, isPublished: true, order: 6,
  },
  {
    title: 'Number of Islands', difficulty: 'Medium', tags: ['Array', 'DFS', 'BFS', 'Union Find', 'Matrix'], companies: ['Amazon', 'Google', 'Facebook'],
    description: 'Given an m x n 2D binary grid which represents a map of "1"s (land) and "0"s (water), return the number of islands.',
    examples: [{ input: 'grid = [["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]', output: '1', explanation: '' }],
    visibleTestCases: [{ input: '1 1 1 1 0\n1 1 0 1 0\n1 1 0 0 0\n0 0 0 0 0', output: '1' }],
    hiddenTestCases: [{ input: '1 1 0 0 0\n1 1 0 0 0\n0 0 1 0 0\n0 0 0 1 1', output: '3' }],
    constraints: ['m == grid.length', 'n == grid[i].length', '1 ≤ m, n ≤ 300'],
    hints: ['Use DFS/BFS to mark visited land cells.'],
    starterCode: [{ language: 'javascript', code: 'var numIslands = function(grid) {\n    \n};' }],
    acceptanceRate: 56.7, isPublished: true, order: 7,
  },
  {
    title: 'LRU Cache', difficulty: 'Medium', tags: ['Hash Table', 'Linked List', 'Design'], companies: ['Amazon', 'Microsoft', 'Adobe'],
    description: 'Design a data structure that follows the constraints of a Least Recently Used (LRU) cache. Implement the LRUCache class with get and put operations in O(1) time complexity.',
    examples: [{ input: '["LRUCache","put","put","get","put","get","put","get","get","get"]\n[[2],[1,1],[2,2],[1],[3,3],[2],[4,4],[1],[3],[4]]', output: '[null,null,null,1,null,-1,null,-1,3,4]', explanation: '' }],
    visibleTestCases: [{ input: '2\nput 1 1\nput 2 2\nget 1\nput 3 3\nget 2', output: '1\n-1' }],
    hiddenTestCases: [{ input: '1\nput 1 1\nput 2 2\nget 1', output: '-1' }],
    constraints: ['1 ≤ capacity ≤ 3000', '0 ≤ key ≤ 10⁴'],
    hints: ['Use a combination of HashMap and doubly linked list.'],
    starterCode: [{ language: 'javascript', code: 'class LRUCache {\n  constructor(capacity) {\n    \n  }\n  get(key) {}\n  put(key, value) {}\n}' }],
    acceptanceRate: 40.8, isPublished: true, order: 8,
  },
  {
    title: 'Merge Intervals', difficulty: 'Medium', tags: ['Array', 'Sorting'], companies: ['Google', 'Facebook', 'Microsoft'],
    description: 'Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.',
    examples: [{ input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]', output: '[[1,6],[8,10],[15,18]]', explanation: 'Intervals [1,3] and [2,6] overlap, merge to [1,6].' }],
    visibleTestCases: [{ input: '1 3\n2 6\n8 10\n15 18', output: '1 6\n8 10\n15 18' }],
    hiddenTestCases: [{ input: '1 4\n4 5', output: '1 5' }],
    constraints: ['1 ≤ intervals.length ≤ 10⁴'],
    hints: ['Sort by start time first.'],
    starterCode: [{ language: 'javascript', code: 'var merge = function(intervals) {\n    \n};' }],
    acceptanceRate: 46.4, isPublished: true, order: 9,
  },
  {
    title: 'Coin Change', difficulty: 'Medium', tags: ['Array', 'Dynamic Programming', 'BFS'], companies: ['Amazon', 'Microsoft', 'Goldman Sachs'],
    description: 'You are given an integer array coins representing coins of different denominations and an integer amount. Return the fewest number of coins needed to make up that amount, or -1 if it cannot be done.',
    examples: [{ input: 'coins = [1,5,11,25], amount = 36', output: '2', explanation: '25 + 11 = 36' }],
    visibleTestCases: [{ input: '1 5 11 25\n36', output: '2' }],
    hiddenTestCases: [{ input: '2\n3', output: '-1' }, { input: '1\n0', output: '0' }],
    constraints: ['1 ≤ coins.length ≤ 12', '0 ≤ amount ≤ 10⁴'],
    hints: ['Think DP bottom-up with dp[i] = min coins to make amount i.'],
    starterCode: [{ language: 'javascript', code: 'var coinChange = function(coins, amount) {\n    \n};' }],
    acceptanceRate: 42.1, isPublished: true, order: 10,
  },
  {
    title: 'Trapping Rain Water', difficulty: 'Hard', tags: ['Array', 'Two Pointers', 'Dynamic Programming', 'Stack'], companies: ['Google', 'Amazon', 'Microsoft'],
    description: 'Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.',
    examples: [{ input: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]', output: '6', explanation: 'The elevation map traps 6 units of rain water.' }],
    visibleTestCases: [{ input: '0 1 0 2 1 0 1 3 2 1 2 1', output: '6' }],
    hiddenTestCases: [{ input: '4 2 0 3 2 5', output: '9' }],
    constraints: ['n == height.length', '1 ≤ n ≤ 2 × 10⁴', '0 ≤ height[i] ≤ 10⁵'],
    hints: ['Try two pointer approach for O(1) space.'],
    starterCode: [{ language: 'javascript', code: 'var trap = function(height) {\n    \n};' }],
    acceptanceRate: 58.9, isPublished: true, order: 11,
  },
  {
    title: 'Word Break', difficulty: 'Medium', tags: ['Array', 'Hash Table', 'String', 'Dynamic Programming', 'Trie', 'Memoization'],
    companies: ['Google', 'Amazon', 'Facebook'],
    description: 'Given a string s and a dictionary of strings wordDict, return true if s can be segmented into a space-separated sequence of one or more dictionary words.',
    examples: [{ input: 's = "leetcode", wordDict = ["leet","code"]', output: 'true', explanation: '"leetcode" can be segmented as "leet code".' }],
    visibleTestCases: [{ input: 'leetcode\nleet code', output: 'true' }],
    hiddenTestCases: [{ input: 'catsandog\ncats dog sand and cat', output: 'false' }],
    constraints: ['1 ≤ s.length ≤ 300'],
    hints: ['Use DP where dp[i] = true if s[0..i-1] can be segmented.'],
    starterCode: [{ language: 'javascript', code: 'var wordBreak = function(s, wordDict) {\n    \n};' }],
    acceptanceRate: 44.7, isPublished: true, order: 12,
  },
]

const USERS = [
  { username: 'admin', email: process.env.ADMIN_EMAIL || 'admin@codeforge.io', password: process.env.ADMIN_PASSWORD || 'Admin@123456', role: 'admin', isEmailVerified: true, profile: { bio: 'Platform Administrator' } },
  { username: 'alice_dev', email: 'alice@example.com', password: 'Password@123', role: 'user', isEmailVerified: true, profile: { bio: 'Full Stack Developer at Google' }, stats: { problemsSolved: 247, rating: 1890, streak: 32 } },
  { username: 'codewizard', email: 'wizard@example.com', password: 'Password@123', role: 'user', isEmailVerified: true, profile: { bio: 'Competitive programmer. ACM ICPC finalist.' }, stats: { problemsSolved: 1103, rating: 2754, streak: 198 } },
  { username: 'pythonista', email: 'python@example.com', password: 'Password@123', role: 'moderator', isEmailVerified: true, profile: { bio: 'Python developer and problem setter' }, stats: { problemsSolved: 985, rating: 2601, streak: 165 } },
  { username: 'byte_ninja', email: 'ninja@example.com', password: 'Password@123', role: 'user', isEmailVerified: true, profile: { bio: 'Systems programmer, Rust enthusiast' }, stats: { problemsSolved: 678, rating: 2103, streak: 89 } },
]

async function seed() {
  console.log('🌱 Starting CodeForge seed...')

  await mongoose.connect(MONGODB_URI)
  console.log('✅ Connected to MongoDB')

  // Clear existing data
  await Promise.all([
    User.deleteMany({}),
    Problem.deleteMany({}),
    Contest.deleteMany({}),
    Discussion.deleteMany({}),
  ])
  console.log('🗑️  Cleared existing data')

  // Seed users — use save() so bcrypt pre-save hook fires
  const createdUsers = []
  for (const userData of USERS) {
    const u = new User(userData)
    await u.save()
    createdUsers.push(u)
  }
  console.log(`👥 Created ${createdUsers.length} users`)
  const adminUser = createdUsers[0]

  // Seed problems — pre-generate slugs (insertMany bypasses hooks)
  const problemsWithCreator = PROBLEMS.map((p) => ({
    ...p,
    createdBy: adminUser._id,
    slug: p.slug || p.title.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim(),
  }))
  const createdProblems = await Problem.insertMany(problemsWithCreator)
  console.log(`📚 Created ${createdProblems.length} problems`)

  // Seed contests
  const now = new Date()
  await Contest.insertMany([
    {
      title: 'Weekly Contest 401',
      description: 'Regular weekly contest with 4 problems.',
      startTime: new Date(now.getTime() - 30 * 60000),
      endTime: new Date(now.getTime() + 60 * 60000),
      problems: createdProblems.slice(0, 4).map((p, i) => ({ problemId: p._id, points: [500, 1000, 1500, 3000][i] })),
      status: 'live',
      isPublic: true,
      createdBy: adminUser._id,
    },
    {
      title: 'Biweekly Contest 138',
      description: 'Biweekly contest - Saturday 8 PM IST.',
      startTime: new Date(now.getTime() + 2 * 24 * 3600000),
      endTime: new Date(now.getTime() + 2 * 24 * 3600000 + 5400000),
      problems: createdProblems.slice(2, 6).map((p, i) => ({ problemId: p._id, points: [500, 1000, 2000, 3000][i] })),
      status: 'upcoming',
      isPublic: true,
      createdBy: adminUser._id,
    },
  ])
  console.log('🏆 Created 2 contests')

  // Seed discussions
  await Discussion.insertMany([
    {
      title: 'How to approach Dynamic Programming problems from scratch?',
      body: 'I\'ve been struggling with DP problems for weeks. Can anyone share a structured approach?',
      author: createdUsers[1]._id,
      type: 'question',
      tags: ['Dynamic Programming', 'Beginner'],
      isPinned: true,
    },
    {
      title: 'Editorial: Two Sum - All 3 approaches explained',
      body: 'Explanation of brute force, two-pass hash table, and one-pass hash table approaches for Two Sum.',
      author: createdUsers[2]._id,
      type: 'editorial',
      tags: ['Array', 'Hash Table'],
      problem: createdProblems[0]._id,
    },
  ])
  console.log('💬 Created discussions')

  console.log('\n✅ Seed complete!')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('🔑 Admin credentials:')
  console.log(`   Email: ${adminUser.email}`)
  console.log(`   Password: ${process.env.ADMIN_PASSWORD || 'Admin@123456'}`)
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')

  await mongoose.disconnect()
  process.exit(0)
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err.message)
  process.exit(1)
})
