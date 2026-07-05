import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Flame, Trophy, Target, TrendingUp, Code2, Award,
  Calendar, Zap, ArrowRight, BarChart3, Star, CheckCircle2, Clock
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { usersAPI, problemsAPI } from '../api/index'
import HeatMap from '../components/dashboard/HeatMap'
import { Bar, Doughnut } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend } from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend)

const DEMO_STATS = {
  problemsSolved: 247,
  totalSubmissions: 412,
  streak: 14,
  maxStreak: 32,
  ranking: 1842,
  rating: 1756,
  easyCount: 98,
  mediumCount: 115,
  hardCount: 34,
}

const DEMO_ACTIVITY = [
  { date: '2026-06-15', count: 3 }, { date: '2026-06-16', count: 1 },
  { date: '2026-06-17', count: 5 }, { date: '2026-06-18', count: 2 },
  { date: '2026-06-19', count: 4 }, { date: '2026-06-20', count: 0 },
  { date: '2026-06-21', count: 3 }, { date: '2026-06-22', count: 6 },
  { date: '2026-06-23', count: 2 }, { date: '2026-06-24', count: 1 },
  { date: '2026-06-25', count: 4 }, { date: '2026-06-26', count: 3 },
  { date: '2026-06-27', count: 5 }, { date: '2026-06-28', count: 2 },
  { date: '2026-06-29', count: 4 }, { date: '2026-06-30', count: 7 },
  { date: '2026-07-01', count: 3 }, { date: '2026-07-02', count: 5 },
  { date: '2026-07-03', count: 2 }, { date: '2026-07-04', count: 4 },
]

const BADGES = [
  { name: '100 Solved', icon: '🏆', color: 'from-amber-500 to-orange-500', earned: true },
  { name: 'Speed Demon', icon: '⚡', color: 'from-blue-500 to-cyan-500', earned: true },
  { name: '30 Day Streak', icon: '🔥', color: 'from-red-500 to-orange-500', earned: true },
  { name: 'Contest King', icon: '👑', color: 'from-violet-500 to-purple-500', earned: false },
  { name: 'Hard Crusher', icon: '💎', color: 'from-emerald-500 to-teal-500', earned: false },
  { name: 'AI Master', icon: '🤖', color: 'from-pink-500 to-rose-500', earned: false },
]

const RECENT_SUBMISSIONS = [
  { title: 'Two Sum', difficulty: 'Easy', status: 'Accepted', language: 'JavaScript', time: '2h ago' },
  { title: 'Longest Substring Without Repeating', difficulty: 'Medium', status: 'Accepted', language: 'Python', time: '1d ago' },
  { title: 'Merge Intervals', difficulty: 'Medium', status: 'Wrong Answer', language: 'Java', time: '1d ago' },
  { title: 'Binary Tree Level Order', difficulty: 'Medium', status: 'Accepted', language: 'JavaScript', time: '2d ago' },
  { title: 'Trapping Rain Water', difficulty: 'Hard', status: 'Time Limit Exceeded', language: 'C++', time: '3d ago' },
]

const AI_SUGGESTIONS = [
  { title: 'Practice Dynamic Programming', reason: 'You\'ve solved 0 DP problems this week', link: '/problems?tag=dynamic-programming' },
  { title: 'Try Sliding Window problems', reason: 'Next step after Two Pointers mastery', link: '/problems?tag=sliding-window' },
  { title: 'Contest this weekend', reason: 'Based on your Medium problem rate', link: '/contests' },
]

const DIFFICULTY_COLORS = { Easy: 'text-emerald-400', Medium: 'text-amber-400', Hard: 'text-red-400' }
const STATUS_COLORS = { Accepted: 'text-emerald-400', 'Wrong Answer': 'text-red-400', 'Time Limit Exceeded': 'text-amber-400' }

function StatCard({ icon: Icon, label, value, sub, color, delay = 0 }) {
  const { isDark } = useTheme()
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={`p-5 rounded-2xl border ${isDark ? 'bg-[#1e293b] border-white/10' : 'bg-white border-black/10'}`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        {sub && <span className="text-xs text-emerald-400 font-medium">{sub}</span>}
      </div>
      <p className="text-2xl font-bold mb-0.5">{value}</p>
      <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{label}</p>
    </motion.div>
  )
}

