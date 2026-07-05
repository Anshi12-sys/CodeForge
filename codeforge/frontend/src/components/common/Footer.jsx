import { Link } from 'react-router-dom'
import { Code2, Heart, MessageCircle, Globe, Link as LinkIcon } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

const FOOTER_LINKS = {
  Platform: [
    { label: 'Problems', to: '/problems' },
    { label: 'Contests', to: '/contests' },
    { label: 'Discuss', to: '/discuss' },
    { label: 'Leaderboard', to: '/leaderboard' },
  ],
  Learn: [
    { label: 'AI Interview', to: '/ai-interview' },
    { label: 'Study Plans', to: '/problems' },
    { label: 'Company Prep', to: '/problems' },
  ],
  Company: [
    { label: 'About', to: '/' },
    { label: 'Blog', to: '/' },
    { label: 'Careers', to: '/' },
    { label: 'Privacy', to: '/' },
  ],
}

export default function Footer() {
  const { isDark } = useTheme()

  return (
    <footer className={`border-t mt-20 ${isDark ? 'border-white/10 bg-[#0a1120]' : 'border-black/10 bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 font-bold text-xl mb-4">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
                <Code2 className="w-4 h-4 text-white" />
              </div>
              <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
                CodeForge
              </span>
            </Link>
            <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              The AI-powered coding platform to sharpen your skills and ace your interviews.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Code2, href: '#' },
                { icon: MessageCircle, href: '#' },
                { icon: LinkIcon, href: '#' },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                    isDark ? 'bg-white/10 hover:bg-white/20 text-slate-400' : 'bg-black/10 hover:bg-black/20 text-slate-600'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link groups */}
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group}>
              <h4 className="font-semibold text-sm mb-4">{group}</h4>
              <ul className="space-y-2">
                {links.map(({ label, to }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className={`text-sm transition-colors ${
                        isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={`pt-6 border-t flex flex-col md:flex-row items-center justify-between gap-3 text-sm ${
          isDark ? 'border-white/10 text-slate-500' : 'border-black/10 text-slate-500'
        }`}>
          <p>© {new Date().getFullYear()} CodeForge. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart className="w-3 h-3 text-red-500 fill-current" /> by the CodeForge team
          </p>
        </div>
      </div>
    </footer>
  )
}
