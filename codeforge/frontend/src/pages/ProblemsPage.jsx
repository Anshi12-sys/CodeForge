import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Filter, ChevronDown, CheckCircle2, Circle, Tag, Building2, Code2, X } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useQuery } from '@tanstack/react-query'
import { problemsAPI } from '../api/index'

// Demo data for when backend is not connected
const DEMO_PROBLEMS = [
  { _id: '1', title: 'Two Sum', slug: 'two-sum', difficulty: 'Easy', tags: ['Array', 'Hash Table'], acceptanceRate: 49.2, totalSubmissions: 12400000, companies: ['Google', 'Amazon', 'Apple'], solved: true },
  { _id: '2', title: 'Add Two Numbers', slug: 'add-two-numbers', difficulty: 'Medium', tags: ['Linked List', 'Math'], acceptanceRate: 40.1, totalSubmissions: 7800000, companies: ['Microsoft', 'Amazon'], solved: false },
  { _id: '3', title: 'Longest Substring Without Repeating Characters', slug: 'longest-substring', difficulty: 'Medium', tags: ['Hash Table', 'String', 'Sliding Window'], acceptanceRate: 33.8, totalSubmissions: 9200000, companies: ['Amazon', 'Adobe'], solved: true },
  { _id: '4', title: 'Median of Two Sorted Arrays', slug: 'median-two-arrays', difficulty: 'Hard', tags: ['Array', 'Binary Search', 'Divide and Conquer'], acceptanceRate: 36.7, totalSubmissions: 4100000, companies: ['Google', 'Apple'], solved: false },
  { _id: '5', title: 'Longest Palindromic Substring', slug: 'longest-palindrome', difficulty: 'Medium', tags: ['String', 'Dynamic Programming'], acceptanceRate: 32.4, totalSubmissions: 5600000, companies: ['Amazon', 'Microsoft'], solved: false },
  { _id: '6', title: 'Valid Parentheses', slug: 'valid-parentheses', difficulty: 'Easy', tags: ['String', 'Stack'], acceptanceRate: 40.7, totalSubmissions: 8900000, companies: ['Google', 'Facebook'], solved: true },
  { _id: '7', title: 'Merge Two Sorted Lists', slug: 'merge-sorted-lists', difficulty: 'Easy', tags: ['Linked List', 'Recursion'], acceptanceRate: 61.2, totalSubmissions: 6700000, companies: ['Amazon'], solved: true },
  { _id: '8', title: 'Maximum Subarray', slug: 'maximum-subarray', difficulty: 'Medium', tags: ['Array', 'Dynamic Programming', 'Divide and Conquer'], acceptanceRate: 49.6, totalSubmissions: 7100000, companies: ['Apple', 'Microsoft'], solved: false },
  { _id: '9', title: 'Climbing Stairs', slug: 'climbing-stairs', difficulty: 'Easy', tags: ['Math', 'Dynamic Programming', 'Memoization'], acceptanceRate: 51.2, totalSubmissions: 5300000, companies: ['Amazon', 'Adobe'], solved: true },
  { _id: '10', title: 'Binary Tree Level Order Traversal', slug: 'binary-tree-level-order', difficulty: 'Medium', tags: ['Tree', 'BFS', 'Binary Tree'], acceptanceRate: 64.5, totalSubmissions: 2900000, companies: ['Amazon', 'Microsoft'], solved: false },
  { _id: '11', title: 'Word Search', slug: 'word-search', difficulty: 'Medium', tags: ['Array', 'Backtracking', 'DFS'], acceptanceRate: 40.2, totalSubmissions: 3200000, companies: ['Google', 'Facebook'], solved: false },
  { _id: '12', title: 'Trapping Rain Water', slug: 'trapping-rain-water', difficulty: 'Hard', tags: ['Array', 'Two Pointers', 'Dynamic Programming'], acceptanceRate: 58.9, totalSubmissions: 2800000, companies: ['Google', 'Amazon', 'Microsoft'], solved: false },
  { _id: '13', title: 'LRU Cache', slug: 'lru-cache', difficulty: 'Medium', tags: ['Hash Table', 'Linked List', 'Design'], acceptanceRate: 40.8, totalSubmissions: 2100000, companies: ['Amazon', 'Microsoft', 'Adobe'], solved: true },
  { _id: '14', title: 'Number of Islands', slug: 'number-of-islands', difficulty: 'Medium', tags: ['Array', 'DFS', 'BFS', 'Union Find'], acceptanceRate: 56.7, totalSubmissions: 3600000, companies: ['Amazon', 'Google'], solved: false },
  { _id: '15', title: 'Course Schedule', slug: 'course-schedule', difficulty: 'Medium', tags: ['DFS', 'BFS', 'Topological Sort'], acceptanceRate: 45.3, totalSubmissions: 1900000, companies: ['Apple', 'Google'], solved: false },
  { _id: '16', title: 'Coin Change', slug: 'coin-change', difficulty: 'Medium', tags: ['Array', 'Dynamic Programming', 'BFS'], acceptanceRate: 42.1, totalSubmissions: 2500000, companies: ['Amazon', 'Microsoft'], solved: false },
  { _id: '17', title: 'Reverse Linked List', slug: 'reverse-linked-list', difficulty: 'Easy', tags: ['Linked List', 'Recursion'], acceptanceRate: 73.4, totalSubmissions: 5800000, companies: ['Amazon', 'Adobe'], solved: true },
  { _id: '18', title: 'Meeting Rooms II', slug: 'meeting-rooms-ii', difficulty: 'Medium', tags: ['Array', 'Sorting', 'Heap'], acceptanceRate: 49.8, totalSubmissions: 890000, companies: ['Google', 'Amazon', 'Facebook'], solved: false },
  { _id: '19', title: 'Find Minimum in Rotated Sorted Array', slug: 'find-min-rotated', difficulty: 'Medium', tags: ['Array', 'Binary Search'], acceptanceRate: 48.7, totalSubmissions: 2100000, companies: ['Microsoft', 'Amazon'], solved: true },
  { _id: '20', title: 'Serialize and Deserialize Binary Tree', slug: 'serialize-tree', difficulty: 'Hard', tags: ['Tree', 'DFS', 'BFS', 'Design'], acceptanceRate: 55.0, totalSubmissions: 780000, companies: ['Google', 'Facebook'], solved: false },
]

