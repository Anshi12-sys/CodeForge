import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Editor from '@monaco-editor/react'
import {
  Brain, Send, RotateCcw, Loader2, CheckCircle2, XCircle,
  Star, ChevronRight, Mic, MicOff, Code2, Clock, Target, Zap
} from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { aiAPI } from '../api/index'
import toast from 'react-hot-toast'

const INTERVIEW_QUESTIONS = [
  { id: 1, title: 'Two Sum', difficulty: 'Easy', topic: 'Arrays', description: 'Given an array of integers nums and an integer target, return indices of the two numbers that add up to target.' },
  { id: 2, title: 'Valid Parentheses', difficulty: 'Easy', topic: 'Stack', description: 'Given a string s containing just the characters "(", ")", "{", "}", "[", "]", determine if the input string is valid.' },
  { id: 3, title: 'Maximum Subarray', difficulty: 'Medium', topic: 'Dynamic Programming', description: 'Given an integer array nums, find the contiguous subarray with the largest sum and return its sum.' },
  { id: 4, title: 'Merge Intervals', difficulty: 'Medium', topic: 'Sorting', description: 'Given an array of intervals, merge all overlapping intervals and return the result.' },
  { id: 5, title: 'Word Search', difficulty: 'Hard', topic: 'Backtracking', description: 'Given an m x n grid of characters board and a string word, return true if word exists in the grid.' },
]

const MOCK_FEEDBACK = {
  score: 85,
  passed: true,
  feedback: 'Great solution! You correctly identified the hash map approach which gives O(n) time complexity. Your code is clean and readable.',
  timeComplexity: 'O(n)',
  spaceComplexity: 'O(n)',
  improvements: [
    'Add edge case handling for empty arrays',
    'Consider adding comments for interviewer clarity',
    'Mention the trade-off: O(n) space for O(n) time',
  ],
  interviewTip: 'Always explain your approach before coding. Start with brute force, then optimize.',
}

const SUPPORTED_LANGUAGES = [
  { id: 'javascript', label: 'JavaScript' },
  { id: 'python', label: 'Python' },
  { id: 'java', label: 'Java' },
  { id: 'cpp', label: 'C++' },
  { id: 'c', label: 'C' },
  { id: 'csharp', label: 'C#' },
  { id: 'go', label: 'Go' },
  { id: 'rust', label: 'Rust' },
  { id: 'typescript', label: 'TypeScript' },
  { id: 'ruby', label: 'Ruby' },
  { id: 'swift', label: 'Swift' },
  { id: 'kotlin', label: 'Kotlin' },
  { id: 'php', label: 'PHP' },
  { id: 'scala', label: 'Scala' },
  { id: 'r', label: 'R' },
  { id: 'perl', label: 'Perl' },
  { id: 'lua', label: 'Lua' },
  { id: 'dart', label: 'Dart' },
  { id: 'sql', label: 'SQL' },
  { id: 'html', label: 'HTML' }
]

const STARTER = `// Write your solution here
function solution() {
  
}`

