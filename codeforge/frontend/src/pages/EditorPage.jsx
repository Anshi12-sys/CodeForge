import { useState, useRef, useCallback, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Editor from '@monaco-editor/react'
import {
  Play, Send, ChevronDown, Maximize2, Minimize2,
  RotateCcw, Download, Copy, Settings, Brain, X,
  CheckCircle2, XCircle, Clock, Cpu, MemoryStick, Loader2,
  Lightbulb, Zap, Bug, Code2, BookOpen, ChevronRight, Sparkles,
  BarChart3, PlayCircle, PauseCircle, Headphones
} from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { aiAPI, submissionsAPI } from '../api/index'
import toast from 'react-hot-toast'

const DEMO_PROBLEM = {
  title: 'Two Sum',
  difficulty: 'Easy',
  description: `Given an array of integers \`nums\` and an integer \`target\`, return **indices** of the two numbers such that they add up to \`target\`.

You may assume that each input would have **exactly one solution**, and you may not use the same element twice.

You can return the answer in any order.`,
  examples: [
    { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].' },
    { input: 'nums = [3,2,4], target = 6', output: '[1,2]', explanation: '' },
    { input: 'nums = [3,3], target = 6', output: '[0,1]', explanation: '' },
  ],
  constraints: [
    '2 ≤ nums.length ≤ 10⁴',
    '-10⁹ ≤ nums[i] ≤ 10⁹',
    '-10⁹ ≤ target ≤ 10⁹',
    'Only one valid answer exists.',
  ],
  hints: [
    'A really brute force way would be to search for all possible pairs of numbers but that would be too slow. Again, it\'s best to try to keep the time complexity to O(n).',
    'A simple improvement uses a two-pass hash table. Try to extend this to a one-pass hash table.',
  ],
  tags: ['Array', 'Hash Table'],
  companies: ['Google', 'Amazon', 'Apple', 'Facebook', 'Microsoft'],
  acceptanceRate: 49.2,
}

const STARTER_CODE = {
  javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    
};`,
  python: `class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        `,
  java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        
    }
}`,
  cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        
    }
};`,
  go: `func twoSum(nums []int, target int) []int {
    
}`,
  rust: `impl Solution {
    pub fn two_sum(nums: Vec<i32>, target: i32) -> Vec<i32> {
        
    }
}`,
}

const LANGUAGES = [
  { id: 'javascript', label: 'JavaScript', monacoLang: 'javascript' },
  { id: 'python', label: 'Python', monacoLang: 'python' },
  { id: 'java', label: 'Java', monacoLang: 'java' },
  { id: 'cpp', label: 'C++', monacoLang: 'cpp' },
  { id: 'c', label: 'C', monacoLang: 'c' },
  { id: 'csharp', label: 'C#', monacoLang: 'csharp' },
  { id: 'go', label: 'Go', monacoLang: 'go' },
  { id: 'rust', label: 'Rust', monacoLang: 'rust' },
  { id: 'typescript', label: 'TypeScript', monacoLang: 'typescript' },
  { id: 'ruby', label: 'Ruby', monacoLang: 'ruby' },
  { id: 'swift', label: 'Swift', monacoLang: 'swift' },
  { id: 'kotlin', label: 'Kotlin', monacoLang: 'kotlin' },
  { id: 'php', label: 'PHP', monacoLang: 'php' },
  { id: 'scala', label: 'Scala', monacoLang: 'scala' },
  { id: 'r', label: 'R', monacoLang: 'r' },
  { id: 'perl', label: 'Perl', monacoLang: 'perl' },
  { id: 'lua', label: 'Lua', monacoLang: 'lua' },
  { id: 'dart', label: 'Dart', monacoLang: 'dart' },
  { id: 'sql', label: 'SQL', monacoLang: 'sql' },
  { id: 'html', label: 'HTML', monacoLang: 'html' }
]

const MOCK_RUN_RESULT = {
  status: 'Accepted',
  runtime: '68ms',
  memory: '42.1 MB',
  testCasesPassed: 3,
  totalTestCases: 3,
  output: '[0,1]',
}

const MOCK_AI_REVIEW = {
  summary: 'Your solution is optimal! You\'ve used the hash map approach correctly.',
  timeComplexity: 'O(n)',
  spaceComplexity: 'O(n)',
  readabilityScore: 92,
  performanceScore: 98,
  practicesScore: 95,
  bugs: [],
  suggestions: [
    'Consider adding edge case handling for empty arrays.',
    'The variable names could be more descriptive (e.g., `numToIndex` instead of `map`).',
  ],
  optimizedCode: `var twoSum = function(nums, target) {
  const numToIndex = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (numToIndex.has(complement)) {
      return [numToIndex.get(complement), i];
    }
    numToIndex.set(nums[i], i);
  }
};`,
}

const DIFF_COLORS = {
  Easy: 'text-emerald-400',
  Medium: 'text-amber-400',
  Hard: 'text-red-400',
}

const STATUS_CONFIG = {
  Accepted: { color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20', icon: CheckCircle2 },
  'Wrong Answer': { color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20', icon: XCircle },
  'Time Limit Exceeded': { color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20', icon: Clock },
  'Runtime Error': { color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20', icon: XCircle },
}

export default function EditorPage() {
  const { slug } = useParams()
  const { isDark } = useTheme()

  // Editor state
  const [language, setLanguage] = useState('javascript')
  const [code, setCode] = useState(STARTER_CODE['javascript'])
  const [fontSize, setFontSize] = useState(14)
  const [langDropdown, setLangDropdown] = useState(false)

  // Layout state
  const [activeTab, setActiveTab] = useState('description') // description | hints | editorial | submissions
  const [outputTab, setOutputTab] = useState('output') // output | ai
  const [splitRatio, setSplitRatio] = useState(50) // percent for left panel
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showAIPanel, setShowAIPanel] = useState(false)

  // Execution state
  const [isRunning, setIsRunning] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [runResult, setRunResult] = useState(null)
  const [customInput, setCustomInput] = useState('[2,7,11,15]\n9')

  // Zen Mode state
  const [isZenMode, setIsZenMode] = useState(false)
  const [timeLeft, setTimeLeft] = useState(25 * 60)
  const [timerActive, setTimerActive] = useState(false)
  const [ambientSound, setAmbientSound] = useState(false)

  useEffect(() => {
    let interval = null;
    if (timerActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (!timerActive && timeLeft !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timerActive, timeLeft]);
  
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // AI state
  const [aiLoading, setAiLoading] = useState(false)
  const [aiResult, setAiResult] = useState(null)
  const [activeAIFeature, setActiveAIFeature] = useState('')
  const [hintIndex, setHintIndex] = useState(0)

  const editorRef = useRef(null)
  const currentLang = LANGUAGES.find((l) => l.id === language)

  const handleLanguageChange = (lang) => {
    setLanguage(lang)
    setCode(STARTER_CODE[lang] || '')
    setLangDropdown(false)
  }

  // Basic client-side validation to simulate syntax checking
  const validateCode = () => {
    if (!code || code.trim() === '' || code.trim() === (STARTER_CODE[language] || '').trim()) {
      return { isValid: false, error: 'Compilation Error: Please implement the solution before submitting. Code is empty or unchanged.' }
    }

    if (!code.includes('return')) {
      return { isValid: false, error: 'Wrong Answer: Your solution must return a value.' }
    }

    if (language === 'javascript') {
      try {
        if (slug === 'two-sum') {
          const runFunc = new Function(`
            ${code};
            if (typeof twoSum !== 'function') return { success: false, error: "twoSum function is not defined" };
            const res = twoSum([2,7,11,15], 9);
            return { success: true, result: res };
          `);
          const out = runFunc();
          if (!out.success) throw new Error(out.error);
          
          const result = out.result;
          if (!Array.isArray(result) || result.length !== 2) {
             throw new Error("Wrong Answer: Output must be an array of exactly two indices (e.g. [0, 1])");
          }
          if (!((result[0] === 0 && result[1] === 1) || (result[0] === 1 && result[1] === 0))) {
             throw new Error("Wrong Answer for test case nums=[2,7,11,15], target=9. Got [" + result + "]");
          }
        } else {
          new Function(code)
        }
      } catch (err) {
        return { isValid: false, error: err.name + ': ' + err.message }
      }
    } else {
      // SMART MOCK COMPILER FOR ALL LANGUAGES
      const lines = code.split('\n');
      for (let i = 0; i < lines.length; i++) {
        const rawLine = lines[i];
        const line = rawLine.trim();
        if (!line || line.startsWith('//') || line.startsWith('#') || line.startsWith('/*') || line.startsWith('*')) continue;
        
        // 1. Check for blatant garbage words (single words without syntax)
        const cleanLine = line.replace(';', '').trim();
        if (/^[a-zA-Z_]+$/.test(cleanLine)) {
          const keywords = ['return', 'break', 'continue', 'pass', 'else', 'finally', 'public', 'private', 'class', 'struct', 'int', 'void', 'bool', 'string'];
          if (!keywords.includes(cleanLine) && !cleanLine.startsWith('Solution')) {
            return { isValid: false, error: `Syntax Error at line ${i + 1}: Unexpected identifier '${cleanLine}'` };
          }
        }

        // 2. Python specific checks
        if (language === 'python') {
           if ((line.startsWith('def ') || line.startsWith('if ') || line.startsWith('for ') || line.startsWith('while ') || line.startsWith('elif ') || line.startsWith('else')) && !line.endsWith(':')) {
              return { isValid: false, error: `SyntaxError at line ${i + 1}: expected ':'` };
           }
           if (i > 0) {
             const prevLine = lines[i-1].trimEnd();
             if (prevLine.endsWith(':')) {
                 const currentIndent = rawLine.match(/^\s*/)[0].length;
                 const prevIndent = lines[i-1].match(/^\s*/)[0].length;
                 if (currentIndent <= prevIndent && line.length > 0) {
                     return { isValid: false, error: `IndentationError at line ${i + 1}: expected an indented block` };
                 }
             }
           }
        }
        
        // 3. Java/C++/C# specific checks (missing semicolons)
        if (['java', 'cpp', 'c', 'csharp'].includes(language)) {
           if (!line.endsWith(';') && !line.endsWith('{') && !line.endsWith('}') && !line.endsWith('>') && !line.endsWith(')')) {
               if (!line.startsWith('#') && !line.startsWith('import ') && !line.startsWith('package ') && !line.endsWith(':') && !line.startsWith('public')) {
                   if (line.includes('=') || line.includes('return') || line.includes('int ') || line.includes('vector')) {
                       return { isValid: false, error: `Compilation Error at line ${i + 1}: expected ';'` };
                   }
               }
           }
        }
      }

      // 4. Check unbalanced brackets/parens
      const openBrackets = code.split('{').length - 1;
      const closeBrackets = code.split('}').length - 1;
      if (openBrackets !== closeBrackets) {
         return { isValid: false, error: "Syntax Error: Unbalanced brackets '{}'" }
      }
      
      const openParens = code.split('(').length - 1;
      const closeParens = code.split(')').length - 1;
      if (openParens !== closeParens) {
         return { isValid: false, error: "Syntax Error: Unbalanced parentheses '()'" }
      }
    }

    return { isValid: true }
  }

  const handleRun = async () => {
    setIsRunning(true)
    setOutputTab('output')
    try {
      await new Promise((r) => setTimeout(r, 1000))
      
      const validation = validateCode()
      if (!validation.isValid) {
        setRunResult({
          status: 'Runtime Error',
          runtime: '—',
          memory: '—',
          testCasesPassed: 0,
          totalTestCases: 3,
          output: validation.error
        })
        return
      }

      setRunResult(MOCK_RUN_RESULT)
    } catch {
      setRunResult(MOCK_RUN_RESULT)
    } finally {
      setIsRunning(false)
    }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    setOutputTab('output')
    try {
      await new Promise((r) => setTimeout(r, 1500))
      
      const validation = validateCode()
      if (!validation.isValid) {
        setRunResult({
          status: 'Runtime Error',
          runtime: '—',
          memory: '—',
          testCasesPassed: 0,
          totalTestCases: 57,
          output: validation.error
        })
        toast.error('Submission failed due to errors')
        return
      }

      setRunResult({ 
        ...MOCK_RUN_RESULT, 
        testCasesPassed: 57, 
        totalTestCases: 57,
        isSubmission: true,
        submissionTime: new Date().toLocaleString(),
        runtimePercentile: 94.2,
        memoryPercentile: 82.5,
      })
      toast.success('Solution Accepted! 🎉')
    } catch {
      toast.error('Submission failed')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleAIFeature = async (feature) => {
    setActiveAIFeature(feature)
    setAiLoading(true)
    setShowAIPanel(true)
    setOutputTab('ai')
    try {
      await new Promise((r) => setTimeout(r, 1800))
      setAiResult(MOCK_AI_REVIEW)
    } catch {
      toast.error('AI feature unavailable')
    } finally {
      setAiLoading(false)
    }
  }

  const copyCode = () => {
    navigator.clipboard.writeText(code)
    toast.success('Code copied!')
  }

  const downloadCode = () => {
    const ext = { javascript: 'js', python: 'py', java: 'java', cpp: 'cpp', go: 'go', rust: 'rs' }[language] || 'txt'
    const blob = new Blob([code], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `solution.${ext}`
    a.click()
  }

  const resetCode = () => {
    setCode(STARTER_CODE[language] || '')
    toast('Code reset to starter template')
  }

  const panelBg = isDark ? 'bg-[#1e293b]' : 'bg-white'
  const border = isDark ? 'border-white/10' : 'border-black/10'
  const muted = isDark ? 'text-slate-400' : 'text-slate-500'
  const tabBtn = (active) => `px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
    active ? (isDark ? 'bg-white/15 text-white' : 'bg-black/10 text-black') : `${muted} hover:text-white`
  }`

  const statusCfg = runResult ? (STATUS_CONFIG[runResult.status] || STATUS_CONFIG['Accepted']) : null

  return (
    <div className={`h-full flex gap-0 overflow-hidden text-sm ${isDark ? 'bg-[#0d1117]' : 'bg-[#f6f8fa]'}`}>
      {/* ══ LEFT PANEL — Problem description ══ */}
      {!isZenMode && (
        <div
          className={`flex flex-col border-r ${border} ${panelBg} overflow-hidden transition-all`}
          style={{ width: `${splitRatio}%` }}
        >
        {/* Tab bar */}
        <div className={`flex items-center gap-1 px-3 py-2 border-b ${border} shrink-0`}>
          {['description', 'hints', 'editorial', 'submissions'].map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={tabBtn(activeTab === tab)}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5">
          {activeTab === 'description' && (
            <div>
              <div className="flex items-start justify-between mb-3">
                <h1 className="text-lg font-bold">{DEMO_PROBLEM.title}</h1>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${DIFF_COLORS[DEMO_PROBLEM.difficulty]}`}>
                  {DEMO_PROBLEM.difficulty}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {DEMO_PROBLEM.tags.map((t) => (
                  <span key={t} className={`px-2 py-0.5 text-xs rounded border ${isDark ? 'border-white/10 bg-white/5 text-slate-400' : 'border-black/10 text-slate-500'}`}>
                    {t}
                  </span>
                ))}
              </div>
              <div className={`text-sm leading-relaxed mb-5 ${muted} whitespace-pre-line`}>
                {DEMO_PROBLEM.description}
              </div>
              <div className="space-y-4 mb-5">
                {DEMO_PROBLEM.examples.map((ex, i) => (
                  <div key={i} className={`p-3 rounded-xl border ${isDark ? 'border-white/10 bg-white/5' : 'border-black/10 bg-black/5'}`}>
                    <p className="font-semibold text-xs mb-2">Example {i + 1}</p>
                    <div className="font-mono text-xs space-y-1">
                      <p><span className={muted}>Input: </span>{ex.input}</p>
                      <p><span className={muted}>Output: </span>{ex.output}</p>
                      {ex.explanation && <p><span className={muted}>Explanation: </span>{ex.explanation}</p>}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mb-5">
                <p className="font-semibold text-xs mb-2">Constraints:</p>
                <ul className="space-y-1">
                  {DEMO_PROBLEM.constraints.map((c, i) => (
                    <li key={i} className={`text-xs ${muted} flex items-start gap-1.5`}>
                      <span className="text-blue-400 mt-0.5">•</span>{c}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-semibold text-xs mb-2">Companies:</p>
                <div className="flex flex-wrap gap-1.5">
                  {DEMO_PROBLEM.companies.map((c) => (
                    <span key={c} className={`px-2 py-0.5 text-xs rounded border ${isDark ? 'border-white/10 bg-white/5 text-slate-400' : 'border-black/10 text-slate-500'}`}>{c}</span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'hints' && (
            <div className="space-y-3">
              <p className={`text-xs ${muted} mb-4`}>Hints are revealed one at a time.</p>
              {DEMO_PROBLEM.hints.slice(0, hintIndex + 1).map((hint, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-3 rounded-xl border ${isDark ? 'border-amber-500/20 bg-amber-500/5' : 'border-amber-500/30 bg-amber-50'}`}
                >
                  <p className="text-xs font-semibold text-amber-400 mb-1">Hint {i + 1}</p>
                  <p className={`text-xs leading-relaxed ${muted}`}>{hint}</p>
                </motion.div>
              ))}
              {hintIndex < DEMO_PROBLEM.hints.length - 1 && (
                <button
                  onClick={() => setHintIndex((h) => h + 1)}
                  className="flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300"
                >
                  <Lightbulb className="w-3.5 h-3.5" /> Show next hint
                </button>
              )}
            </div>
          )}

          {activeTab === 'editorial' && (
            <div>
              <h2 className="font-semibold mb-3">Solution Editorial</h2>
              <div className={`text-xs leading-relaxed ${muted} space-y-3`}>
                <p><strong>Approach 1: Brute Force</strong> — O(n²) time, O(1) space. Check every pair.</p>
                <p><strong>Approach 2: Two-pass Hash Table</strong> — O(n) time, O(n) space. First pass builds a map, second pass looks for complement.</p>
                <p><strong>Approach 3: One-pass Hash Table (Optimal)</strong> — O(n) time, O(n) space. While iterating, check if complement already exists in map.</p>
                <div className={`font-mono text-xs p-3 rounded-xl border mt-3 ${isDark ? 'border-white/10 bg-white/5' : 'border-black/10 bg-black/5'}`}>
                  {`const map = new Map();
for (let i = 0; i < nums.length; i++) {
  const complement = target - nums[i];
  if (map.has(complement)) {
    return [map.get(complement), i];
  }
  map.set(nums[i], i);
}`}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'submissions' && (
            <div className="space-y-2">
              {[
                { status: 'Accepted', lang: 'JavaScript', runtime: '68ms', memory: '42.1 MB', time: '2h ago' },
                { status: 'Wrong Answer', lang: 'JavaScript', runtime: '—', memory: '—', time: '2h ago' },
                { status: 'Accepted', lang: 'Python', runtime: '95ms', memory: '18.3 MB', time: '1d ago' },
              ].map((s, i) => (
                <div key={i} className={`flex items-center justify-between p-3 rounded-xl border ${isDark ? 'border-white/10 bg-white/5' : 'border-black/10 bg-black/5'}`}>
                  <div>
                    <p className={`text-xs font-medium ${STATUS_CONFIG[s.status]?.color}`}>{s.status}</p>
                    <p className={`text-[10px] ${muted}`}>{s.lang} · {s.time}</p>
                  </div>
                  <div className={`text-[10px] text-right ${muted}`}>
                    <p>Runtime: {s.runtime}</p>
                    <p>Memory: {s.memory}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      )}

      {/* ══ RIGHT PANEL — Editor + Output ══ */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Editor toolbar */}
        <div className={`flex items-center gap-2 px-3 py-2 border-b ${border} ${panelBg} shrink-0`}>
          {/* Language selector */}
          <div className="relative">
            <button
              onClick={() => setLangDropdown(!langDropdown)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                isDark ? 'border-white/10 bg-white/5 hover:bg-white/10' : 'border-black/10 hover:bg-black/5'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              {currentLang?.label}
              <ChevronDown className="w-3 h-3 opacity-50" />
            </button>
            <AnimatePresence>
              {langDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  className={`absolute top-9 left-0 z-50 rounded-xl border shadow-xl overflow-hidden ${
                    isDark ? 'bg-[#1e293b] border-white/10' : 'bg-white border-black/10'
                  }`}
                >
                  {LANGUAGES.map(({ id, label }) => (
                    <button
                      key={id}
                      onClick={() => handleLanguageChange(id)}
                      className={`block w-full px-4 py-2 text-xs text-left transition-colors ${
                        language === id ? 'text-blue-400 bg-blue-500/10' : isDark ? 'hover:bg-white/10' : 'hover:bg-black/5'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Font size */}
          <select
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            className={`px-2 py-1.5 rounded-lg border text-xs outline-none ${
              isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-black/10 text-[#0f172a]'
            }`}
          >
            {[12, 13, 14, 15, 16, 18, 20].map((s) => <option key={s} value={s}>{s}px</option>)}
          </select>

          <div className="flex-1" />

          {/* Zen Mode Button */}
          <button 
            onClick={() => setIsZenMode(!isZenMode)} 
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors mr-2 ${isZenMode ? 'bg-amber-500/20 text-amber-500 border border-amber-500/30' : isDark ? 'hover:bg-white/10 text-slate-300' : 'hover:bg-black/10 text-slate-700'}`} 
            title="Zen Focus Mode"
          >
            {isZenMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span className="text-xs font-medium hidden md:inline">Zen Mode</span>
          </button>

          {/* Toolbar actions */}
          <button onClick={copyCode} className={`p-1.5 rounded-lg transition-colors ${isDark ? 'hover:bg-white/10' : 'hover:bg-black/10'}`} title="Copy code">
            <Copy className="w-3.5 h-3.5" />
          </button>
          <button onClick={downloadCode} className={`p-1.5 rounded-lg transition-colors ${isDark ? 'hover:bg-white/10' : 'hover:bg-black/10'}`} title="Download">
            <Download className="w-3.5 h-3.5" />
          </button>
          <button onClick={resetCode} className={`p-1.5 rounded-lg transition-colors ${isDark ? 'hover:bg-white/10' : 'hover:bg-black/10'}`} title="Reset">
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          {/* AI button */}
          <button
            onClick={() => handleAIFeature('review')}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-violet-600/20 border border-violet-500/30 text-violet-400 rounded-lg text-xs font-medium hover:bg-violet-600/30 transition-colors"
          >
            <Brain className="w-3.5 h-3.5" />
            AI Review
          </button>
        </div>

        {/* Monaco Editor */}
        <div className="flex-1 overflow-hidden">
          <Editor
            height="100%"
            language={currentLang?.monacoLang || 'javascript'}
            value={code}
            onChange={(val) => setCode(val || '')}
            theme={isDark ? 'vs-dark' : 'light'}
            onMount={(editor) => { editorRef.current = editor }}
            options={{
              fontSize,
              fontFamily: '"JetBrains Mono", "Fira Code", "Cascadia Code", monospace',
              fontLigatures: true,
              minimap: { enabled: false },
              scrollBeyondLastLine: false,
              padding: { top: 16, bottom: 16 },
              lineNumbers: 'on',
              automaticLayout: true,
              tabSize: 2,
              wordWrap: 'on',
              cursorStyle: 'line',
              cursorBlinking: 'smooth',
              smoothScrolling: true,
              contextmenu: true,
              suggestOnTriggerCharacters: true,
              acceptSuggestionOnEnter: 'on',
            }}
          />

          {/* Zen Mode Floating Timer Widget */}
          <AnimatePresence>
            {isZenMode && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className={`absolute top-16 right-6 p-4 rounded-2xl border shadow-2xl z-40 backdrop-blur-md ${isDark ? 'bg-[#0f172a]/90 border-white/10' : 'bg-white/90 border-black/10'}`}
              >
                <div className="text-center mb-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-amber-500 mb-1">Focus Timer</p>
                  <p className="text-4xl font-mono font-bold tracking-tight">{formatTime(timeLeft)}</p>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <button onClick={() => setTimerActive(!timerActive)} className={`p-2 rounded-xl transition-colors ${timerActive ? 'bg-amber-500 text-white' : isDark ? 'bg-white/10 hover:bg-white/20' : 'bg-black/5 hover:bg-black/10'}`}>
                    {timerActive ? <PauseCircle className="w-5 h-5" /> : <PlayCircle className="w-5 h-5" />}
                  </button>
                  <button onClick={() => setTimeLeft(25 * 60)} className={`p-2 rounded-xl transition-colors ${isDark ? 'bg-white/10 hover:bg-white/20' : 'bg-black/5 hover:bg-black/10'}`}>
                    <RotateCcw className="w-5 h-5" />
                  </button>
                  <button onClick={() => setAmbientSound(!ambientSound)} className={`p-2 rounded-xl transition-colors ${ambientSound ? 'bg-blue-500 text-white' : isDark ? 'bg-white/10 hover:bg-white/20' : 'bg-black/5 hover:bg-black/10'}`} title="Ambient Lo-Fi">
                    <Headphones className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ══ Output + AI Panel ══ */}
        <div className={`border-t ${border} ${panelBg}`} style={{ minHeight: 220, maxHeight: 320 }}>
          {/* Output tab bar */}
          <div className={`flex items-center gap-1 px-3 py-2 border-b ${border}`}>
            {['output', 'testcases', 'ai'].map((tab) => (
              <button key={tab} onClick={() => setOutputTab(tab)} className={tabBtn(outputTab === tab)}>
                {tab === 'ai' ? '🤖 AI Panel' : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
            <div className="flex-1" />
            <button
              onClick={handleRun}
              disabled={isRunning || isSubmitting}
              id="run-code-btn"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                isDark ? 'bg-white/10 hover:bg-white/20' : 'bg-black/10 hover:bg-black/20'
              } disabled:opacity-50`}
            >
              {isRunning ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
              Run
            </button>
            <button
              onClick={handleSubmit}
              disabled={isRunning || isSubmitting}
              id="submit-code-btn"
              className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-medium transition-all disabled:opacity-50"
            >
              {isSubmitting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
              Submit
            </button>
          </div>

          {/* Output content */}
          <div className="overflow-y-auto" style={{ maxHeight: 260 }}>
            {outputTab === 'output' && (
              <div className="p-4">
                {(isRunning || isSubmitting) ? (
                  <div className="flex items-center gap-2 text-blue-400">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span className="text-xs">{isRunning ? 'Running test cases...' : 'Submitting solution...'}</span>
                  </div>
                ) : runResult ? (
                  <div className="space-y-4">
                    <div className={`flex items-center gap-2 p-3 rounded-xl border ${statusCfg?.bg}`}>
                      {statusCfg && <statusCfg.icon className={`w-5 h-5 ${statusCfg.color}`} />}
                      <span className={`font-bold text-lg ${statusCfg?.color}`}>{runResult.status}</span>
                      <span className={`text-xs ml-auto font-medium ${muted}`}>{runResult.testCasesPassed}/{runResult.totalTestCases} test cases passed</span>
                    </div>

                    {runResult.isSubmission && runResult.status === 'Accepted' && (
                       <div className="space-y-4 pt-2">
                           <p className={`text-xs ${muted} flex items-center gap-1`}><Clock className="w-3.5 h-3.5" /> Submitted at: {runResult.submissionTime}</p>
                           
                           {/* Analytics Grid */}
                           <div className="grid grid-cols-2 gap-4">
                              <div className={`p-4 rounded-xl border ${isDark ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'}`}>
                                  <div className="flex items-center justify-between mb-2">
                                      <span className={`text-xs font-semibold ${muted}`}>Runtime</span>
                                      <span className="font-bold text-emerald-400">{runResult.runtime}</span>
                                  </div>
                                  <div className="h-1.5 w-full bg-black/10 dark:bg-white/10 rounded-full overflow-hidden mb-2">
                                      <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${runResult.runtimePercentile}%` }} />
                                  </div>
                                  <p className={`text-[11px] ${muted}`}>Beats <strong className="text-emerald-400">{runResult.runtimePercentile}%</strong> of users with {currentLang?.label}</p>
                              </div>

                              <div className={`p-4 rounded-xl border ${isDark ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'}`}>
                                  <div className="flex items-center justify-between mb-2">
                                      <span className={`text-xs font-semibold ${muted}`}>Memory</span>
                                      <span className="font-bold text-emerald-400">{runResult.memory}</span>
                                  </div>
                                  <div className="h-1.5 w-full bg-black/10 dark:bg-white/10 rounded-full overflow-hidden mb-2">
                                      <div className="h-full bg-blue-500 rounded-full" style={{ width: `${runResult.memoryPercentile}%` }} />
                                  </div>
                                  <p className={`text-[11px] ${muted}`}>Beats <strong className="text-blue-400">{runResult.memoryPercentile}%</strong> of users with {currentLang?.label}</p>
                              </div>
                           </div>
                       </div>
                    )}

                    {!runResult.isSubmission && (
                      <div className={`grid grid-cols-3 gap-3 text-xs ${muted}`}>
                        <div className={`p-2 rounded-lg ${isDark ? 'bg-white/5' : 'bg-black/5'}`}>
                          <p className="flex items-center gap-1 mb-0.5"><Clock className="w-3 h-3" /> Runtime</p>
                          <p className="font-semibold text-white">{runResult.runtime}</p>
                        </div>
                        <div className={`p-2 rounded-lg ${isDark ? 'bg-white/5' : 'bg-black/5'}`}>
                          <p className="flex items-center gap-1 mb-0.5"><MemoryStick className="w-3 h-3" /> Memory</p>
                          <p className="font-semibold text-white">{runResult.memory}</p>
                        </div>
                        <div className={`p-2 rounded-lg ${isDark ? 'bg-white/5' : 'bg-black/5'}`}>
                          <p className="flex items-center gap-1 mb-0.5"><CheckCircle2 className="w-3 h-3" /> Output</p>
                          <p className="font-mono font-semibold text-emerald-400">{runResult.output}</p>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className={`text-xs ${muted}`}>Click <strong>Run</strong> to test your code or <strong>Submit</strong> to submit.</p>
                )}
              </div>
            )}

            {outputTab === 'testcases' && (
              <div className="p-4">
                <p className="text-xs font-medium mb-2">Custom Input</p>
                <textarea
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  rows={4}
                  className={`w-full font-mono text-xs p-3 rounded-xl border outline-none resize-none ${
                    isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-black/5 border-black/10'
                  }`}
                />
              </div>
            )}

            {outputTab === 'ai' && (
              <div className="p-4">
                {aiLoading ? (
                  <div className="flex items-center gap-2 text-violet-400">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span className="text-xs">AI is analyzing your code...</span>
                  </div>
                ) : aiResult ? (
                  <div className="space-y-3">
                    <div className={`p-3 rounded-xl border ${isDark ? 'border-violet-500/20 bg-violet-500/5' : 'border-violet-500/20 bg-violet-50'}`}>
                      <p className="text-xs font-semibold text-violet-400 mb-1">Summary</p>
                      <p className={`text-xs ${muted}`}>{aiResult.summary}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      <div className={`p-2 rounded-lg border ${isDark ? 'border-white/10 bg-white/5' : 'border-black/10 bg-black/5'}`}>
                        <p className={`text-[10px] ${muted} mb-0.5`}>Time Complexity</p>
                        <p className="text-xs font-mono font-bold text-blue-400">{aiResult.timeComplexity}</p>
                      </div>
                      <div className={`p-2 rounded-lg border ${isDark ? 'border-white/10 bg-white/5' : 'border-black/10 bg-black/5'}`}>
                        <p className={`text-[10px] ${muted} mb-0.5`}>Space Complexity</p>
                        <p className="text-xs font-mono font-bold text-blue-400">{aiResult.spaceComplexity}</p>
                      </div>
                    </div>
                    
                    {/* Code Quality Metrics */}
                    <div className={`p-3 rounded-xl border mb-3 ${isDark ? 'border-white/10 bg-white/5' : 'border-black/10 bg-black/5'}`}>
                      <p className="text-xs font-semibold mb-3">Code Quality Metrics</p>
                      <div className="space-y-2.5">
                        {[
                          { label: 'Readability', score: aiResult.readabilityScore, color: 'bg-emerald-500' },
                          { label: 'Performance', score: aiResult.performanceScore, color: 'bg-blue-500' },
                          { label: 'Best Practices', score: aiResult.practicesScore, color: 'bg-violet-500' }
                        ].map((m, idx) => (
                          <div key={m.label}>
                            <div className="flex justify-between text-[10px] mb-1">
                              <span className={muted}>{m.label}</span>
                              <span className="font-bold">{m.score}/100</span>
                            </div>
                            <div className="h-1.5 w-full bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }} 
                                animate={{ width: `${m.score}%` }} 
                                transition={{ duration: 1, delay: 0.2 + (idx * 0.1), ease: "easeOut" }} 
                                className={`h-full ${m.color} rounded-full`} 
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {aiResult.suggestions.length > 0 && (
                      <div>
                        <p className="text-xs font-semibold mb-2 flex items-center gap-1"><Lightbulb className="w-3.5 h-3.5 text-amber-400" /> Suggestions</p>
                        {aiResult.suggestions.map((s, i) => (
                          <p key={i} className={`text-xs ${muted} mb-1 flex items-start gap-1.5`}>
                            <span className="text-amber-400 shrink-0">→</span>{s}
                          </p>
                        ))}
                      </div>
                    )}
                    <div>
                      <p className="text-xs font-semibold mb-2 flex items-center gap-1"><Zap className="w-3.5 h-3.5 text-emerald-400" /> Optimized Code</p>
                      <pre className={`text-xs font-mono p-3 rounded-xl border overflow-x-auto ${isDark ? 'border-white/10 bg-white/5 text-slate-300' : 'border-black/10 bg-black/5 text-slate-700'}`}>
                        {aiResult.optimizedCode}
                      </pre>
                    </div>
                    {/* AI feature buttons */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {[
                        { label: 'Find Bugs', icon: Bug, feature: 'bugs' },
                        { label: 'Optimize', icon: Zap, feature: 'optimize' },
                        { label: 'Explain Error', icon: Sparkles, feature: 'explain' },
                      ].map(({ label, icon: Icon, feature }) => (
                        <button
                          key={label}
                          onClick={() => handleAIFeature(feature)}
                          className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded-lg border transition-colors ${
                            isDark ? 'border-white/10 hover:bg-white/10' : 'border-black/10 hover:bg-black/5'
                          }`}
                        >
                          <Icon className="w-3 h-3" /> {label}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <Brain className={`w-8 h-8 mx-auto mb-2 ${muted} opacity-40`} />
                    <p className={`text-xs ${muted}`}>Click <strong>AI Review</strong> to get AI analysis of your code</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
