import { Outlet } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { Code2, Moon, Sun } from 'lucide-react'

export default function AuthLayout() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <div className={`min-h-screen flex flex-col ${isDark ? 'bg-[#0f172a] text-white' : 'bg-[#f8fafc] text-[#0f172a]'}`}>
      {/* Auth Navbar */}
      <nav className={`fixed top-0 inset-x-0 z-50 h-16 flex items-center justify-between px-6 border-b ${
        isDark ? 'border-white/10 bg-[#0f172a]/80' : 'border-black/10 bg-white/80'
      } backdrop-blur-xl`}>
        <Link to="/" className="flex items-center gap-2 font-bold text-xl">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
            <Code2 className="w-4 h-4 text-white" />
          </div>
          <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
            CodeForge
          </span>
        </Link>
        <button
          onClick={toggleTheme}
          className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
            isDark ? 'hover:bg-white/10' : 'hover:bg-black/10'
          }`}
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </nav>

      {/* Auth Content */}
      <main className="flex-1 flex items-center justify-center pt-16 p-4">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
