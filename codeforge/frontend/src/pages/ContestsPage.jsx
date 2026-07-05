import { useState } from 'react'
import { motion } from 'framer-motion'
import { Trophy, Clock, Users, ChevronRight, Calendar, Zap, Lock, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

const DEMO_CONTESTS = [
  {
    _id: '1', title: 'Weekly Contest 401', status: 'live',
    startTime: new Date(Date.now() - 30 * 60000).toISOString(),
    endTime: new Date(Date.now() + 60 * 60000).toISOString(),
    participants: 4821, problems: 4, type: 'live',
    description: 'Weekly competitive programming contest with 4 problems ranging from Easy to Hard.'
  },
  {
    _id: '2', title: 'Biweekly Contest 138', status: 'upcoming',
    startTime: new Date(Date.now() + 2 * 24 * 3600000).toISOString(),
    endTime: new Date(Date.now() + 2 * 24 * 3600000 + 5400000).toISOString(),
    participants: 1230, problems: 4, type: 'live',
    description: 'Biweekly contest — Saturday 8 PM IST. Register now!'
  },
  {
    _id: '3', title: 'CodeForge Challenge #12', status: 'upcoming',
    startTime: new Date(Date.now() + 5 * 24 * 3600000).toISOString(),
    endTime: new Date(Date.now() + 5 * 24 * 3600000 + 7200000).toISOString(),
    participants: 567, problems: 5, type: 'live',
    description: 'Special 2-hour contest with bonus AI-review round.'
  },
  {
    _id: '4', title: 'Weekly Contest 400', status: 'ended',
    startTime: new Date(Date.now() - 7 * 24 * 3600000).toISOString(),
    endTime: new Date(Date.now() - 7 * 24 * 3600000 + 5400000).toISOString(),
    participants: 5102, problems: 4, type: 'live',
    description: 'Previous week contest. View solutions and editorial.'
  },
  {
    _id: '5', title: 'Weekly Contest 399', status: 'ended',
    startTime: new Date(Date.now() - 14 * 24 * 3600000).toISOString(),
    endTime: new Date(Date.now() - 14 * 24 * 3600000 + 5400000).toISOString(),
    participants: 4789, problems: 4, type: 'live',
    description: 'Previous week contest.'
  },
]

function ContestCard({ contest }) {
  const { isDark } = useTheme()
  const muted = isDark ? 'text-slate-400' : 'text-slate-500'
  const card = isDark ? 'bg-[#1e293b] border-white/10' : 'bg-white border-black/10'

  const statusConfig = {
    live: { label: 'LIVE', color: 'bg-red-500 text-white', pulse: true },
    upcoming: { label: 'Upcoming', color: 'bg-blue-500/20 text-blue-400 border border-blue-500/30', pulse: false },
    ended: { label: 'Ended', color: isDark ? 'bg-white/10 text-slate-400' : 'bg-black/10 text-slate-500', pulse: false },
  }

  const sc = statusConfig[contest.status]
  const timeLeft = contest.status === 'live'
    ? Math.max(0, new Date(contest.endTime) - Date.now())
    : contest.status === 'upcoming'
    ? new Date(contest.startTime) - Date.now()
    : 0

  const formatTime = (ms) => {
    const h = Math.floor(ms / 3600000)
    const m = Math.floor((ms % 3600000) / 60000)
    return h > 0 ? `${h}h ${m}m` : `${m}m`
  }

  return (
    <motion.div
      whileHover={{ y: -3 }}
      className={`p-5 rounded-2xl border transition-shadow hover:shadow-xl ${card}`}
    >
      <div className="flex items-start justify-between mb-3">
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${sc.color}`}>
          {sc.pulse && <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping absolute" />}
          {sc.label}
        </span>
        <div className={`flex items-center gap-1 text-xs ${muted}`}>
          <Users className="w-3.5 h-3.5" />
          {contest.participants.toLocaleString()}
        </div>
      </div>

      <h3 className="font-semibold text-base mb-1">{contest.title}</h3>
      <p className={`text-xs mb-3 ${muted}`}>{contest.description}</p>

      <div className={`flex items-center gap-3 text-xs ${muted} mb-4`}>
        <span className="flex items-center gap-1"><Trophy className="w-3.5 h-3.5" /> {contest.problems} Problems</span>
        {contest.status !== 'ended' && (
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {contest.status === 'live' ? `Ends in ${formatTime(timeLeft)}` : `Starts in ${formatTime(timeLeft)}`}
          </span>
        )}
        <span className="flex items-center gap-1">
          <Calendar className="w-3.5 h-3.5" />
          {new Date(contest.startTime).toLocaleDateString()}
        </span>
      </div>

      <Link
        to={`/contests/${contest._id}`}
        className={`w-full flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-medium transition-all ${
          contest.status === 'live'
            ? 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-500/30'
            : contest.status === 'upcoming'
            ? 'bg-blue-600 hover:bg-blue-500 text-white'
            : isDark ? 'bg-white/10 hover:bg-white/20' : 'bg-black/10 hover:bg-black/20'
        }`}
      >
        {contest.status === 'live' ? <><Play className="w-4 h-4" /> Enter Contest</> :
         contest.status === 'upcoming' ? <><Zap className="w-4 h-4" /> Register</> :
         'View Results'}
        <ChevronRight className="w-4 h-4" />
      </Link>
    </motion.div>
  )
}

export default function ContestsPage() {
  const { isDark } = useTheme()
  const [filter, setFilter] = useState('all')
  const muted = isDark ? 'text-slate-400' : 'text-slate-500'

  const filtered = filter === 'all' ? DEMO_CONTESTS : DEMO_CONTESTS.filter((c) => c.status === filter)

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-1">Contests</h1>
        <p className={muted}>Compete with thousands of developers worldwide</p>
      </div>

      {/* Filter tabs */}
      <div className={`inline-flex items-center rounded-xl border p-1 mb-8 ${isDark ? 'bg-[#1e293b] border-white/10' : 'bg-white border-black/10'}`}>
        {['all', 'live', 'upcoming', 'ended'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium capitalize transition-all ${
              filter === f ? 'bg-blue-600 text-white shadow' : `${muted} hover:text-white`
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((c, i) => (
          <motion.div key={c._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <ContestCard contest={c} />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
