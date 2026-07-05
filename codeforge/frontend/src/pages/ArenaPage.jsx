import { useState } from 'react'
import { motion } from 'framer-motion'
import { Swords, Code2, Users, Trophy, Play, CheckCircle2, Search, Skull } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import Editor from '@monaco-editor/react'

export default function ArenaPage() {
  const { isDark } = useTheme()
  const [matchState, setMatchState] = useState('idle') // idle, searching, found, active, finished
  const [code, setCode] = useState('// Write your solution here...\n')
  
  const bg = isDark ? 'bg-[#0f172a] text-white' : 'bg-[#f8fafc] text-slate-900'
  const muted = isDark ? 'text-slate-400' : 'text-slate-500'
  const border = isDark ? 'border-white/10' : 'border-black/10'

  const startSearch = () => {
    setMatchState('searching')
    setTimeout(() => setMatchState('found'), 3000)
    setTimeout(() => setMatchState('active'), 5000)
  }

  const submitSolution = () => {
    setMatchState('finished')
  }

  if (matchState === 'active' || matchState === 'finished') {
    return (
      <div className={`h-[92vh] ${bg} flex flex-col overflow-hidden`}>
        {/* Match Header */}
        <div className={`h-16 border-b ${border} flex items-center justify-between px-6 shrink-0 bg-black/5 dark:bg-white/5`}>
          <div className="flex items-center gap-4">
            <div className="text-center">
              <p className="text-sm font-bold text-blue-500">You</p>
              <p className={`text-xs ${muted}`}>Rating: 1542</p>
            </div>
            <div className={`px-4 py-2 rounded-full font-bold text-2xl flex items-center gap-2 ${isDark ? 'bg-white/10' : 'bg-black/10'}`}>
              <Swords className="w-5 h-5 text-red-500" />
              14:59
            </div>
            <div className="text-center">
              <p className="text-sm font-bold text-red-500">Alex_Dev</p>
              <p className={`text-xs ${muted}`}>Rating: 1550</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
             <button className={`px-4 py-1.5 rounded-lg border font-semibold ${isDark ? 'border-white/20 hover:bg-white/10' : 'border-black/20 hover:bg-black/10'}`}>
                Run
             </button>
             <button onClick={submitSolution} className="px-4 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> Submit
             </button>
          </div>
        </div>

        {/* Editor Area */}
        <div className="flex-1 flex">
           {/* Left: Problem */}
           <div className={`w-1/3 border-r ${border} p-6 overflow-y-auto`}>
              <h2 className="text-xl font-bold mb-2">Two Sum</h2>
              <div className="flex gap-2 mb-6 text-xs">
                <span className="px-2 py-1 bg-green-500/20 text-green-500 rounded font-medium">Easy</span>
                <span className={`px-2 py-1 rounded font-medium ${isDark ? 'bg-white/10' : 'bg-black/10'}`}>Array</span>
              </div>
              <p className={`text-sm ${muted} mb-4 leading-relaxed`}>
                Given an array of integers <code>nums</code> and an integer <code>target</code>, return indices of the two numbers such that they add up to <code>target</code>.
              </p>
              
              {matchState === 'finished' && (
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="mt-8 p-6 bg-gradient-to-br from-emerald-500/20 to-blue-500/20 rounded-2xl border border-emerald-500/30 text-center">
                   <Trophy className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
                   <h3 className="text-xl font-bold text-emerald-500 mb-1">Victory!</h3>
                   <p className="text-sm">You solved it in 4m 12s.</p>
                   <p className="text-sm font-bold mt-2 text-blue-500">+15 Rating</p>
                   
                   <button onClick={() => setMatchState('idle')} className="mt-4 px-6 py-2 bg-emerald-500 text-white rounded-lg font-bold">
                     Play Again
                   </button>
                </motion.div>
              )}
           </div>
           
           {/* Right: Code */}
           <div className="w-2/3 flex flex-col relative">
              <div className={`h-10 border-b ${border} flex items-center px-4 bg-black/5 dark:bg-white/5`}>
                 <Code2 className="w-4 h-4 mr-2" />
                 <span className="text-sm font-medium">Solution.js</span>
              </div>
              <div className="flex-1">
                <Editor
                  height="100%"
                  language="javascript"
                  theme={isDark ? 'vs-dark' : 'light'}
                  value={code}
                  onChange={setCode}
                  options={{ minimap: { enabled: false }, fontSize: 14 }}
                />
              </div>
              
              {/* Opponent Progress Overlay */}
              <div className={`absolute bottom-4 right-4 p-3 rounded-xl border shadow-xl backdrop-blur-md flex items-center gap-3 ${isDark ? 'bg-[#0f172a]/90 border-white/10' : 'bg-white/90 border-black/10'}`}>
                 <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center">
                    <Skull className="w-4 h-4 text-red-500" />
                 </div>
                 <div>
                    <p className="text-xs font-bold text-red-500">Alex_Dev</p>
                    <div className="w-32 h-1.5 bg-black/10 dark:bg-white/10 rounded-full mt-1 overflow-hidden">
                       <motion.div animate={{ width: ['0%', '40%', '45%'] }} transition={{ duration: 20 }} className="h-full bg-red-500 rounded-full" />
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-[92vh] flex items-center justify-center ${bg} p-8`}>
      {/* Background grid */}
      <div className={`absolute inset-0 pointer-events-none opacity-20 ${
        isDark ? 'bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)]' : 'bg-[linear-gradient(rgba(0,0,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.1)_1px,transparent_1px)]'
      } bg-[size:40px_40px]`} />

      <div className="max-w-md w-full relative z-10">
        <div className={`p-8 rounded-3xl border shadow-2xl text-center ${isDark ? 'bg-[#1e293b] border-white/10' : 'bg-white border-black/10'}`}>
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-500 to-violet-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/30">
            <Swords className="w-10 h-10 text-white" />
          </div>
          
          <h1 className="text-3xl font-bold mb-2">Code Arena</h1>
          <p className={`mb-8 ${muted}`}>Compete 1v1 against developers of similar skill. Solve the problem first to climb the leaderboard.</p>

          {matchState === 'idle' && (
            <button 
              onClick={startSearch}
              className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-500/30"
            >
              <Search className="w-5 h-5" /> Find Match
            </button>
          )}

          {matchState === 'searching' && (
            <div className="w-full py-4 bg-black/5 dark:bg-white/5 rounded-xl font-bold text-lg flex flex-col items-center justify-center gap-3">
              <div className="flex gap-1">
                <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1 }} className="w-3 h-3 rounded-full bg-blue-500" />
                <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-3 h-3 rounded-full bg-violet-500" />
                <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-3 h-3 rounded-full bg-emerald-500" />
              </div>
              <span className="text-blue-500">Searching for opponent (1542 ELO)...</span>
            </div>
          )}

          {matchState === 'found' && (
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="w-full py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl font-bold text-lg flex flex-col items-center justify-center gap-1 shadow-lg shadow-emerald-500/30">
              <span className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5" /> Match Found!</span>
              <span className="text-xs font-medium opacity-80">Starting in 3...</span>
            </motion.div>
          )}

          <div className="mt-8 grid grid-cols-2 gap-4">
             <div className={`p-4 rounded-xl text-center ${isDark ? 'bg-white/5' : 'bg-black/5'}`}>
                <p className="text-xl font-bold text-blue-500">1542</p>
                <p className={`text-xs ${muted}`}>Your Rating</p>
             </div>
             <div className={`p-4 rounded-xl text-center ${isDark ? 'bg-white/5' : 'bg-black/5'}`}>
                <p className="text-xl font-bold text-violet-500">Top 12%</p>
                <p className={`text-xs ${muted}`}>Global Rank</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  )
}