const ALL_TAGS = [...new Set(DEMO_PROBLEMS.flatMap((p) => p.tags))].sort()
const ALL_COMPANIES = [...new Set(DEMO_PROBLEMS.flatMap((p) => p.companies))].sort()

const DIFF_COLORS = {
  Easy: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  Medium: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  Hard: 'text-red-400 bg-red-500/10 border-red-500/20',
}

export default function ProblemsPage() {
  const { isDark } = useTheme()
  const [search, setSearch] = useState('')
  const [difficulty, setDifficulty] = useState('All')
  const [selectedTags, setSelectedTags] = useState([])
  const [selectedCompany, setSelectedCompany] = useState('')
  const [status, setStatus] = useState('All') // All, Solved, Unsolved
  const [showFilters, setShowFilters] = useState(false)
  const [page, setPage] = useState(1)
  const PER_PAGE = 15

  // Filter problems
  const filtered = useMemo(() => {
    return DEMO_PROBLEMS.filter((p) => {
      const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
      const matchDiff = difficulty === 'All' || p.difficulty === difficulty
      const matchTags = selectedTags.length === 0 || selectedTags.every((t) => p.tags.includes(t))
      const matchCompany = !selectedCompany || p.companies.includes(selectedCompany)
      const matchStatus = status === 'All' || (status === 'Solved' ? p.solved : !p.solved)
      return matchSearch && matchDiff && matchTags && matchCompany && matchStatus
    })
  }, [search, difficulty, selectedTags, selectedCompany, status])

  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)
  const totalPages = Math.ceil(filtered.length / PER_PAGE)

  const card = isDark ? 'bg-[#1e293b] border-white/10' : 'bg-white border-black/10'
  const muted = isDark ? 'text-slate-400' : 'text-slate-500'

  const toggleTag = (tag) => {
    setSelectedTags((prev) => prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag])
    setPage(1)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-1">Problems</h1>
        <p className={muted}>Sharpen your skills with {DEMO_PROBLEMS.length}+ coding challenges</p>
      </div>

      {/* Search + Filter bar */}
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${muted}`} />
          <input
            type="text"
            placeholder="Search problems, tags..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1) }}
            className={`w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm outline-none transition-all focus:ring-2 focus:ring-blue-500/40 ${
              isDark ? 'bg-[#1e293b] border-white/10 text-white placeholder:text-slate-500' : 'bg-white border-black/10 placeholder:text-slate-400'
            }`}
            id="problems-search"
          />
        </div>

        {/* Difficulty tabs */}
        <div className={`flex items-center rounded-xl border p-1 ${isDark ? 'bg-[#1e293b] border-white/10' : 'bg-white border-black/10'}`}>
          {['All', 'Easy', 'Medium', 'Hard'].map((d) => (
            <button
              key={d}
              onClick={() => { setDifficulty(d); setPage(1) }}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                difficulty === d
                  ? d === 'All' ? 'bg-blue-600 text-white' : d === 'Easy' ? 'bg-emerald-600 text-white' : d === 'Medium' ? 'bg-amber-600 text-white' : 'bg-red-600 text-white'
                  : isDark ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
            isDark ? 'bg-[#1e293b] border-white/10 hover:bg-white/10' : 'bg-white border-black/10 hover:bg-black/5'
          } ${(selectedTags.length > 0 || selectedCompany) ? 'border-blue-500 text-blue-400' : ''}`}
        >
          <Filter className="w-4 h-4" />
          Filters
          {(selectedTags.length + (selectedCompany ? 1 : 0)) > 0 && (
            <span className="ml-1 px-1.5 py-0.5 bg-blue-600 text-white text-xs rounded-full">
              {selectedTags.length + (selectedCompany ? 1 : 0)}
            </span>
          )}
        </button>

        {/* Status toggle */}
        <select
          value={status}
          onChange={(e) => { setStatus(e.target.value); setPage(1) }}
          className={`px-3 py-2.5 rounded-xl border text-sm outline-none ${
            isDark ? 'bg-[#1e293b] border-white/10 text-white' : 'bg-white border-black/10 text-[#0f172a]'
          }`}
        >
          <option value="All">All Status</option>
          <option value="Solved">Solved</option>
          <option value="Unsolved">Unsolved</option>
        </select>
      </div>

      {/* Filter panel */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`mb-6 p-5 rounded-2xl border ${card} overflow-hidden`}
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm font-semibold mb-3 flex items-center gap-1.5"><Tag className="w-3.5 h-3.5" /> Tags</p>
                <div className="flex flex-wrap gap-2">
                  {ALL_TAGS.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`px-2.5 py-1 text-xs rounded-lg border transition-all ${
                        selectedTags.includes(tag)
                          ? 'bg-blue-600 border-blue-600 text-white'
                          : isDark ? 'border-white/10 text-slate-400 hover:border-blue-500/50' : 'border-black/10 text-slate-500 hover:border-blue-500/50'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold mb-3 flex items-center gap-1.5"><Building2 className="w-3.5 h-3.5" /> Company</p>
                <div className="flex flex-wrap gap-2">
                  {ALL_COMPANIES.map((c) => (
                    <button
                      key={c}
                      onClick={() => { setSelectedCompany(selectedCompany === c ? '' : c); setPage(1) }}
                      className={`px-2.5 py-1 text-xs rounded-lg border transition-all ${
                        selectedCompany === c
                          ? 'bg-violet-600 border-violet-600 text-white'
                          : isDark ? 'border-white/10 text-slate-400 hover:border-violet-500/50' : 'border-black/10 text-slate-500 hover:border-violet-500/50'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            {(selectedTags.length > 0 || selectedCompany) && (
              <button
                onClick={() => { setSelectedTags([]); setSelectedCompany(''); setPage(1) }}
                className="mt-4 text-xs text-red-400 hover:text-red-300 flex items-center gap-1"
              >
                <X className="w-3 h-3" /> Clear all filters
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results count */}
      <div className="flex items-center justify-between mb-4">
        <p className={`text-sm ${muted}`}>
          Showing {paginated.length} of {filtered.length} problems
        </p>
        <div className="flex items-center gap-2">
          <span className={`text-xs ${muted}`}>
            {DEMO_PROBLEMS.filter((p) => p.solved).length}/{DEMO_PROBLEMS.length} solved
          </span>
          <div className={`w-24 h-1.5 rounded-full ${isDark ? 'bg-white/10' : 'bg-black/10'}`}>
            <div
              className="h-full rounded-full bg-blue-500"
              style={{ width: `${(DEMO_PROBLEMS.filter((p) => p.solved).length / DEMO_PROBLEMS.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Problem table */}
      <div className={`rounded-2xl border overflow-hidden ${card}`}>
        {/* Header */}
        <div className={`grid grid-cols-12 gap-4 px-5 py-3 text-xs font-semibold uppercase tracking-wider border-b ${
          isDark ? 'border-white/10 text-slate-500 bg-white/5' : 'border-black/10 text-slate-400 bg-black/5'
        }`}>
          <div className="col-span-1">#</div>
          <div className="col-span-5">Title</div>
          <div className="col-span-2">Difficulty</div>
          <div className="col-span-2 hidden md:block">Acceptance</div>
          <div className="col-span-2 hidden lg:block">Tags</div>
        </div>

        {/* Rows */}
        {paginated.map(({ _id, title, slug, difficulty, tags, acceptanceRate, solved }, i) => (
          <motion.div
            key={_id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.02 }}
            className={`grid grid-cols-12 gap-4 px-5 py-3.5 border-b last:border-0 items-center transition-colors ${
              isDark ? 'border-white/5 hover:bg-white/5' : 'border-black/5 hover:bg-black/5'
            }`}
          >
            <div className="col-span-1">
              {solved
                ? <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                : <Circle className={`w-4 h-4 ${muted}`} />
              }
            </div>
            <div className="col-span-5">
              <Link
                to={`/editor/${slug}`}
                className="text-sm font-medium hover:text-blue-400 transition-colors line-clamp-1"
              >
                {(page - 1) * PER_PAGE + i + 1}. {title}
              </Link>
            </div>
            <div className="col-span-2">
              <span className={`inline-block px-2 py-0.5 text-xs font-medium rounded-lg border ${DIFF_COLORS[difficulty]}`}>
                {difficulty}
              </span>
            </div>
            <div className={`col-span-2 hidden md:block text-sm ${muted}`}>
              {acceptanceRate.toFixed(1)}%
            </div>
            <div className="col-span-2 hidden lg:flex flex-wrap gap-1">
              {tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className={`px-1.5 py-0.5 text-[10px] rounded border ${isDark ? 'border-white/10 text-slate-400 bg-white/5' : 'border-black/10 text-slate-500'}`}
                >
                  {tag}
                </span>
              ))}
              {tags.length > 2 && <span className={`text-[10px] ${muted}`}>+{tags.length - 2}</span>}
            </div>
          </motion.div>
        ))}

        {filtered.length === 0 && (
          <div className="py-16 text-center">
            <Code2 className={`w-12 h-12 mx-auto mb-3 ${muted} opacity-30`} />
            <p className={`text-sm ${muted}`}>No problems found. Try adjusting your filters.</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className={`px-3 py-1.5 rounded-lg text-sm border transition-colors disabled:opacity-40 ${
              isDark ? 'border-white/10 hover:bg-white/10' : 'border-black/10 hover:bg-black/5'
            }`}
          >
            Previous
          </button>
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            const p = page <= 3 ? i + 1 : page >= totalPages - 2 ? totalPages - 4 + i : page - 2 + i
            return (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`w-9 h-9 rounded-lg text-sm border transition-colors ${
                  page === p
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : isDark ? 'border-white/10 hover:bg-white/10' : 'border-black/10 hover:bg-black/5'
                }`}
              >
                {p}
              </button>
            )
          })}
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className={`px-3 py-1.5 rounded-lg text-sm border transition-colors disabled:opacity-40 ${
              isDark ? 'border-white/10 hover:bg-white/10' : 'border-black/10 hover:bg-black/5'
            }`}
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}