export default function AIInterviewPage() {
  const { isDark } = useTheme()
  const [phase, setPhase] = useState('setup') // setup | interview | feedback
  const [selectedDifficulty, setSelectedDifficulty] = useState('Easy')
  const [selectedTopic, setSelectedTopic] = useState('Arrays')
  const [currentQuestion, setCurrentQuestion] = useState(null)
  const [code, setCode] = useState(STARTER)
  const [language, setLanguage] = useState('javascript')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const [timeElapsed, setTimeElapsed] = useState(0)
  const [timerActive, setTimerActive] = useState(false)
  const timerRef = useRef(null)

  const card = isDark ? 'bg-[#1e293b] border-white/10' : 'bg-white border-black/10'
  const muted = isDark ? 'text-slate-400' : 'text-slate-500'
  const DIFF_COLORS = { Easy: 'text-emerald-400', Medium: 'text-amber-400', Hard: 'text-red-400' }

  const startInterview = () => {
    const qs = INTERVIEW_QUESTIONS.filter((q) =>
      (!selectedDifficulty || q.difficulty === selectedDifficulty)
    )
    const q = qs[Math.floor(Math.random() * qs.length)] || INTERVIEW_QUESTIONS[0]
    setCurrentQuestion(q)
    setCode(STARTER)
    setFeedback(null)
    setTimeElapsed(0)
    setPhase('interview')
    setTimerActive(true)
    timerRef.current = setInterval(() => setTimeElapsed((t) => t + 1), 1000)
  }

  const submitSolution = async () => {
    clearInterval(timerRef.current)
    setTimerActive(false)
    setIsSubmitting(true)
    try {
      await new Promise((r) => setTimeout(r, 2000))
      setFeedback(MOCK_FEEDBACK)
      setPhase('feedback')
    } catch {
      toast.error('Submission failed')
    } finally {
      setIsSubmitting(false)
    }
  }

  const resetInterview = () => {
    clearInterval(timerRef.current)
    setPhase('setup')
    setCurrentQuestion(null)
    setFeedback(null)
    setTimeElapsed(0)
  }

  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium mb-3 bg-violet-500/10 border-violet-500/30 text-violet-400">
          <Brain className="w-3.5 h-3.5" /> AI Interview Simulator
        </div>
        <h1 className="text-3xl font-bold mb-1">Practice Technical Interviews</h1>
        <p className={muted}>Simulate real FAANG technical interviews with instant AI feedback</p>
      </div>

      {/* ══ SETUP PHASE ══ */}
      {phase === 'setup' && (
        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className={`p-6 rounded-2xl border ${card}`}>
              <h2 className="font-semibold text-lg mb-5">Configure Interview</h2>

              <div className="mb-5">
                <label className={`text-xs font-medium ${muted} block mb-2`}>Difficulty</label>
                <div className="flex gap-2">
                  {['Easy', 'Medium', 'Hard'].map((d) => (
                    <button
                      key={d}
                      onClick={() => setSelectedDifficulty(d)}
                      className={`flex-1 py-2 rounded-xl border text-sm font-medium transition-all ${
                        selectedDifficulty === d
                          ? d === 'Easy' ? 'bg-emerald-600 border-emerald-600 text-white' : d === 'Medium' ? 'bg-amber-600 border-amber-600 text-white' : 'bg-red-600 border-red-600 text-white'
                          : isDark ? 'border-white/10 hover:bg-white/10' : 'border-black/10 hover:bg-black/5'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <label className={`text-xs font-medium ${muted} block mb-2`}>Programming Language</label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className={`w-full px-3 py-2.5 rounded-xl border text-sm outline-none ${
                    isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-black/10'
                  }`}
                >
                  {SUPPORTED_LANGUAGES.map((l) => (
                    <option key={l.id} value={l.id}>{l.label}</option>
                  ))}
                </select>
              </div>

              <button
                onClick={startInterview}
                className="w-full py-3 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white font-semibold rounded-xl transition-all shadow-xl shadow-violet-500/30 flex items-center justify-center gap-2"
              >
                <Brain className="w-5 h-5" /> Start Interview
              </button>
            </motion.div>
          </div>

          {/* Info */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
            {[
              { icon: Target, title: 'Realistic Questions', text: 'Questions mirroring actual FAANG interview problems', color: 'from-blue-500 to-cyan-500' },
              { icon: Brain, title: 'AI Code Review', text: 'GPT-4 reviews your solution with detailed feedback', color: 'from-violet-500 to-purple-500' },
              { icon: Clock, title: 'Timed Sessions', text: 'Practice under real interview time pressure', color: 'from-orange-500 to-amber-500' },
              { icon: Zap, title: 'Instant Feedback', text: 'Get score, complexity analysis, and improvement tips', color: 'from-emerald-500 to-teal-500' },
            ].map(({ icon: Icon, title, text, color }) => (
              <div key={title} className={`flex items-center gap-3 p-4 rounded-xl border ${card}`}>
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shrink-0`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-sm">{title}</p>
                  <p className={`text-xs ${muted}`}>{text}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      )}

      {/* ══ INTERVIEW PHASE ══ */}
      {phase === 'interview' && currentQuestion && (
        <div className="grid lg:grid-cols-2 gap-6 h-[70vh]">
          {/* Problem panel */}
          <div className={`p-5 rounded-2xl border flex flex-col overflow-hidden ${card}`}>
            <div className="flex items-center justify-between mb-3 shrink-0">
              <div>
                <span className={`text-xs font-medium ${DIFF_COLORS[currentQuestion.difficulty]}`}>{currentQuestion.difficulty}</span>
                <h2 className="font-bold text-lg">{currentQuestion.title}</h2>
                <span className={`text-xs ${muted}`}>{currentQuestion.topic}</span>
              </div>
              <div className={`font-mono text-xl font-bold ${timeElapsed > 1800 ? 'text-red-400' : timeElapsed > 1200 ? 'text-amber-400' : 'text-blue-400'}`}>
                {fmt(timeElapsed)}
              </div>
            </div>
            <p className={`text-sm leading-relaxed ${muted} flex-1`}>{currentQuestion.description}</p>
            <div className={`mt-4 p-3 rounded-xl border text-xs ${isDark ? 'border-violet-500/20 bg-violet-500/5 text-violet-300' : 'border-violet-500/20 bg-violet-50 text-violet-700'}`}>
              <p className="font-semibold mb-1 flex items-center gap-1"><Brain className="w-3.5 h-3.5" /> AI Interviewer</p>
              <p>Take your time to think through the problem. Start with a brute force approach, then optimize. Communicate your thoughts as you code.</p>
            </div>
          </div>

          {/* Editor panel */}
          <div className={`rounded-2xl border overflow-hidden flex flex-col ${card}`}>
            <div className={`flex items-center justify-between px-3 py-2 border-b ${isDark ? 'border-white/10' : 'border-black/10'}`}>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className={`text-xs px-2 py-1 rounded-lg border outline-none ${isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-black/10'}`}
              >
                {SUPPORTED_LANGUAGES.map((l) => <option key={l.id} value={l.id}>{l.label}</option>)}
              </select>
              <div className="flex gap-2">
                <button onClick={resetInterview} className={`p-1.5 rounded-lg ${isDark ? 'hover:bg-white/10' : 'hover:bg-black/10'}`}>
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={submitSolution}
                  disabled={isSubmitting}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-violet-600 hover:bg-violet-500 text-white rounded-lg text-xs font-medium disabled:opacity-60"
                >
                  {isSubmitting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                  Submit
                </button>
              </div>
            </div>
            <div className="flex-1">
              <Editor
                height="100%"
                language={language}
                value={code}
                onChange={(v) => setCode(v || '')}
                theme={isDark ? 'vs-dark' : 'light'}
                options={{
                  fontSize: 13,
                  fontFamily: '"JetBrains Mono", monospace',
                  minimap: { enabled: false },
                  padding: { top: 12 },
                  automaticLayout: true,
                  scrollBeyondLastLine: false,
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* ══ FEEDBACK PHASE ══ */}
      {phase === 'feedback' && feedback && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Score card */}
          <div className={`p-6 rounded-2xl border mb-6 text-center ${card}`}>
            <div className={`w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl font-bold border-4 ${
              feedback.score >= 80 ? 'border-emerald-500 text-emerald-400' : feedback.score >= 60 ? 'border-amber-500 text-amber-400' : 'border-red-500 text-red-400'
            }`}>
              {feedback.score}
            </div>
            <h2 className="text-2xl font-bold mb-1">{feedback.passed ? '🎉 Interview Passed!' : '📚 Keep Practicing'}</h2>
            <p className={`text-sm ${muted}`}>{currentQuestion?.title} · {currentQuestion?.difficulty} · {fmt(timeElapsed)}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className={`p-5 rounded-2xl border ${card}`}>
              <h3 className="font-semibold mb-3 flex items-center gap-2"><Brain className="w-4 h-4 text-violet-400" /> AI Feedback</h3>
              <p className={`text-sm leading-relaxed ${muted} mb-4`}>{feedback.feedback}</p>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className={`p-3 rounded-xl border ${isDark ? 'border-white/10 bg-white/5' : 'border-black/10 bg-black/5'}`}>
                  <p className={`text-xs ${muted} mb-1`}>Time Complexity</p>
                  <p className="font-mono font-bold text-blue-400">{feedback.timeComplexity}</p>
                </div>
                <div className={`p-3 rounded-xl border ${isDark ? 'border-white/10 bg-white/5' : 'border-black/10 bg-black/5'}`}>
                  <p className={`text-xs ${muted} mb-1`}>Space Complexity</p>
                  <p className="font-mono font-bold text-blue-400">{feedback.spaceComplexity}</p>
                </div>
              </div>
              <div className={`p-3 rounded-xl border ${isDark ? 'border-amber-500/20 bg-amber-500/5' : 'border-amber-500/20 bg-amber-50'}`}>
                <p className="text-xs font-semibold text-amber-400 mb-1">💡 Interview Tip</p>
                <p className={`text-xs ${muted}`}>{feedback.interviewTip}</p>
              </div>
            </div>
            <div className={`p-5 rounded-2xl border ${card}`}>
              <h3 className="font-semibold mb-3 flex items-center gap-2"><Zap className="w-4 h-4 text-blue-400" /> Improvements</h3>
              {feedback.improvements.map((imp, i) => (
                <div key={i} className={`flex items-start gap-2 mb-2 text-sm ${muted}`}>
                  <ChevronRight className="w-4 h-4 shrink-0 text-blue-400 mt-0.5" />
                  {imp}
                </div>
              ))}
              <div className="mt-6 flex gap-3">
                <button onClick={startInterview} className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-medium">
                  Try Another
                </button>
                <button onClick={resetInterview} className={`flex-1 py-2.5 rounded-xl text-sm font-medium border ${isDark ? 'border-white/10 hover:bg-white/10' : 'border-black/10 hover:bg-black/5'}`}>
                  Change Settings
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}
