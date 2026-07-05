import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, MessageSquare, ThumbsUp, ThumbsDown, ChevronUp, Tag, Plus, User, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const DISCUSSIONS = [
  {
    _id: '1', title: 'How to approach Dynamic Programming problems from scratch?',
    author: 'alice_dev', createdAt: '2026-07-01T10:00:00Z',
    upvotes: 234, downvotes: 5, comments: 47, views: 3420,
    tags: ['Dynamic Programming', 'Beginner'], type: 'question',
    body: 'I\'ve been struggling with DP problems for weeks. Every time I see a DP problem, I freeze. Can anyone share a structured approach to tackle DP from scratch?',
    pinned: true,
  },
  {
    _id: '2', title: 'Editorial: Two Sum - All 3 approaches explained',
    author: 'codewizard', createdAt: '2026-07-02T15:30:00Z',
    upvotes: 189, downvotes: 2, comments: 23, views: 2891,
    tags: ['Array', 'Hash Table', 'Editorial'], type: 'editorial',
    body: 'In this post I explain all three approaches to Two Sum — brute force O(n²), two-pass hash table O(n), and one-pass hash table O(n).',
    pinned: false,
  },
  {
    _id: '3', title: 'Why is my BFS solution getting TLE on graph problems?',
    author: 'byte_ninja', createdAt: '2026-07-03T09:15:00Z',
    upvotes: 45, downvotes: 1, comments: 12, views: 567,
    tags: ['BFS', 'Graph', 'Help'], type: 'question',
    body: 'I implemented BFS for a grid traversal problem and keep getting TLE even though I think the complexity should be O(V+E).',
    pinned: false,
  },
  {
    _id: '4', title: 'Resources: Best resources to prepare for FAANG interviews',
    author: 'rustacean', createdAt: '2026-06-28T20:00:00Z',
    upvotes: 512, downvotes: 10, comments: 68, views: 7123,
    tags: ['Interview Prep', 'Resources'], type: 'general',
    body: 'Sharing my curated list of resources that helped me get offers from Google and Meta.',
    pinned: false,
  },
  {
    _id: '5', title: 'Trapping Rain Water - Stack approach vs Two Pointers',
    author: 'jsmaster', createdAt: '2026-07-04T08:00:00Z',
    upvotes: 78, downvotes: 3, comments: 15, views: 932,
    tags: ['Stack', 'Two Pointers', 'Hard'], type: 'question',
    body: 'I understand both approaches for Trapping Rain Water but which one should I use in an interview setting? What are the trade-offs?',
    pinned: false,
  },
]

const TYPE_COLORS = {
  question: 'bg-blue-500/10 border-blue-500/30 text-blue-400',
  editorial: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
  general: 'bg-violet-500/10 border-violet-500/30 text-violet-400',
}

export default function DiscussionPage() {
  const { isDark } = useTheme()
  const { user } = useAuth()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [votedPosts, setVotedPosts] = useState({})

  const card = isDark ? 'bg-[#1e293b] border-white/10' : 'bg-white border-black/10'
  const muted = isDark ? 'text-slate-400' : 'text-slate-500'

  const filtered = DISCUSSIONS.filter((d) => {
    const matchSearch = !search || d.title.toLowerCase().includes(search.toLowerCase()) || d.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
    const matchFilter = filter === 'all' || d.type === filter
    return matchSearch && matchFilter
  })

  const handleVote = (id, type) => {
    if (!user) { toast.error('Sign in to vote'); return }
    setVotedPosts((prev) => ({ ...prev, [id]: prev[id] === type ? null : type }))
    toast.success(`${type === 'up' ? 'Upvoted' : 'Downvoted'}!`)
  }

  const timeAgo = (dateStr) => {
    const diff = Date.now() - new Date(dateStr)
    if (diff < 60000) return 'just now'
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`
    return `${Math.floor(diff / 86400000)}d ago`
  }

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-1">Discuss</h1>
          <p className={muted}>Ask questions, share solutions, and help others</p>
        </div>
        {user && (
          <Link
            to="/discuss/new"
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" /> New Post
          </Link>
        )}
      </div>

      {/* Search + filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${muted}`} />
          <input
            type="text"
            placeholder="Search discussions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-blue-500/40 ${
              isDark ? 'bg-[#1e293b] border-white/10 text-white placeholder:text-slate-500' : 'bg-white border-black/10'
            }`}
          />
        </div>
        <div className={`flex items-center rounded-xl border p-1 ${isDark ? 'bg-[#1e293b] border-white/10' : 'bg-white border-black/10'}`}>
          {['all', 'question', 'editorial', 'general'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
                filter === f ? 'bg-blue-600 text-white' : `${muted} hover:text-white`
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Post list */}
      <div className="space-y-4">
        {filtered.map((post, i) => (
          <motion.div
            key={post._id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className={`p-5 rounded-2xl border transition-colors ${card} ${isDark ? 'hover:bg-white/5' : 'hover:bg-black/5'}`}
          >
            {post.pinned && (
              <p className="text-xs text-amber-400 font-medium mb-2 flex items-center gap-1">📌 Pinned</p>
            )}
            <div className="flex gap-4">
              {/* Vote column */}
              <div className="flex flex-col items-center gap-1 shrink-0">
                <button
                  onClick={() => handleVote(post._id, 'up')}
                  className={`p-1 rounded-lg transition-colors ${votedPosts[post._id] === 'up' ? 'text-emerald-400' : `${muted} hover:text-emerald-400`}`}
                >
                  <ChevronUp className="w-5 h-5" />
                </button>
                <span className={`text-sm font-semibold ${
                  votedPosts[post._id] === 'up' ? 'text-emerald-400' : votedPosts[post._id] === 'down' ? 'text-red-400' : ''
                }`}>
                  {post.upvotes - post.downvotes + (votedPosts[post._id] === 'up' ? 1 : votedPosts[post._id] === 'down' ? -1 : 0)}
                </span>
                <button
                  onClick={() => handleVote(post._id, 'down')}
                  className={`p-1 rounded-lg transition-colors ${votedPosts[post._id] === 'down' ? 'text-red-400' : `${muted} hover:text-red-400`}`}
                >
                  <ChevronUp className="w-5 h-5 rotate-180" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className={`px-2 py-0.5 text-[11px] rounded-full border font-medium ${TYPE_COLORS[post.type]}`}>
                    {post.type}
                  </span>
                  {post.tags.map((tag) => (
                    <span key={tag} className={`px-1.5 py-0.5 text-[10px] rounded border ${isDark ? 'border-white/10 text-slate-400' : 'border-black/10 text-slate-500'}`}>
                      {tag}
                    </span>
                  ))}
                </div>
                <Link to={`/discuss/${post._id}`} className="block">
                  <h3 className="font-semibold text-base hover:text-blue-400 transition-colors mb-1.5 line-clamp-1">{post.title}</h3>
                </Link>
                <p className={`text-xs leading-relaxed line-clamp-2 mb-3 ${muted}`}>{post.body}</p>
                <div className={`flex items-center gap-4 text-xs ${muted}`}>
                  <Link to={`/profile/${post.author}`} className="flex items-center gap-1 hover:text-blue-400">
                    <img src={`https://ui-avatars.com/api/?name=${post.author}&background=3b82f6&color=fff&size=16`} className="w-4 h-4 rounded-full" alt="" />
                    {post.author}
                  </Link>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{timeAgo(post.createdAt)}</span>
                  <span className="flex items-center gap-1"><MessageSquare className="w-3 h-3" />{post.comments} replies</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
