import { motion } from 'framer-motion'
import { Trophy, Medal, TrendingUp, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'

const LEADERBOARD_DATA = Array.from({ length: 30 }, (_, i) => ({
  rank: i + 1,
  username: ['alice_dev', 'codewizard', 'pythonista', 'rustacean', 'jsmaster', 'devguru', 'algoking', 'byte_ninja', 'codesmith', 'hackmaster',
    'leetpro', 'dsa_king', 'stackflow', 'treenode', 'binarystar', 'heapify', 'quicksort', 'mergeboss', 'graphwiz', 'dpmaster',
    'recursion', 'memoize', 'greedily', 'bitshift', 'segfault', 'nullptr', 'malloc', 'async_await', 'promise_all', 'closure'][i],
  rating: [2891, 2754, 2601, 2498, 2345, 2234, 2187, 2103, 2056, 1998, 1945, 1892, 1834, 1790, 1756, 1723, 1689, 1654, 1621, 1590,
    1567, 1543, 1521, 1498, 1476, 1453, 1431, 1408, 1385, 1362][i],
  solved: [1247, 1103, 985, 897, 823, 756, 712, 678, 645, 612, 589, 567, 545, 523, 501, 489, 467, 445, 423, 412,
    399, 387, 375, 363, 351, 339, 327, 315, 303, 291][i],
  streak: [245, 198, 165, 142, 127, 112, 98, 89, 76, 65, 54, 47, 41, 38, 33, 29, 26, 23, 21, 19, 17, 15, 14, 12, 11, 10, 9, 8, 7, 6][i],
  country: '🇮🇳',
}))

export default function LeaderboardPage() {
  const { isDark } = useTheme()
  const [search, setSearch] = useState('')
  const card = isDark ? 'bg-[#1e293b] border-white/10' : 'bg-white border-black/10'
  const muted = isDark ? 'text-slate-400' : 'text-slate-500'

  const filtered = LEADERBOARD_DATA.filter((u) => !search || u.username.toLowerCase().includes(search.toLowerCase()))

  const getRankIcon = (rank) => {
    if (rank === 1) return '🥇'
    if (rank === 2) return '🥈'
    if (rank === 3) return '🥉'
    return <span className={`text-sm font-mono ${muted}`}>#{rank}</span>
  }

  const getRatingColor = (rating) => {
    if (rating >= 2500) return 'text-red-400'
    if (rating >= 2200) return 'text-orange-400'
    if (rating >= 1900) return 'text-violet-400'
    if (rating >= 1600) return 'text-blue-400'
    return muted
  }

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-1 flex items-center gap-3">
          <Trophy className="w-8 h-8 text-amber-400" /> Global Leaderboard
        </h1>
        <p className={muted}>Top developers ranked by rating and problems solved</p>
      </div>

      {/* Top 3 podium */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[LEADERBOARD_DATA[1], LEADERBOARD_DATA[0], LEADERBOARD_DATA[2]].map((user, i) => {
          const heights = ['h-28', 'h-36', 'h-24']
          const borders = ['border-slate-400', 'border-amber-400', 'border-amber-600']
          const medals = ['🥈', '🥇', '🥉']
          return (
            <motion.div
              key={user.username}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 ${borders[i]} ${card}`}
            >
              <span className="text-2xl">{medals[i]}</span>
              <img src={`https://ui-avatars.com/api/?name=${user.username}&background=3b82f6&color=fff&size=40`} className="w-10 h-10 rounded-full" alt="" />
              <Link to={`/profile/${user.username}`} className="text-sm font-semibold hover:text-blue-400 text-center">{user.username}</Link>
              <p className={`text-xs font-bold ${getRatingColor(user.rating)}`}>{user.rating}</p>
              <p className={`text-xs ${muted}`}>{user.solved} solved</p>
            </motion.div>
          )
        })}
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${muted}`} />
        <input
          placeholder="Search user..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={`w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-blue-500/40 ${
            isDark ? 'bg-[#1e293b] border-white/10 text-white placeholder:text-slate-500' : 'bg-white border-black/10'
          }`}
        />
      </div>

      {/* Table */}
      <div className={`rounded-2xl border overflow-hidden ${card}`}>
        <div className={`grid grid-cols-12 gap-2 px-5 py-3 border-b text-xs font-semibold uppercase tracking-wider ${isDark ? 'border-white/10 text-slate-500 bg-white/5' : 'border-black/10 text-slate-400 bg-black/5'}`}>
          <div className="col-span-1">Rank</div>
          <div className="col-span-4">User</div>
          <div className="col-span-2 text-center">Rating</div>
          <div className="col-span-2 text-center">Solved</div>
          <div className="col-span-2 text-center">Streak</div>
          <div className="col-span-1" />
        </div>
        {filtered.map(({ rank, username, rating, solved, streak, country }, i) => (
          <motion.div
            key={username}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.02 }}
            className={`grid grid-cols-12 gap-2 px-5 py-3 border-b last:border-0 items-center ${
              rank <= 3 ? (isDark ? 'bg-amber-500/5' : 'bg-amber-50/50') : ''
            } ${isDark ? 'border-white/5 hover:bg-white/5' : 'border-black/5 hover:bg-black/5'}`}
          >
            <div className="col-span-1 text-lg">{getRankIcon(rank)}</div>
            <div className="col-span-4 flex items-center gap-2">
              <img src={`https://ui-avatars.com/api/?name=${username}&background=3b82f6&color=fff&size=28`} className="w-7 h-7 rounded-full" alt="" />
              <div>
                <Link to={`/profile/${username}`} className="text-sm font-medium hover:text-blue-400">{username}</Link>
                <p className={`text-xs ${muted}`}>{country}</p>
              </div>
            </div>
            <div className={`col-span-2 text-center font-bold text-sm ${getRatingColor(rating)}`}>{rating}</div>
            <div className={`col-span-2 text-center text-sm ${muted}`}>{solved}</div>
            <div className={`col-span-2 text-center text-sm`}>🔥 {streak}</div>
            <div className="col-span-1 text-right">
              <Link to={`/profile/${username}`} className="text-xs text-blue-400 hover:text-blue-300">View</Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
