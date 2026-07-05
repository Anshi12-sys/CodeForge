import { motion } from 'framer-motion'
import { CheckCircle2, Lock, Unlock, ArrowRight, Code2, Brain, Zap, Target } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

const SKILL_NODES = [
  { id: 'arrays', label: 'Arrays & Hashing', x: 50, y: 15, status: 'completed', icon: Code2, unlocked: true },
  { id: 'pointers', label: 'Two Pointers', x: 25, y: 35, status: 'unlocked', icon: ArrowRight, unlocked: true, parent: 'arrays' },
  { id: 'stack', label: 'Stack', x: 75, y: 35, status: 'locked', icon: Code2, unlocked: false, parent: 'arrays' },
  { id: 'binary', label: 'Binary Search', x: 25, y: 65, status: 'locked', icon: Target, unlocked: false, parent: 'pointers' },
  { id: 'sliding', label: 'Sliding Window', x: 50, y: 55, status: 'locked', icon: Code2, unlocked: false, parent: 'pointers' },
  { id: 'trees', label: 'Trees', x: 75, y: 65, status: 'locked', icon: Brain, unlocked: false, parent: 'stack' },
  { id: 'dp', label: 'Dynamic Programming', x: 50, y: 85, status: 'locked', icon: Zap, unlocked: false, parent: 'sliding' },
]

export default function SkillTreePage() {
  const { isDark } = useTheme()
  const bg = isDark ? 'bg-[#0f172a] text-white' : 'bg-[#f8fafc] text-slate-900'
  const muted = isDark ? 'text-slate-400' : 'text-slate-500'

  return (
    <div className={`min-h-[92vh] ${bg} p-8 flex flex-col items-center overflow-hidden relative`}>
      {/* Background grid */}
      <div className={`absolute inset-0 pointer-events-none opacity-20 ${
        isDark ? 'bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)]' : 'bg-[linear-gradient(rgba(0,0,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.1)_1px,transparent_1px)]'
      } bg-[size:40px_40px]`} />

      <div className="max-w-4xl w-full text-center mb-12 relative z-10">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-violet-500 bg-clip-text text-transparent">The Path of Mastery</h1>
        <p className={`text-lg ${muted}`}>Complete problem sets to unlock advanced data structures and algorithms.</p>
      </div>

      <div className="relative w-full max-w-4xl h-[600px] bg-black/5 dark:bg-white/5 rounded-3xl border border-black/10 dark:border-white/10 shadow-2xl overflow-hidden p-8">
        
        {/* Draw connecting lines (SVG) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
          {SKILL_NODES.map(node => {
            if (!node.parent) return null;
            const parent = SKILL_NODES.find(n => n.id === node.parent);
            if (!parent) return null;
            
            const isUnlocked = node.unlocked;
            const strokeColor = isUnlocked ? (isDark ? '#60a5fa' : '#3b82f6') : (isDark ? '#334155' : '#cbd5e1');
            
            return (
              <motion.line
                key={`${parent.id}-${node.id}`}
                x1={`${parent.x}%`} y1={`${parent.y}%`}
                x2={`${node.x}%`} y2={`${node.y}%`}
                stroke={strokeColor}
                strokeWidth={isUnlocked ? 3 : 2}
                strokeDasharray={isUnlocked ? "0" : "6,6"}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, delay: 0.5 }}
              />
            )
          })}
        </svg>

        {/* Nodes */}
        {SKILL_NODES.map((node, i) => (
          <motion.div
            key={node.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.15 + 0.5, type: "spring" }}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center group cursor-pointer"
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
          >
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all shadow-xl ${
              node.status === 'completed' 
                ? 'bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-emerald-500/40 text-white' 
                : node.status === 'unlocked'
                  ? 'bg-gradient-to-br from-blue-500 to-violet-600 shadow-blue-500/40 text-white group-hover:scale-110 group-hover:ring-4 ring-blue-500/30'
                  : isDark 
                    ? 'bg-[#1e293b] text-slate-500 border border-slate-700' 
                    : 'bg-white text-slate-400 border border-slate-200'
            }`}>
              <node.icon className={`w-7 h-7 ${node.status === 'locked' ? 'opacity-50' : ''}`} />
            </div>
            
            {/* Tooltip & Labels */}
            <div className="mt-3 text-center">
              <p className={`font-semibold text-sm ${
                node.status === 'locked' ? muted : isDark ? 'text-white' : 'text-slate-900'
              }`}>{node.label}</p>
              
              <div className="flex justify-center mt-1">
                {node.status === 'completed' && <span className="flex items-center text-[10px] text-emerald-500 font-bold uppercase"><CheckCircle2 className="w-3 h-3 mr-1" /> Mastered</span>}
                {node.status === 'unlocked' && <span className="flex items-center text-[10px] text-blue-500 font-bold uppercase"><Unlock className="w-3 h-3 mr-1" /> In Progress</span>}
                {node.status === 'locked' && <span className="flex items-center text-[10px] text-slate-400 font-bold uppercase"><Lock className="w-3 h-3 mr-1" /> Locked</span>}
              </div>
            </div>

            {/* Hover overlay if unlocked */}
            {node.status === 'unlocked' && (
              <div className="absolute top-full mt-8 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shadow-xl">
                0 / 15 Problems Solved
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <div className="mt-8">
        <Link to="/problems" className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-blue-500/30 inline-flex items-center gap-2">
          Start Next Problem <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  )
}
