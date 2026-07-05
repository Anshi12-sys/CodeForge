import { Link, useNavigate, useParams } from 'react-router-dom'
import { Code2, ChevronLeft, ChevronRight, Moon, Sun, Maximize2, RotateCcw, Share2 } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { useState } from 'react'

const PROBLEMS_LIST = [
  { slug: 'two-sum', title: 'Two Sum' },
  { slug: 'add-two-numbers', title: 'Add Two Numbers' },
  { slug: 'longest-substring', title: 'Longest Substring' },
]

export default function EditorNavbar() {
  const { slug } = useParams()
  const { isDark, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const currentIdx = PROBLEMS_LIST.findIndex((p) => p.slug === slug)

  const border = isDark ? 'border-white/10 bg-[#161b22]' : 'border-black/10 bg-white'

  return (
    <div className={`h-12 flex items-center px-3 border-b ${border} shrink-0 gap-3`}>
      <Link to="/" className="flex items-center gap-1.5 font-bold">
        <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
          <Code2 className="w-3.5 h-3.5 text-white" />
        </div>
        <span className="text-sm bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent hidden sm:block">
          CodeForge
        </span>
      </Link>

      <div className={`w-px h-5 ${isDark ? 'bg-white/10' : 'bg-black/10'}`} />

      {/* Problem navigator */}
      <button
        onClick={() => currentIdx > 0 && navigate(`/editor/${PROBLEMS_LIST[currentIdx - 1].slug}`)}
        disabled={currentIdx <= 0}
        className={`p-1.5 rounded-lg transition-colors disabled:opacity-30 ${isDark ? 'hover:bg-white/10' : 'hover:bg-black/10'}`}
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      <Link
        to="/problems"
        className={`text-xs font-medium px-2 py-1 rounded-lg ${isDark ? 'hover:bg-white/10' : 'hover:bg-black/10'} transition-colors`}
      >
        Problem List
      </Link>

      <button
        onClick={() => currentIdx < PROBLEMS_LIST.length - 1 && navigate(`/editor/${PROBLEMS_LIST[currentIdx + 1].slug}`)}
        disabled={currentIdx >= PROBLEMS_LIST.length - 1}
        className={`p-1.5 rounded-lg transition-colors disabled:opacity-30 ${isDark ? 'hover:bg-white/10' : 'hover:bg-black/10'}`}
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      <div className="flex-1" />

      {/* Right side */}
      <button
        onClick={toggleTheme}
        className={`p-1.5 rounded-lg transition-colors ${isDark ? 'hover:bg-white/10' : 'hover:bg-black/10'}`}
      >
        {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      </button>
      <button className={`p-1.5 rounded-lg transition-colors ${isDark ? 'hover:bg-white/10' : 'hover:bg-black/10'}`}>
        <Share2 className="w-4 h-4" />
      </button>
    </div>
  )
}
