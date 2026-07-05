import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Code2, Home, ArrowLeft } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function NotFoundPage() {
  const { isDark } = useTheme()
  const muted = isDark ? 'text-slate-400' : 'text-slate-500'

  return (
    <div className={`min-h-screen flex items-center justify-center ${isDark ? 'bg-[#0f172a] text-white' : 'bg-white text-[#0f172a]'}`}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center px-4"
      >
        <div className="text-8xl font-black bg-gradient-to-r from-blue-400 to-violet-500 bg-clip-text text-transparent mb-4">
          404
        </div>
        <h1 className="text-3xl font-bold mb-2">Page not found</h1>
        <p className={`text-lg mb-8 ${muted}`}>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link
            to="/"
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-xl transition-all"
          >
            <Home className="w-4 h-4" /> Go Home
          </Link>
          <Link
            to="/problems"
            className={`flex items-center gap-2 px-6 py-3 font-medium rounded-xl border transition-all ${
              isDark ? 'border-white/20 hover:bg-white/10' : 'border-black/20 hover:bg-black/5'
            }`}
          >
            <Code2 className="w-4 h-4" /> Browse Problems
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
