import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Globe, MapPin, Calendar, Code2, Trophy, Flame, Award, Link as LinkIcon } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import HeatMap from '../components/dashboard/HeatMap'

const DEMO_ACTIVITY = [
  { date: '2026-06-15', count: 3 }, { date: '2026-06-17', count: 5 },
  { date: '2026-06-19', count: 4 }, { date: '2026-06-22', count: 6 },
  { date: '2026-06-25', count: 4 }, { date: '2026-06-28', count: 2 },
  { date: '2026-07-01', count: 3 }, { date: '2026-07-03', count: 5 },
  { date: '2026-07-04', count: 4 },
]

const BADGES = [
  { name: '100 Solved', icon: '🏆', earned: true },
  { name: 'Speed Demon', icon: '⚡', earned: true },
  { name: '30 Day Streak', icon: '🔥', earned: true },
  { name: 'Contest King', icon: '👑', earned: false },
]

export default function ProfilePage() {
  const { username } = useParams()
  const { isDark } = useTheme()
  const card = isDark ? 'bg-[#1e293b] border-white/10' : 'bg-white border-black/10'
  const muted = isDark ? 'text-slate-400' : 'text-slate-500'

  const SKILLS = ['JavaScript', 'Python', 'Java', 'Data Structures', 'Algorithms', 'System Design']
  const RECENT = [
    { title: 'Two Sum', difficulty: 'Easy', status: 'Accepted', time: '2h ago' },
    { title: 'Longest Substring', difficulty: 'Medium', status: 'Accepted', time: '1d ago' },
    { title: 'Trapping Rain Water', difficulty: 'Hard', status: 'Wrong Answer', time: '2d ago' },
  ]
  const DIFF_COLOR = { Easy: 'text-emerald-400', Medium: 'text-amber-400', Hard: 'text-red-400' }
  const STATUS_COLOR = { Accepted: 'text-emerald-400', 'Wrong Answer': 'text-red-400' }

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-8">
      <div className="grid md:grid-cols-3 gap-6">
        {/* Left — profile card */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <div className={`p-5 rounded-2xl border ${card} mb-4 text-center`}>
            <img
              src={`https://ui-avatars.com/api/?name=${username}&background=3b82f6&color=fff&size=80`}
              className="w-20 h-20 rounded-2xl mx-auto mb-3 border-2 border-blue-500/30"
              alt={username}
            />
            <h1 className="text-xl font-bold">{username}</h1>
            <p className={`text-sm ${muted} mb-3`}>Full Stack Developer · Open to work</p>
            <p className={`text-xs leading-relaxed ${muted} mb-3`}>
              Passionate about algorithms and system design. 3x contest winner on CodeForge.
            </p>
            <div className={`flex items-center justify-center gap-1 text-xs ${muted} mb-4`}>
              <MapPin className="w-3 h-3" /> Bangalore, India
            </div>
            <div className="flex flex-wrap justify-center gap-2 mb-4">
              {SKILLS.map((s) => (
                <span key={s} className={`px-2 py-0.5 text-[10px] rounded border ${isDark ? 'border-white/10 text-slate-400' : 'border-black/10 text-slate-500'}`}>{s}</span>
              ))}
            </div>
            <div className="flex justify-center gap-3">
              {[{ icon: Code2, href: '#' }, { icon: LinkIcon, href: '#' }, { icon: Globe, href: '#' }].map(({ icon: Icon, href }) => (
                <a key={href} href={href} className={`p-1.5 rounded-lg ${isDark ? 'hover:bg-white/10' : 'hover:bg-black/10'} transition-colors`}>
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className={`p-4 rounded-2xl border ${card}`}>
            {[
              { icon: Code2, label: 'Problems Solved', value: '247' },
              { icon: Flame, label: 'Longest Streak', value: '32 days' },
              { icon: Trophy, label: 'Contest Rating', value: '1,756' },
              { icon: Award, label: 'Global Rank', value: '#1,842' },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className={`flex items-center justify-between py-2.5 border-b last:border-0 ${isDark ? 'border-white/10' : 'border-black/10'}`}>
                <span className={`text-xs flex items-center gap-1.5 ${muted}`}><Icon className="w-3.5 h-3.5" />{label}</span>
                <span className="text-sm font-semibold">{value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right */}
        <div className="md:col-span-2 space-y-4">
          {/* Heatmap */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className={`p-5 rounded-2xl border ${card}`}>
            <h2 className="font-semibold mb-4">Activity</h2>
            <HeatMap data={DEMO_ACTIVITY} />
          </motion.div>

          {/* Badges */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className={`p-5 rounded-2xl border ${card}`}>
            <h2 className="font-semibold mb-4">Badges</h2>
            <div className="flex flex-wrap gap-3">
              {BADGES.map(({ name, icon, earned }) => (
                <div key={name} className={`flex flex-col items-center gap-1 p-3 rounded-xl border text-center ${earned ? (isDark ? 'border-white/10' : 'border-black/10') : 'opacity-30 ' + (isDark ? 'border-white/5' : 'border-black/5')}`}>
                  <span className="text-2xl">{icon}</span>
                  <p className={`text-[10px] ${muted}`}>{name}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent submissions */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className={`p-5 rounded-2xl border ${card}`}>
            <h2 className="font-semibold mb-4">Recent Submissions</h2>
            <div className="space-y-2">
              {RECENT.map(({ title, difficulty, status, time }) => (
                <div key={title} className={`flex items-center justify-between py-2 border-b last:border-0 ${isDark ? 'border-white/10' : 'border-black/10'}`}>
                  <span className="text-sm font-medium">{title}</span>
                  <div className="flex items-center gap-3 text-xs">
                    <span className={DIFF_COLOR[difficulty]}>{difficulty}</span>
                    <span className={STATUS_COLOR[status]}>{status}</span>
                    <span className={muted}>{time}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
