import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Trophy, Clock, Users, CheckCircle2, Code2, Medal } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

const CONTEST = {
  title: 'Weekly Contest 401',
  status: 'live',
  endTime: new Date(Date.now() + 60 * 60000).toISOString(),
  problems: [
    { slug: 'two-sum', title: 'Find Lucky Number', difficulty: 'Easy', points: 500, solved: true },
    { slug: 'longest-substring', title: 'Minimum Operations', difficulty: 'Medium', points: 1000, solved: false },
    { slug: 'merge-intervals', title: 'Maximum Score', difficulty: 'Medium', points: 1500, solved: false },
    { slug: 'trapping-rain-water', title: 'Split Array Minimums', difficulty: 'Hard', points: 3000, solved: false },
  ],
}

const LEADERBOARD = Array.from({ length: 10 }, (_, i) => ({
  rank: i + 1,
  username: ['alice_dev', 'bob123', 'codewizard', 'pythonista', 'rustacean', 'jsmaster', 'devguru', 'algoking', 'byte_ninja', 'codesmith'][i],
  score: [4500, 4000, 3500, 2500, 2000, 1500, 1000, 1000, 500, 500][i],
  solved: [4, 4, 3, 3, 2, 2, 1, 1, 1, 1][i],
  time: ['1:23:45', '1:31:12', '1:45:00', '0:58:23', '1:12:00', '1:34:56', '0:45:00', '0:52:33', '0:31:00', '0:42:00'][i],
}))

const DIFF_COLORS = { Easy: 'text-emerald-400', Medium: 'text-amber-400', Hard: 'text-red-400' }

function Countdown({ endTime }) {
  const [timeLeft, setTimeLeft] = useState(Math.max(0, new Date(endTime) - Date.now()))

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((t) => Math.max(0, t - 1000))
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const h = Math.floor(timeLeft / 3600000)
  const m = Math.floor((timeLeft % 3600000) / 60000)
  const s = Math.floor((timeLeft % 60000) / 1000)
  const fmt = (n) => String(n).padStart(2, '0')

  return (
    <div className="flex items-center gap-1 font-mono text-2xl font-bold text-blue-400">
      <span>{fmt(h)}</span><span className="opacity-50 animate-pulse">:</span>
      <span>{fmt(m)}</span><span className="opacity-50 animate-pulse">:</span>
      <span>{fmt(s)}</span>
    </div>
  )
}

export default function ContestDetailPage() {
  const { isDark } = useTheme()
  const [tab, setTab] = useState('problems')
  const card = isDark ? 'bg-[#1e293b] border-white/10' : 'bg-white border-black/10'
  const muted = isDark ? 'text-slate-400' : 'text-slate-500'

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-8">
      {/* Header */}
      <div className={`p-6 rounded-2xl border mb-6 ${card}`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 bg-red-500 text-white text-xs font-bold rounded-full animate-pulse">LIVE</span>
              <h1 className="text-2xl font-bold">{CONTEST.title}</h1>
            </div>
            <div className={`flex items-center gap-4 text-sm ${muted}`}>
              <span className="flex items-center gap-1"><Trophy className="w-4 h-4" /> {CONTEST.problems.length} Problems</span>
              <span className="flex items-center gap-1"><Users className="w-4 h-4" /> 4,821 participants</span>
            </div>
          </div>
          <div className="text-center">
            <p className={`text-xs ${muted} mb-1`}>Time Remaining</p>
            <Countdown endTime={CONTEST.endTime} />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className={`flex gap-1 p-1 rounded-xl border mb-6 w-fit ${isDark ? 'bg-[#1e293b] border-white/10' : 'bg-white border-black/10'}`}>
        {['problems', 'leaderboard'].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium capitalize transition-colors ${
              tab === t ? 'bg-blue-600 text-white' : `${muted} hover:text-white`
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'problems' && (
        <div className="space-y-3">
          {CONTEST.problems.map(({ slug, title, difficulty, points, solved }, i) => (
            <motion.div
              key={slug}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07 }}
              className={`flex items-center gap-4 p-4 rounded-2xl border transition-colors ${card} ${isDark ? 'hover:bg-white/5' : 'hover:bg-black/5'}`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                solved ? 'bg-emerald-500/20 text-emerald-400' : isDark ? 'bg-white/10' : 'bg-black/10'
              }`}>
                {solved ? <CheckCircle2 className="w-4 h-4" /> : String.fromCharCode(65 + i)}
              </div>
              <div className="flex-1">
                <Link to={`/editor/${slug}`} className="font-medium hover:text-blue-400 transition-colors">{title}</Link>
              </div>
              <span className={`text-sm font-medium ${DIFF_COLORS[difficulty]}`}>{difficulty}</span>
              <span className={`text-sm font-mono ${muted}`}>{points} pts</span>
              <Link
                to={`/editor/${slug}`}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                  solved ? 'bg-emerald-500/20 text-emerald-400' : 'bg-blue-600 text-white hover:bg-blue-500'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                {solved ? 'View' : 'Solve'}
              </Link>
            </motion.div>
          ))}
        </div>
      )}

      {tab === 'leaderboard' && (
        <div className={`rounded-2xl border overflow-hidden ${card}`}>
          <div className={`grid grid-cols-12 gap-2 px-5 py-3 border-b text-xs font-semibold uppercase tracking-wider ${isDark ? 'border-white/10 text-slate-500 bg-white/5' : 'border-black/10 text-slate-400 bg-black/5'}`}>
            <div className="col-span-1">Rank</div>
            <div className="col-span-4">User</div>
            <div className="col-span-2 text-center">Solved</div>
            <div className="col-span-3 text-center">Score</div>
            <div className="col-span-2 text-center">Time</div>
          </div>
          {LEADERBOARD.map(({ rank, username, score, solved, time }, i) => (
            <motion.div
              key={username}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.04 }}
              className={`grid grid-cols-12 gap-2 px-5 py-3 border-b last:border-0 items-center ${
                rank <= 3 ? isDark ? 'bg-amber-500/5' : 'bg-amber-50/50' : ''
              } ${isDark ? 'border-white/5 hover:bg-white/5' : 'border-black/5 hover:bg-black/5'}`}
            >
              <div className="col-span-1">
                {rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : <span className={`text-sm ${muted}`}>#{rank}</span>}
              </div>
              <div className="col-span-4 flex items-center gap-2">
                <img
                  src={`https://ui-avatars.com/api/?name=${username}&background=3b82f6&color=fff&size=28`}
                  className="w-7 h-7 rounded-full"
                  alt={username}
                />
                <Link to={`/profile/${username}`} className="text-sm font-medium hover:text-blue-400 transition-colors">{username}</Link>
              </div>
              <div className={`col-span-2 text-center text-sm font-medium ${muted}`}>{solved}/{CONTEST.problems.length}</div>
              <div className="col-span-3 text-center text-sm font-bold text-blue-400">{score.toLocaleString()}</div>
              <div className={`col-span-2 text-center text-xs font-mono ${muted}`}>{time}</div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
