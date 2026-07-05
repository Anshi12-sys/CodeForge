import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Code2, Moon, Sun, Bell, ChevronDown, LogOut, User, Settings,
  Trophy, LayoutDashboard, BookOpen, Zap, Menu, X, Shield, Sparkles
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'
import { useSocket } from '../../context/SocketContext'

const NAV_LINKS = [
  { to: '/problems', label: 'Problems' },
  { to: '/skill-tree', label: 'Skill Tree' },
  { to: '/arena', label: 'Arena' },
  { to: '/contests', label: 'Contests' },
  { to: '/discuss', label: 'Discuss' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/ai-interview', label: 'AI Interview', icon: Sparkles },
]

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth()
  const { isDark, toggleTheme } = useTheme()
  const { notifications } = useSocket()
  const navigate = useNavigate()
  const [profileOpen, setProfileOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const profileRef = useRef(null)
  const notifRef = useRef(null)

  const unreadCount = notifications.filter((n) => !n.isRead).length

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false)
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleLogout = async () => {
    await logout()
    navigate('/')
    setProfileOpen(false)
  }

  const navClass = `fixed top-0 inset-x-0 z-50 h-16 flex items-center px-4 md:px-6 gap-4 border-b transition-all duration-300 ${
    isDark
      ? 'border-white/[0.08] bg-[#0f172a]/90 backdrop-blur-xl'
      : 'border-black/[0.08] bg-white/90 backdrop-blur-xl'
  }`

  const activeClass = 'text-blue-500'
  const inactiveClass = isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'

  return (
    <>
      <nav className={navClass}>
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-bold text-xl shrink-0 mr-4">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-500/30">
            <Code2 className="w-4 h-4 text-white" />
          </div>
          <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent hidden sm:block">
            CodeForge
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-1 flex-1">
          {NAV_LINKS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
                  isActive ? `${activeClass} bg-blue-500/10` : inactiveClass
                }`
              }
            >
              {Icon && <Icon className="w-3.5 h-3.5" />}
              {label}
            </NavLink>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2 ml-auto">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
              isDark ? 'hover:bg-white/10 text-slate-400' : 'hover:bg-black/10 text-slate-600'
            }`}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {user ? (
            <>
              {/* Notifications */}
              <div className="relative" ref={notifRef}>
                <button
                  onClick={() => setNotifOpen(!notifOpen)}
                  className={`w-9 h-9 rounded-xl flex items-center justify-center relative transition-colors ${
                    isDark ? 'hover:bg-white/10 text-slate-400' : 'hover:bg-black/10 text-slate-600'
                  }`}
                  id="notifications-btn"
                >
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full" />
                  )}
                </button>

                <AnimatePresence>
                  {notifOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      className={`absolute right-0 top-12 w-80 rounded-2xl border shadow-2xl overflow-hidden ${
                        isDark ? 'bg-[#1e293b] border-white/10' : 'bg-white border-black/10'
                      }`}
                    >
                      <div className="p-4 border-b border-white/10">
                        <h3 className="font-semibold text-sm">Notifications</h3>
                      </div>
                      {notifications.length === 0 ? (
                        <div className="p-6 text-center text-sm opacity-50">
                          <Bell className="w-8 h-8 mx-auto mb-2 opacity-30" />
                          No notifications yet
                        </div>
                      ) : (
                        <div className="max-h-80 overflow-y-auto">
                          {notifications.slice(0, 10).map((n, i) => (
                            <div
                              key={i}
                              className={`p-3 border-b last:border-0 text-sm transition-colors ${
                                isDark ? 'border-white/5 hover:bg-white/5' : 'border-black/5 hover:bg-black/5'
                              } ${!n.isRead ? (isDark ? 'bg-blue-500/5' : 'bg-blue-50') : ''}`}
                            >
                              <p className="font-medium">{n.title}</p>
                              <p className="opacity-60 text-xs mt-0.5">{n.message}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Profile dropdown */}
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-white/10 transition-colors"
                  id="profile-menu-btn"
                >
                  <img
                    src={user.profile?.avatar || `https://ui-avatars.com/api/?name=${user.username}&background=3b82f6&color=fff`}
                    alt="avatar"
                    className="w-7 h-7 rounded-full object-cover"
                  />
                  <span className="hidden md:block text-sm font-medium max-w-[100px] truncate">
                    {user.username}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-50 hidden md:block" />
                </button>

                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      className={`absolute right-0 top-12 w-56 rounded-2xl border shadow-2xl overflow-hidden ${
                        isDark ? 'bg-[#1e293b] border-white/10' : 'bg-white border-black/10'
                      }`}
                    >
                      <div className={`p-3 border-b ${isDark ? 'border-white/10' : 'border-black/10'}`}>
                        <p className="text-sm font-semibold truncate">{user.username}</p>
                        <p className="text-xs opacity-50 truncate">{user.email}</p>
                      </div>
                      {[
                        { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
                        { to: `/profile/${user.username}`, icon: User, label: 'Profile' },
                        { to: '/settings', icon: Settings, label: 'Settings' },
                        ...(isAdmin ? [{ to: '/admin', icon: Shield, label: 'Admin Panel' }] : []),
                      ].map(({ to, icon: Icon, label }) => (
                        <Link
                          key={to}
                          to={to}
                          onClick={() => setProfileOpen(false)}
                          className={`flex items-center gap-2.5 px-3 py-2 text-sm transition-colors ${
                            isDark ? 'hover:bg-white/10' : 'hover:bg-black/5'
                          }`}
                        >
                          <Icon className="w-4 h-4 opacity-60" />
                          {label}
                        </Link>
                      ))}
                      <div className={`border-t ${isDark ? 'border-white/10' : 'border-black/10'}`}>
                        <button
                          onClick={handleLogout}
                          className={`flex items-center gap-2.5 px-3 py-2 text-sm w-full transition-colors text-red-400 ${
                            isDark ? 'hover:bg-red-500/10' : 'hover:bg-red-50'
                          }`}
                        >
                          <LogOut className="w-4 h-4" />
                          Sign Out
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className={`hidden sm:block px-4 py-1.5 text-sm font-medium rounded-xl transition-colors ${
                  isDark ? 'hover:bg-white/10' : 'hover:bg-black/10'
                }`}
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="px-4 py-1.5 text-sm font-medium rounded-xl bg-blue-600 text-white hover:bg-blue-500 transition-colors shadow-lg shadow-blue-500/25"
              >
                Get Started
              </Link>
            </div>
          )}

          {/* Mobile menu */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden w-9 h-9 rounded-xl flex items-center justify-center ${
              isDark ? 'hover:bg-white/10' : 'hover:bg-black/10'
            }`}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`fixed top-16 inset-x-0 z-40 border-b lg:hidden ${
              isDark ? 'bg-[#0f172a] border-white/10' : 'bg-white border-black/10'
            }`}
          >
            <div className="p-4 flex flex-col gap-1">
              {NAV_LINKS.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive ? 'bg-blue-500/10 text-blue-500' : inactiveClass
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer */}
      <div className="h-16" />
    </>
  )
}
