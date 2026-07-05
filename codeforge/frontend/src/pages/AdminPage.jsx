import { useState } from 'react'
import { motion } from 'framer-motion'
import { Users, FileCode2, Trophy, TrendingUp, Plus, Edit2, Trash2, Ban, Shield, BarChart3, Eye } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const STATS = [
  { label: 'Total Users', value: '52,847', icon: Users, change: '+234 today', color: 'from-blue-500 to-blue-700' },
  { label: 'Total Problems', value: '2,489', icon: FileCode2, change: '+12 this week', color: 'from-violet-500 to-purple-700' },
  { label: 'Active Contests', value: '3', icon: Trophy, change: '1 live now', color: 'from-orange-500 to-red-600' },
  { label: 'Daily Submissions', value: '18,432', icon: TrendingUp, change: '+12% vs yesterday', color: 'from-emerald-500 to-teal-600' },
]

const RECENT_USERS = [
  { username: 'newcoder_2026', email: 'new@example.com', role: 'user', joined: '1h ago', status: 'active' },
  { username: 'devhunter99', email: 'dev@example.com', role: 'user', joined: '3h ago', status: 'active' },
  { username: 'algo_master', email: 'algo@example.com', role: 'moderator', joined: '1d ago', status: 'active' },
  { username: 'spammer123', email: 'spam@example.com', role: 'user', joined: '2d ago', status: 'banned' },
]

export default function AdminPage() {
  const { isDark } = useTheme()
  const [activeTab, setActiveTab] = useState('overview')
  const card = isDark ? 'bg-[#1e293b] border-white/10' : 'bg-white border-black/10'
  const muted = isDark ? 'text-slate-400' : 'text-slate-500'

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-1 flex items-center gap-2"><Shield className="w-7 h-7 text-blue-400" /> Admin Panel</h1>
          <p className={muted}>Manage platform, users, and content</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-medium">
            <Plus className="w-4 h-4" /> Add Problem
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className={`flex gap-1 p-1 rounded-xl border mb-6 w-fit ${isDark ? 'bg-[#1e293b] border-white/10' : 'bg-white border-black/10'}`}>
        {['overview', 'users', 'problems', 'contests', 'analytics'].map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium capitalize transition-colors ${tab === activeTab ? 'bg-blue-600 text-white' : `${muted} hover:text-white`}`}
          >{tab}</button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <>
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {STATS.map(({ label, value, icon: Icon, change, color }, i) => (
              <motion.div key={label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} className={`p-5 rounded-2xl border ${card}`}>
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-3`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <p className="text-2xl font-bold mb-0.5">{value}</p>
                <p className={`text-xs ${muted}`}>{label}</p>
                <p className="text-xs text-emerald-400 mt-1">{change}</p>
              </motion.div>
            ))}
          </div>

          {/* Recent Users */}
          <div className={`rounded-2xl border ${card}`}>
            <div className={`flex items-center justify-between px-5 py-4 border-b ${isDark ? 'border-white/10' : 'border-black/10'}`}>
              <h2 className="font-semibold">Recent Users</h2>
              <button onClick={() => setActiveTab('users')} className="text-xs text-blue-400 hover:text-blue-300">View all →</button>
            </div>
            {RECENT_USERS.map(({ username, email, role, joined, status }) => (
              <div key={username} className={`flex items-center gap-4 px-5 py-3.5 border-b last:border-0 ${isDark ? 'border-white/5 hover:bg-white/5' : 'border-black/5 hover:bg-black/5'}`}>
                <img src={`https://ui-avatars.com/api/?name=${username}&background=3b82f6&color=fff&size=32`} className="w-8 h-8 rounded-full" alt="" />
                <div className="flex-1">
                  <p className="text-sm font-medium">{username}</p>
                  <p className={`text-xs ${muted}`}>{email}</p>
                </div>
                <span className={`px-2 py-0.5 text-xs rounded-full border font-medium ${
                  role === 'moderator' ? 'border-violet-500/30 bg-violet-500/10 text-violet-400' : isDark ? 'border-white/10 text-slate-400' : 'border-black/10 text-slate-500'
                }`}>{role}</span>
                <span className={`px-2 py-0.5 text-xs rounded-full ${
                  status === 'banned' ? 'bg-red-500/10 text-red-400' : 'bg-emerald-500/10 text-emerald-400'
                }`}>{status}</span>
                <p className={`text-xs ${muted}`}>{joined}</p>
                <div className="flex gap-1">
                  <button className={`p-1.5 rounded-lg ${isDark ? 'hover:bg-white/10' : 'hover:bg-black/10'}`}><Eye className="w-3.5 h-3.5" /></button>
                  <button className={`p-1.5 rounded-lg hover:bg-red-500/20 text-red-400`}><Ban className="w-3.5 h-3.5" /></button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {activeTab === 'users' && (
        <div className={`p-6 rounded-2xl border ${card}`}>
          <h2 className="font-semibold mb-4">User Management</h2>
          <p className={`text-sm ${muted}`}>Connect to backend API to manage users, update roles, and ban accounts.</p>
        </div>
      )}

      {activeTab === 'problems' && (
        <div className={`p-6 rounded-2xl border ${card}`}>
          <h2 className="font-semibold mb-4">Problem Management</h2>
          <p className={`text-sm ${muted}`}>Connect to backend API to create, edit, and delete problems. Manage test cases and editorials.</p>
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className={`p-6 rounded-2xl border ${card}`}>
          <h2 className="font-semibold mb-4 flex items-center gap-2"><BarChart3 className="w-5 h-5 text-blue-400" /> Analytics</h2>
          <p className={`text-sm ${muted}`}>Platform analytics including daily active users, submission rates, language distribution, and conversion metrics.</p>
        </div>
      )}
    </div>
  )
}