export default function DashboardPage() {
  const { user } = useAuth()
  const { isDark } = useTheme()

  const stats = DEMO_STATS

  const card = isDark ? 'bg-[#1e293b] border-white/10' : 'bg-white border-black/10'
  const muted = isDark ? 'text-slate-400' : 'text-slate-600'

  const difficultyData = {
    labels: ['Easy', 'Medium', 'Hard'],
    datasets: [{
      data: [stats.easyCount, stats.mediumCount, stats.hardCount],
      backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
      borderWidth: 0,
    }],
  }

  const weeklyData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Problems Solved',
      data: [2, 5, 3, 7, 4, 6, 3],
      backgroundColor: '#3b82f6',
      borderRadius: 6,
    }],
  }

  const chartOptions = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false }, ticks: { color: isDark ? '#64748b' : '#94a3b8' } },
      y: { grid: { color: isDark ? '#1e293b' : '#f1f5f9' }, ticks: { color: isDark ? '#64748b' : '#94a3b8' } },
    },
  }

  const donutOptions = {
    responsive: true,
    plugins: { legend: { position: 'right', labels: { color: isDark ? '#94a3b8' : '#475569', padding: 16, font: { size: 12 } } } },
    cutout: '70%',
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
      {/* Welcome banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold mb-1">
          Welcome back, <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">{user?.username || 'Coder'}</span> 👋
        </h1>
        <p className={muted}>Here's your progress at a glance.</p>
      </motion.div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={Code2} label="Problems Solved" value={stats.problemsSolved} sub="+5 this week" color="from-blue-500 to-blue-700" delay={0} />
        <StatCard icon={Flame} label="Current Streak" value={`${stats.streak} days`} sub="🔥 Keep going!" color="from-orange-500 to-red-500" delay={0.05} />
        <StatCard icon={Target} label="Submissions" value={stats.totalSubmissions} sub="84% acceptance" color="from-violet-500 to-purple-600" delay={0.1} />
        <StatCard icon={Trophy} label="Global Rank" value={`#${stats.ranking.toLocaleString()}`} sub="Top 5%" color="from-amber-500 to-orange-500" delay={0.15} />
      </div>

      {/* Main grid */}
      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        {/* Heatmap */}
        <div className={`lg:col-span-2 p-5 rounded-2xl border ${card}`}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-400" /> Activity Heatmap
            </h2>
            <span className={`text-xs ${muted}`}>{stats.problemsSolved} problems solved</span>
          </div>
          <HeatMap data={DEMO_ACTIVITY} />
        </div>

        {/* Difficulty donut */}
        <div className={`p-5 rounded-2xl border ${card}`}>
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-blue-400" /> Difficulty Breakdown
          </h2>
          <Doughnut data={difficultyData} options={donutOptions} />
          <div className="mt-4 space-y-2">
            {[
              { label: 'Easy', count: stats.easyCount, total: 150, color: 'bg-emerald-500' },
              { label: 'Medium', count: stats.mediumCount, total: 120, color: 'bg-amber-500' },
              { label: 'Hard', count: stats.hardCount, total: 50, color: 'bg-red-500' },
            ].map(({ label, count, total, color }) => (
              <div key={label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className={muted}>{label}</span>
                  <span className="font-medium">{count}/{total}</span>
                </div>
                <div className={`h-1.5 rounded-full ${isDark ? 'bg-white/10' : 'bg-black/10'}`}>
                  <div className={`h-full rounded-full ${color}`} style={{ width: `${(count / total) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Weekly activity + AI suggestions */}
      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <div className={`lg:col-span-2 p-5 rounded-2xl border ${card}`}>
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-blue-400" /> Weekly Activity
          </h2>
          <Bar data={weeklyData} options={chartOptions} />
        </div>

        <div className={`p-5 rounded-2xl border ${card}`}>
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-blue-400" /> AI Suggestions
          </h2>
          <div className="space-y-3">
            {AI_SUGGESTIONS.map(({ title, reason, link }, i) => (
              <Link
                key={i}
                to={link}
                className={`block p-3 rounded-xl border transition-colors hover:-translate-y-0.5 ${
                  isDark ? 'border-white/10 hover:bg-white/5' : 'border-black/10 hover:bg-black/5'
                }`}
              >
                <p className="text-sm font-medium mb-1">{title}</p>
                <p className={`text-xs ${muted}`}>{reason}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Badges + Recent Submissions */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Badges */}
        <div className={`p-5 rounded-2xl border ${card}`}>
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Award className="w-4 h-4 text-blue-400" /> Badges & Achievements
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {BADGES.map(({ name, icon, color, earned }) => (
              <div
                key={name}
                className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border text-center transition-all ${
                  earned
                    ? isDark ? 'border-white/10 bg-white/5' : 'border-black/10 bg-black/5'
                    : isDark ? 'border-white/5 opacity-40' : 'border-black/5 opacity-40'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-xl`}>
                  {icon}
                </div>
                <p className={`text-[10px] font-medium leading-tight ${muted}`}>{name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Submissions */}
        <div className={`p-5 rounded-2xl border ${card}`}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-400" /> Recent Submissions
            </h2>
            <Link to="/problems" className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-2">
            {RECENT_SUBMISSIONS.map(({ title, difficulty, status, language, time }, i) => (
              <div
                key={i}
                className={`flex items-center gap-3 p-2.5 rounded-xl ${isDark ? 'hover:bg-white/5' : 'hover:bg-black/5'} transition-colors cursor-pointer`}
              >
                <CheckCircle2 className={`w-4 h-4 shrink-0 ${STATUS_COLORS[status]}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{title}</p>
                  <p className={`text-xs ${muted}`}>{language} · {time}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className={`text-xs font-medium ${DIFFICULTY_COLORS[difficulty]}`}>{difficulty}</p>
                  <p className={`text-xs ${STATUS_COLORS[status]}`}>{status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
