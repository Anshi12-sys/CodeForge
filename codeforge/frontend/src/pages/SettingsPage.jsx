import { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Bell, Shield, Palette, Code2, Save, Moon, Sun } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import toast from 'react-hot-toast'

const SECTIONS = [
  { id: 'profile', icon: User, label: 'Profile' },
  { id: 'appearance', icon: Palette, label: 'Appearance' },
  { id: 'notifications', icon: Bell, label: 'Notifications' },
  { id: 'security', icon: Shield, label: 'Security' },
  { id: 'editor', icon: Code2, label: 'Editor' },
]

export default function SettingsPage() {
  const { user, updateUser } = useAuth()
  const { isDark, toggleTheme } = useTheme()
  const [activeSection, setActiveSection] = useState('profile')
  const [username, setUsername] = useState(user?.username || '')
  const [bio, setBio] = useState(user?.profile?.bio || '')
  const [isSaving, setIsSaving] = useState(false)

  const card = isDark ? 'bg-[#1e293b] border-white/10' : 'bg-white border-black/10'
  const muted = isDark ? 'text-slate-400' : 'text-slate-500'
  const inputClass = `w-full px-3 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-blue-500/40 ${
    isDark ? 'bg-white/5 border-white/10 text-white placeholder:text-slate-500' : 'bg-white border-black/10'
  }`

  const handleSave = async () => {
    setIsSaving(true)
    await new Promise((r) => setTimeout(r, 800))
    toast.success('Settings saved!')
    setIsSaving(false)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 py-8">
      <h1 className="text-3xl font-bold mb-8">Settings</h1>
      <div className="grid md:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className={`p-2 rounded-2xl border h-fit ${card}`}>
          {SECTIONS.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setActiveSection(id)}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                activeSection === id ? 'bg-blue-600 text-white' : `${muted} hover:text-white ${isDark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`
              }`}
            >
              <Icon className="w-4 h-4" /> {label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className={`md:col-span-3 p-6 rounded-2xl border ${card}`}>
          {activeSection === 'profile' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="font-semibold text-lg mb-5">Profile Settings</h2>
              <div className="space-y-4">
                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${muted}`}>Username</label>
                  <input value={username} onChange={(e) => setUsername(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${muted}`}>Email</label>
                  <input value={user?.email || ''} disabled className={`${inputClass} opacity-60 cursor-not-allowed`} />
                </div>
                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${muted}`}>Bio</label>
                  <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={3} className={`${inputClass} resize-none`} placeholder="Tell others about yourself..." />
                </div>
                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${muted}`}>GitHub URL</label>
                  <input placeholder="https://github.com/username" className={inputClass} />
                </div>
                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${muted}`}>LinkedIn URL</label>
                  <input placeholder="https://linkedin.com/in/username" className={inputClass} />
                </div>
              </div>
            </motion.div>
          )}

          {activeSection === 'appearance' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="font-semibold text-lg mb-5">Appearance</h2>
              <div className="space-y-4">
                <div>
                  <label className={`block text-xs font-medium mb-3 ${muted}`}>Theme</label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: 'dark', icon: Moon, label: 'Dark Mode', active: isDark },
                      { id: 'light', icon: Sun, label: 'Light Mode', active: !isDark },
                    ].map(({ id, icon: Icon, label, active }) => (
                      <button
                        key={id}
                        onClick={() => { if ((id === 'dark') !== isDark) toggleTheme() }}
                        className={`flex items-center gap-3 p-4 rounded-xl border transition-all ${
                          active ? 'border-blue-500 bg-blue-500/10' : isDark ? 'border-white/10 hover:bg-white/5' : 'border-black/10 hover:bg-black/5'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="font-medium text-sm">{label}</span>
                        {active && <div className="ml-auto w-2 h-2 rounded-full bg-blue-500" />}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeSection === 'notifications' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="font-semibold text-lg mb-5">Notifications</h2>
              <div className="space-y-3">
                {['Contest reminders', 'Achievement unlocked', 'Weekly digest', 'New comments on your posts', 'Badge earned'].map((item) => (
                  <div key={item} className={`flex items-center justify-between p-3 rounded-xl border ${isDark ? 'border-white/10' : 'border-black/10'}`}>
                    <span className="text-sm">{item}</span>
                    <button className="w-10 h-6 bg-blue-600 rounded-full relative transition-colors">
                      <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1 transition-all" />
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeSection === 'security' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="font-semibold text-lg mb-5">Security</h2>
              <div className="space-y-4">
                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${muted}`}>Current Password</label>
                  <input type="password" placeholder="••••••••" className={inputClass} />
                </div>
                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${muted}`}>New Password</label>
                  <input type="password" placeholder="••••••••" className={inputClass} />
                </div>
                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${muted}`}>Confirm Password</label>
                  <input type="password" placeholder="••••••••" className={inputClass} />
                </div>
              </div>
            </motion.div>
          )}

          {activeSection === 'editor' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="font-semibold text-lg mb-5">Editor Preferences</h2>
              <div className="space-y-4">
                {[
                  { label: 'Font Size', type: 'select', options: [12, 13, 14, 15, 16, 18, 20] },
                  { label: 'Tab Size', type: 'select', options: [2, 4] },
                ].map(({ label, type, options }) => (
                  <div key={label}>
                    <label className={`block text-xs font-medium mb-1.5 ${muted}`}>{label}</label>
                    <select className={`${inputClass} max-w-xs`}>
                      {options.map((o) => <option key={o} value={o}>{o}px</option>)}
                    </select>
                  </div>
                ))}
                {['Font Ligatures', 'Word Wrap', 'Line Numbers', 'Auto Save'].map((opt) => (
                  <div key={opt} className={`flex items-center justify-between p-3 rounded-xl border ${isDark ? 'border-white/10' : 'border-black/10'}`}>
                    <span className="text-sm">{opt}</span>
                    <button className="w-10 h-6 bg-blue-600 rounded-full relative">
                      <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1" />
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          <div className="mt-6 flex justify-end">
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-medium transition-all disabled:opacity-60"
            >
              {isSaving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save className="w-4 h-4" />}
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
