import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft, MessageSquare, ThumbsUp, ThumbsDown, User, Clock,
  Tag, Sparkles, Send, MoreHorizontal, CheckCircle2, Bookmark, Share2
} from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'
import MarkdownRenderer from '../components/MarkdownRenderer'
import toast from 'react-hot-toast'

// Robust mock data containing full articles and threads
const MOCK_THREADS = {
  '1': {
    _id: '1',
    title: 'How to approach Dynamic Programming problems from scratch?',
    author: 'alice_dev',
    authorAvatar: 'https://ui-avatars.com/api/?name=alice_dev&background=3b82f6&color=fff',
    createdAt: '2026-07-01T10:00:00Z',
    upvotes: 234,
    downvotes: 5,
    views: 3420,
    tags: ['Dynamic Programming', 'Beginner'],
    type: 'question',
    body: `I've been struggling with DP problems for weeks. Every time I see a DP problem, I freeze. Can anyone share a structured approach to tackle DP from scratch?

I understand the basic Fibonacci example, but when it comes to problems like *Longest Common Subsequence* or *Knapsack*, I don't even know where to start defining the states.

Here is my typical thought process that fails:
1. I try to write a greedy solution.
2. It fails on edge cases.
3. I give up and look at the solution.

What is the actual framework for solving these? Should I always start with recursion?`,
    comments: [
      {
        id: 'c1',
        author: 'codewizard',
        authorAvatar: 'https://ui-avatars.com/api/?name=codewizard&background=10b981&color=fff',
        createdAt: '2026-07-01T11:20:00Z',
        upvotes: 182,
        isAnswer: true,
        body: `Here is the ultimate 5-step framework for any DP problem. Once you master this, you'll never fear DP again:

### 1. Visualize Examples
Draw a tree of the choices. Don't write code yet. Just see how the problem breaks down into smaller sub-problems.

### 2. Find an appropriate State
What variables do you need to keep track of the current sub-problem? (e.g., \`index i\`, \`weight W\`).

### 3. Find the Recurrence Relation (Transitions)
How does state \`dp[i]\` relate to \`dp[i-1]\`? 
For Knapsack, it's usually: \`dp[i][w] = max(dp[i-1][w], val[i] + dp[i-1][w-wt[i]])\`

### 4. Base Cases
What is the most trivial sub-problem? (e.g., if array is empty, return 0).

### 5. Memoize or Bottom-Up
Start with recursion + memoization (Top-Down). It's much more intuitive. Once it passes, try converting it to Bottom-Up (Tabulation).

Here is a template for Top-Down in Python:
\`\`\`python
def solve(n):
    memo = {}
    def dp(i):
        if i == 0: return base_case
        if i in memo: return memo[i]
        
        # transition
        ans = dp(i-1) + something
        
        memo[i] = ans
        return ans
    return dp(n)
\`\`\`
Stick to this framework and do 20 easy DP problems. You will see the matrix.`
      },
      {
        id: 'c2',
        author: 'byte_ninja',
        authorAvatar: 'https://ui-avatars.com/api/?name=byte_ninja&background=8b5cf6&color=fff',
        createdAt: '2026-07-01T13:45:00Z',
        upvotes: 45,
        isAnswer: false,
        body: `Highly recommend the "Grokking Dynamic Programming" course or the FreeCodeCamp DP video by Alvin Zablan (structy). 

Also, don't jump to Knapsack right away! 
Start with:
1. 1D DP (Climbing Stairs, House Robber)
2. 2D Grid DP (Unique Paths, Minimum Path Sum)
3. Knapsack / Subsequence DP

If you jump to Knapsack before mastering 1D DP, you will hate your life.`
      }
    ]
  },
  '2': {
    _id: '2',
    title: 'Editorial: Two Sum - All 3 approaches explained',
    author: 'codewizard',
    authorAvatar: 'https://ui-avatars.com/api/?name=codewizard&background=10b981&color=fff',
    createdAt: '2026-07-02T15:30:00Z',
    upvotes: 189,
    downvotes: 2,
    views: 2891,
    tags: ['Array', 'Hash Table', 'Editorial'],
    type: 'editorial',
    body: `In this post I explain all three approaches to Two Sum — brute force $O(n^2)$, two-pass hash table $O(n)$, and one-pass hash table $O(n)$.
    
### Approach 1: Brute Force
The simplest approach is to check every possible pair.
\`\`\`java
for (int i = 0; i < nums.length; i++) {
    for (int j = i + 1; j < nums.length; j++) {
        if (nums[i] + nums[j] == target) return new int[]{i, j};
    }
}
\`\`\`
*Time: O(n²), Space: O(1)*

### Approach 2: Two-pass Hash Table
Build a hash map in the first pass. Check for the complement in the second pass.

### Approach 3: One-pass Hash Table (Optimal)
We can build the hash map *while* we are checking for the complement!
\`\`\`python
def twoSum(self, nums: List[int], target: int) -> List[int]:
    numMap = {}
    for i, num in enumerate(nums):
        if target - num in numMap:
            return [numMap[target-num], i]
        numMap[num] = i
\`\`\`
*Time: O(n), Space: O(n)*`,
    comments: [
      {
        id: 'c1',
        author: 'algo_fan',
        authorAvatar: 'https://ui-avatars.com/api/?name=algo_fan&background=6366f1&color=fff',
        createdAt: '2026-07-02T16:00:00Z',
        upvotes: 42,
        isAnswer: false,
        body: `I never thought about doing it in one pass! The logic is so elegant because if a pair exists, the second element we encounter will naturally find the first element already stored in the hash map.`
      }
    ]
  },
  '3': {
    _id: '3',
    title: 'Why is my BFS solution getting TLE on graph problems?',
    author: 'byte_ninja',
    authorAvatar: 'https://ui-avatars.com/api/?name=byte_ninja&background=8b5cf6&color=fff',
    createdAt: '2026-07-03T09:15:00Z',
    upvotes: 45,
    downvotes: 1,
    views: 567,
    tags: ['BFS', 'Graph', 'Help'],
    type: 'question',
    body: `I implemented BFS for a grid traversal problem (finding the shortest path) and I keep getting **Time Limit Exceeded (TLE)** even though I think the complexity should be $O(V+E)$.

Here is my queue logic in Python:
\`\`\`python
q = [start_node]
visited = set()

while q:
    node = q.pop(0) # getting the first element
    visited.add(node)
    
    for neighbor in get_neighbors(node):
        if neighbor not in visited:
            q.append(neighbor)
\`\`\`
What am I doing wrong? The graph has at most 10,000 nodes.`,
    comments: [
      {
        id: 'c1',
        author: 'senior_swe',
        authorAvatar: 'https://ui-avatars.com/api/?name=senior_swe&background=ef4444&color=fff',
        createdAt: '2026-07-03T10:00:00Z',
        upvotes: 89,
        isAnswer: true,
        body: `You have **two critical bugs** that are causing TLE!

### 1. Using a List instead of a Deque
In Python, \`q.pop(0)\` on a standard list takes **O(N)** time because it has to shift all other elements left. This makes your BFS $O(V^2)$.
**Fix:** Use \`collections.deque\` and do \`q.popleft()\`.

### 2. Marking nodes visited AFTER popping
You are adding nodes to \`visited\` *after* popping them. This means you might add the same node to the queue multiple times before it gets processed and added to the visited set!
**Fix:** Mark nodes as visited immediately **when you push them** to the queue.

Correct Code:
\`\`\`python
from collections import deque
q = deque([start_node])
visited = {start_node} # Mark visited here!

while q:
    node = q.popleft() # O(1) time
    for nxt in get_neighbors(node):
        if nxt not in visited:
            visited.add(nxt) # Mark visited before pushing!
            q.append(nxt)
\`\`\`
`
      }
    ]
  },
  '4': {
    _id: '4',
    title: 'Resources: Best resources to prepare for FAANG interviews',
    author: 'rustacean',
    authorAvatar: 'https://ui-avatars.com/api/?name=rustacean&background=f97316&color=fff',
    createdAt: '2026-06-28T20:00:00Z',
    upvotes: 512,
    downvotes: 10,
    views: 7123,
    tags: ['Interview Prep', 'Resources'],
    type: 'general',
    body: `Sharing my curated list of resources that helped me get offers from Google and Meta this year.

### 1. Data Structures and Algorithms
* **CodeForge (obviously):** Stick to the blind 75 or top 150 interview questions. Don't waste time doing 1000 random easy questions.
* **NeetCode:** Unbeatable video explanations.
* **CLRS Book:** Good as a reference, but overkill to read cover-to-cover.

### 2. System Design
* **Designing Data-Intensive Applications (DDIA):** The holy grail. Read chapters 5, 6, and 7 twice.
* **ByteByteGo / Alex Xu:** Best for seeing how real architectures are drawn and discussed.
* **Grokking the System Design Interview:** Great templates for standard questions (URL shortener, Twitter, etc).

### 3. Behavioral
* Have 4-5 core stories prepared that you can twist to fit the STAR method (Situation, Task, Action, Result).
* Emphasize *impact* over just what you coded.`,
    comments: [
      {
        id: 'c1',
        author: 'newbie123',
        authorAvatar: 'https://ui-avatars.com/api/?name=newbie123&background=14b8a6&color=fff',
        createdAt: '2026-06-29T08:00:00Z',
        upvotes: 15,
        isAnswer: false,
        body: `Thanks for the list! How much time did you spend on System Design vs Leetcode?`
      },
      {
        id: 'c2',
        author: 'rustacean',
        authorAvatar: 'https://ui-avatars.com/api/?name=rustacean&background=f97316&color=fff',
        createdAt: '2026-06-29T10:00:00Z',
        upvotes: 40,
        isAnswer: true,
        body: `I spent about 70% of my time on algorithms and 30% on System Design. However, this ratio shifts depending on your level. For a mid-level/senior role, System Design is heavily weighted, so it should be closer to 50/50.`
      }
    ]
  },
  '5': {
    _id: '5',
    title: 'Trapping Rain Water - Stack approach vs Two Pointers',
    author: 'jsmaster',
    authorAvatar: 'https://ui-avatars.com/api/?name=jsmaster&background=eab308&color=fff',
    createdAt: '2026-07-04T08:00:00Z',
    upvotes: 78,
    downvotes: 3,
    views: 932,
    tags: ['Stack', 'Two Pointers', 'Hard'],
    type: 'question',
    body: `I just solved the *Trapping Rain Water* problem. I initially used a monotonic decreasing stack, which was pretty intuitive to me (find a taller bar, calculate the basin). 

Then I looked at the optimal Two Pointers approach. While I get how it works mathematically (\`left_max\` and \`right_max\`), it feels like a "trick" that's hard to come up with naturally in an interview.

Which one should I prefer in an interview setting? Does the interviewer care if I use O(n) space with the stack instead of O(1) space with two pointers?`,
    comments: [
      {
        id: 'c1',
        author: 'interview_god',
        authorAvatar: 'https://ui-avatars.com/api/?name=interview_god&background=0ea5e9&color=fff',
        createdAt: '2026-07-04T08:30:00Z',
        upvotes: 56,
        isAnswer: true,
        body: `Start with the Stack or Dynamic Programming (Prefix Max) approach!

**Never jump straight to the O(1) space trick.** 
If you memorize the Two Pointer approach and just write it out in 5 minutes, the interviewer will assume you memorized it and might throw a harder follow-up at you.

Instead:
1. Explain the O(N) space DP approach (precomputing \`left_max\` array and \`right_max\` array).
2. Code it out if they ask.
3. Then say: *"Wait, since I only need the max values up to the current pointer, I can optimize the space to O(1) using two pointers."*

This shows your problem-solving progression. Also, the stack approach is actually a very versatile pattern (Monotonic Stack) that applies to many other hard problems (like Largest Rectangle in Histogram), so it's a great tool to demonstrate.`
      }
    ]
  }
}

// Fallback mock thread for other IDs
const FALLBACK_THREAD = {
  _id: 'fallback',
  title: 'Discussion Thread',
  author: 'user_unknown',
  authorAvatar: 'https://ui-avatars.com/api/?name=user&background=cbd5e1&color=fff',
  createdAt: new Date().toISOString(),
  upvotes: 0,
  downvotes: 0,
  views: 0,
  tags: ['General'],
  type: 'general',
  body: 'This thread is currently unavailable or still being populated by the backend.',
  comments: []
}

export default function DiscussionDetailPage() {
  const { id } = useParams()
  const { isDark } = useTheme()
  const { user } = useAuth()
  
  const [thread, setThread] = useState(null)
  const [loading, setLoading] = useState(true)
  const [replyText, setReplyText] = useState('')
  const [isSummarizing, setIsSummarizing] = useState(false)
  const [aiSummary, setAiSummary] = useState(null)
  const [voted, setVoted] = useState({}) // track upvotes

  const card = isDark ? 'bg-[#1e293b] border-white/10' : 'bg-white border-black/10'
  const muted = isDark ? 'text-slate-400' : 'text-slate-500'

  useEffect(() => {
    // Simulate fetching from backend
    setTimeout(() => {
      setThread(MOCK_THREADS[id] || FALLBACK_THREAD)
      setLoading(false)
    }, 600)
  }, [id])

  const handleVote = (itemId, type) => {
    if (!user) { toast.error('Please sign in to vote'); return }
    setVoted((prev) => ({ ...prev, [itemId]: prev[itemId] === type ? null : type }))
  }

  const handleSummarize = async () => {
    setIsSummarizing(true)
    // Simulate AI delay
    await new Promise((r) => setTimeout(r, 2500))
    setAiSummary(
      "**AI Summary:** The author struggles with Dynamic Programming (DP) beyond basic problems. The top answer provides a 5-step framework: 1) Visualize examples, 2) Define state, 3) Find recurrence relation, 4) Define base cases, 5) Use Top-Down memoization first. Another user suggests starting with 1D DP (House Robber) before moving to 2D grids and Knapsack problems."
    )
    setIsSummarizing(false)
    toast.success('AI Summary Generated!')
  }

  const submitReply = () => {
    if (!replyText.trim()) return
    toast.success('Reply posted successfully!')
    setReplyText('')
    // In a real app, this would update the state with the new comment
  }

  const timeAgo = (dateStr) => {
    const diff = Date.now() - new Date(dateStr)
    if (diff < 60000) return 'just now'
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`
    return `${Math.floor(diff / 86400000)}d ago`
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-black/5 dark:bg-white/5 rounded-lg w-3/4 mx-auto"></div>
          <div className="h-4 bg-black/5 dark:bg-white/5 rounded-lg w-1/2 mx-auto"></div>
          <div className="h-32 bg-black/5 dark:bg-white/5 rounded-2xl w-full mt-8"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 py-8">
      {/* Back button */}
      <Link to="/discuss" className={`inline-flex items-center gap-2 text-sm font-medium hover:text-blue-500 mb-6 transition-colors ${muted}`}>
        <ArrowLeft className="w-4 h-4" /> Back to Discuss
      </Link>

      {/* Main Post */}
      <div className={`rounded-2xl border mb-8 overflow-hidden ${card}`}>
        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className={`px-2 py-0.5 text-xs rounded-full border font-medium uppercase tracking-wider ${
              thread.type === 'question' ? 'bg-blue-500/10 border-blue-500/30 text-blue-400' :
              thread.type === 'editorial' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' :
              'bg-violet-500/10 border-violet-500/30 text-violet-400'
            }`}>
              {thread.type}
            </span>
            {thread.tags.map((tag) => (
              <span key={tag} className={`px-2 py-0.5 text-[11px] rounded border font-medium ${isDark ? 'border-white/10 text-slate-400' : 'border-black/10 text-slate-500'}`}>
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-2xl md:text-3xl font-bold mb-6 leading-tight">{thread.title}</h1>

          <div className="flex items-center justify-between mb-8 pb-8 border-b border-black/10 dark:border-white/10">
            <div className="flex items-center gap-3">
              <img src={thread.authorAvatar} alt="" className="w-10 h-10 rounded-full shadow-sm" />
              <div>
                <p className="font-semibold text-sm">{thread.author}</p>
                <p className={`text-xs ${muted}`}>{new Date(thread.createdAt).toLocaleDateString()} · {thread.views.toLocaleString()} views</p>
              </div>
            </div>
            
            {/* AI Summary Button */}
            {!aiSummary && (
              <button
                onClick={handleSummarize}
                disabled={isSummarizing}
                className="hidden sm:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-600/10 to-fuchsia-600/10 hover:from-violet-600/20 hover:to-fuchsia-600/20 border border-violet-500/20 text-violet-500 dark:text-violet-400 rounded-xl text-sm font-medium transition-all"
              >
                {isSummarizing ? (
                  <Sparkles className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4" />
                )}
                {isSummarizing ? 'Analyzing thread...' : 'Summarize Thread'}
              </button>
            )}
          </div>

          {/* AI Summary Box */}
          <AnimatePresence>
            {aiSummary && (
              <motion.div
                initial={{ opacity: 0, y: -10, height: 0 }}
                animate={{ opacity: 1, y: 0, height: 'auto' }}
                className="mb-8"
              >
                <div className={`p-5 rounded-2xl border border-violet-500/30 bg-gradient-to-br from-violet-500/10 to-fuchsia-500/5`}>
                  <p className="flex items-center gap-2 text-violet-500 dark:text-violet-400 font-semibold mb-2">
                    <Sparkles className="w-4 h-4" /> AI Generated Summary
                  </p>
                  <MarkdownRenderer content={aiSummary} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Post Body Markdown */}
          <div className="min-h-[150px]">
            <MarkdownRenderer content={thread.body} />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4 mt-8 pt-4 border-t border-black/10 dark:border-white/10">
            <div className={`flex items-center rounded-lg border ${isDark ? 'border-white/10 bg-white/5' : 'border-black/10 bg-black/5'}`}>
              <button onClick={() => handleVote(thread._id, 'up')} className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium hover:text-emerald-500 transition-colors ${voted[thread._id] === 'up' ? 'text-emerald-500' : muted}`}>
                <ThumbsUp className="w-4 h-4" /> {thread.upvotes + (voted[thread._id] === 'up' ? 1 : 0)}
              </button>
              <div className="w-px h-4 bg-black/10 dark:bg-white/10"></div>
              <button onClick={() => handleVote(thread._id, 'down')} className={`px-3 py-1.5 hover:text-red-500 transition-colors ${voted[thread._id] === 'down' ? 'text-red-500' : muted}`}>
                <ThumbsDown className="w-4 h-4" />
              </button>
            </div>
            
            <button className={`flex items-center gap-1.5 text-sm font-medium hover:text-blue-500 transition-colors ${muted}`}>
              <Bookmark className="w-4 h-4" /> Save
            </button>
            <button className={`flex items-center gap-1.5 text-sm font-medium hover:text-blue-500 transition-colors ${muted}`}>
              <Share2 className="w-4 h-4" /> Share
            </button>
          </div>
        </div>
      </div>

      {/* Comments Section */}
      <div className="mb-12">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-blue-500" /> {thread.comments.length} Comments
        </h2>
        
        <div className="space-y-6">
          {thread.comments.map((comment) => (
            <motion.div
              key={comment.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-5 md:p-6 rounded-2xl border ${
                comment.isAnswer ? (isDark ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-emerald-50 border-emerald-500/30') : card
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <img src={comment.authorAvatar} alt="" className="w-8 h-8 rounded-full" />
                  <div>
                    <Link to={`/profile/${comment.author}`} className="font-semibold text-sm hover:text-blue-500 hover:underline">{comment.author}</Link>
                    <p className={`text-[11px] ${muted}`}>{timeAgo(comment.createdAt)}</p>
                  </div>
                </div>
                {comment.isAnswer && (
                  <span className="flex items-center gap-1 px-2.5 py-1 bg-emerald-500 text-white rounded-lg text-xs font-semibold shadow-sm">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Best Answer
                  </span>
                )}
              </div>

              <div className="pl-11">
                <MarkdownRenderer content={comment.body} />
                
                <div className="flex items-center gap-4 mt-4 pt-4 border-t border-black/5 dark:border-white/5">
                  <button onClick={() => handleVote(comment.id, 'up')} className={`flex items-center gap-1.5 text-xs font-medium hover:text-emerald-500 transition-colors ${voted[comment.id] === 'up' ? 'text-emerald-500' : muted}`}>
                    <ThumbsUp className="w-3.5 h-3.5" /> {comment.upvotes + (voted[comment.id] === 'up' ? 1 : 0)}
                  </button>
                  <button className={`text-xs font-medium hover:text-blue-500 transition-colors ${muted}`}>Reply</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Reply Box */}
      <div className={`p-6 rounded-2xl border ${card}`}>
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          Your Reply
        </h3>
        {user ? (
          <div>
            <textarea
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Write your reply using Markdown... (e.g. **bold**, \`code\`, etc.)"
              rows={5}
              className={`w-full p-4 rounded-xl border outline-none resize-y text-sm mb-4 ${isDark ? 'bg-white/5 border-white/10 text-white focus:border-blue-500/50' : 'bg-black/5 border-black/10 focus:border-blue-500/50'}`}
            />
            <div className="flex items-center justify-between">
              <p className={`text-xs ${muted}`}>Markdown is supported.</p>
              <button
                onClick={submitReply}
                disabled={!replyText.trim()}
                className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-600/50 text-white rounded-xl text-sm font-medium transition-colors"
              >
                <Send className="w-4 h-4" /> Post Reply
              </button>
            </div>
          </div>
        ) : (
          <div className={`text-center py-8 rounded-xl border border-dashed ${isDark ? 'border-white/20' : 'border-black/20'}`}>
            <p className={`text-sm ${muted} mb-4`}>You must be signed in to post a reply.</p>
            <Link to="/login" className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-medium transition-colors">
              Sign In to Reply
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
