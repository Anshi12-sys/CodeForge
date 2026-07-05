import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Code2, Zap, Brain, Trophy, Users, ChevronRight, Star,
  CheckCircle2, Shield, Globe, ArrowRight, Play, Sparkles,
  BarChart3, MessageSquare, Clock, Target
} from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useState } from 'react'

const STATS = [
  { value: '50K+', label: 'Active Users' },
  { value: '2,500+', label: 'Problems' },
  { value: '98%', label: 'Success Rate' },
  { value: '150+', label: 'Companies' },
]

const FEATURES = [
  {
    icon: Brain,
    title: 'AI-Powered Code Review',
    description: 'Get instant feedback on your code. AI explains errors, suggests optimizations, and analyzes time/space complexity in real-time.',
    gradient: 'from-blue-500 to-cyan-500',
    link: '/problems/two-sum'
  },
  {
    icon: Code2,
    title: 'VS Code-Grade Editor',
    description: 'Monaco editor with IntelliSense, syntax highlighting, themes, and support for 11+ programming languages.',
    gradient: 'from-violet-500 to-purple-500',
    link: '/problems/two-sum'
  },
  {
    icon: Trophy,
    title: 'Live Contests',
    description: 'Compete in real-time coding contests with live leaderboards, rank calculation, and virtual contest mode.',
    gradient: 'from-orange-500 to-amber-500',
    link: '/contests'
  },
  {
    icon: Sparkles,
    title: 'AI Interview Simulator',
    description: 'Practice mock technical interviews with AI that asks questions, reviews your code, and gives hiring-level feedback.',
    gradient: 'from-rose-500 to-pink-500',
    link: '/ai-interview'
  },
  {
    icon: BarChart3,
    title: 'Detailed Analytics',
    description: 'Track your progress with GitHub-style heatmaps, performance charts, difficulty distribution, and weekly goals.',
    gradient: 'from-emerald-500 to-teal-500',
    link: '/dashboard'
  },
  {
    icon: MessageSquare,
    title: 'Community Forum',
    description: 'Discuss problems, share solutions, ask questions, and learn from a global community of engineers.',
    gradient: 'from-sky-500 to-blue-500',
    link: '/discuss'
  },
]

const TESTIMONIALS = [
  {
    name: 'Priya Sharma',
    role: 'SDE-2 @ Google',
    avatar: 'https://ui-avatars.com/api/?name=Priya+Sharma&background=3b82f6&color=fff',
    text: 'CodeForge\'s AI Interview mode was a game-changer. It caught patterns in my answers I never noticed and helped me land my Google offer.',
  },
  {
    name: 'Alex Chen',
    role: 'Staff Engineer @ Meta',
    avatar: 'https://ui-avatars.com/api/?name=Alex+Chen&background=8b5cf6&color=fff',
    text: 'The AI code review is incredibly detailed. It doesn\'t just spot bugs—it teaches you WHY your approach is suboptimal and shows a better one.',
  },
  {
    name: 'Rahul Verma',
    role: 'Senior SDE @ Amazon',
    avatar: 'https://ui-avatars.com/api/?name=Rahul+Verma&background=10b981&color=fff',
    text: 'I went from solving 2 mediums per week to 10. The streak system, AI hints, and contest feature kept me accountable like nothing else.',
  },
]

const PRICING = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    features: ['150 problems', 'Basic AI hints', 'Community forum', 'Submission history', '5 AI reviews/day'],
    cta: 'Get Started',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$15',
    period: 'per month',
    features: ['2,500+ problems', 'Unlimited AI features', 'AI Interview mode', 'Priority support', 'Advanced analytics', 'Company-specific prep', 'Mock interviews'],
    cta: 'Start Free Trial',
    highlighted: true,
  },
  {
    name: 'Team',
    price: '$49',
    period: 'per month',
    features: ['Everything in Pro', 'Up to 10 seats', 'Team analytics', 'Admin dashboard', 'Custom contests', 'Dedicated support'],
    cta: 'Contact Sales',
    highlighted: false,
  },
]

const FAQ = [
  { q: 'What languages does CodeForge support?', a: 'We support Java, C, C++, Python, JavaScript, C#, Go, Kotlin, PHP, Rust, and Swift — with more being added regularly.' },
  { q: 'How does the AI code review work?', a: 'When you run or submit code, our AI (powered by GPT-4) analyzes it for bugs, complexity, style, and correctness. It gives you line-by-line feedback, explains errors in plain English, and suggests improvements.' },
  { q: 'Can I use CodeForge to prepare for FAANG interviews?', a: 'Absolutely. We have curated problem sets for Google, Amazon, Meta, Microsoft, and Apple, plus an AI Interviewer that simulates real technical interview conditions.' },
  { q: 'Is there a free plan?', a: 'Yes! Our free plan gives you access to 150 problems, basic AI hints, the community forum, and submission history — no credit card required.' },
  { q: 'How are contest rankings calculated?', a: 'Rankings are based on problems solved, time taken, and penalty for wrong submissions — similar to Codeforces and LeetCode contest systems.' },
]

const LANGUAGES = ['Java', 'Python', 'C++', 'JavaScript', 'Go', 'Rust', 'Kotlin', 'Swift', 'C#', 'PHP', 'C']

const CODE_SNIPPET = `// AI-Reviewed Solution
function twoSum(nums, target) {
  const map = new Map();
  
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
}

// ✅ Time: O(n) | Space: O(n)
// 🤖 AI: Optimal hash map approach!`

export default function LandingPage() {
  const { isDark } = useTheme()
  const [openFaq, setOpenFaq] = useState(null)

  const bg = isDark ? 'bg-[#0f172a] text-white' : 'bg-white text-[#0f172a]'
  const card = isDark ? 'bg-[#1e293b] border-white/10' : 'bg-white border-black/10'
  const muted = isDark ? 'text-slate-400' : 'text-slate-600'

  return (
    <div className={bg}>
      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        {/* Background blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-600/15 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl" />
          {/* Grid lines */}
          <div className={`absolute inset-0 ${isDark
            ? 'bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)]'
            : 'bg-[linear-gradient(rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.04)_1px,transparent_1px)]'
          } bg-[size:60px_60px]`} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium mb-6 bg-blue-500/10 border-blue-500/30 text-blue-400"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Powered by GPT-4 AI · Judge0 Execution
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              Master Coding.{' '}
              <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-violet-500 bg-clip-text text-transparent">
                Land Your Dream Job.
              </span>
            </h1>

            <p className={`text-lg md:text-xl leading-relaxed mb-8 ${muted}`}>
              The AI-powered coding platform that reviews your code, explains errors, simulates interviews, 
              and helps you go from zero to FAANG — all in one place.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all shadow-xl shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-0.5"
              >
                Start Coding Free
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/problems"
                className={`inline-flex items-center gap-2 px-6 py-3 font-semibold rounded-xl transition-all border ${
                  isDark ? 'border-white/20 hover:bg-white/10' : 'border-black/20 hover:bg-black/5'
                }`}
              >
                <Play className="w-4 h-4" />
                Try a Problem
              </Link>
            </div>

            {/* Language pills */}
            <div className="flex flex-wrap gap-2">
              {LANGUAGES.map((lang) => (
                <span
                  key={lang}
                  className={`px-2.5 py-1 text-xs rounded-lg font-mono font-medium ${
                    isDark ? 'bg-white/8 text-slate-300' : 'bg-black/8 text-slate-700'
                  }`}
                >
                  {lang}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right — code card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative"
          >
            <div className={`rounded-2xl border overflow-hidden shadow-2xl ${
              isDark ? 'bg-[#0d1117] border-white/10' : 'bg-[#f6f8fa] border-black/10'
            }`}>
              {/* Editor header */}
              <div className={`flex items-center gap-2 px-4 py-3 border-b ${
                isDark ? 'bg-[#161b22] border-white/10' : 'bg-white border-black/10'
              }`}>
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className={`text-xs font-mono ml-2 ${muted}`}>twoSum.js — CodeForge Editor</span>
                <div className="ml-auto flex items-center gap-1 text-xs text-blue-400 font-medium">
                  <Sparkles className="w-3 h-3" /> AI Active
                </div>
              </div>
              {/* Code */}
              <pre className={`p-5 text-sm font-mono leading-relaxed overflow-x-auto ${
                isDark ? 'text-slate-300' : 'text-slate-700'
              }`}>
                {CODE_SNIPPET.split('\n').map((line, i) => (
                  <div key={i} className="flex">
                    <span className={`select-none w-8 text-right mr-4 shrink-0 ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>
                      {i + 1}
                    </span>
                    <span className={
                      line.includes('//') ? 'text-emerald-400' :
                      line.includes('function') || line.includes('return') || line.includes('for') || line.includes('if') || line.includes('const') ? 'text-violet-400' :
                      line.includes('map') ? 'text-blue-400' : ''
                    }>{line}</span>
                  </div>
                ))}
              </pre>

              {/* Output panel */}
              <div className={`border-t p-4 ${isDark ? 'border-white/10 bg-[#0a0f1a]' : 'border-black/10 bg-slate-50'}`}>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-semibold text-emerald-500">Accepted</span>
                  <span className={`text-xs ml-auto ${muted}`}>Runtime: 68ms · Memory: 42.1MB</span>
                </div>
                <div className={`text-xs font-mono p-2 rounded-lg ${isDark ? 'bg-white/5' : 'bg-black/5'}`}>
                  <span className="text-emerald-400">✓</span> All 57 test cases passed
                </div>
              </div>
            </div>

            {/* Floating AI card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
              className={`absolute -bottom-6 -left-6 rounded-xl border p-3 shadow-xl max-w-[200px] ${
                isDark ? 'bg-[#1e293b] border-white/10' : 'bg-white border-black/10'
              }`}
            >
              <div className="flex items-start gap-2">
                <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center shrink-0">
                  <Brain className="w-3 h-3 text-white" />
                </div>
                <div>
                  <p className="text-xs font-semibold mb-0.5">AI Review</p>
                  <p className={`text-[11px] ${muted}`}>Hash map approach is optimal! O(n) time, O(n) space.</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══ STATS ═══ */}
      <section className={`py-16 border-y ${isDark ? 'border-white/10 bg-[#0a1120]' : 'border-black/10 bg-slate-50'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map(({ value, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-2">
                  {value}
                </div>
                <div className={`text-sm ${muted}`}>{label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FEATURES ═══ */}
      <section className="py-24 max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium mb-4 bg-blue-500/10 border-blue-500/30 text-blue-400">
            <Zap className="w-3.5 h-3.5" /> Everything you need
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Built for serious{' '}
            <span className="bg-gradient-to-r from-blue-400 to-violet-500 bg-clip-text text-transparent">
              engineers
            </span>
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${muted}`}>
            Every feature is designed to accelerate your journey from learning to landing — with AI assistance at every step.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map(({ icon: Icon, title, description, gradient, link }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className={`rounded-2xl border transition-shadow hover:shadow-xl ${card}`}
            >
              <Link to={link} className="block w-full h-full p-6">
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-4 shadow-lg`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{title}</h3>
                <p className={`text-sm leading-relaxed ${muted}`}>{description}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══ AI SHOWCASE ═══ */}
      <section className={`py-24 border-y ${isDark ? 'border-white/10 bg-[#0a1120]' : 'border-black/10 bg-slate-50'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium mb-6 bg-violet-500/10 border-violet-500/30 text-violet-400">
              <Brain className="w-3.5 h-3.5" /> AI-Powered
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Your AI mentor,{' '}
              <span className="bg-gradient-to-r from-violet-400 to-pink-500 bg-clip-text text-transparent">
                always available
              </span>
            </h2>
            <div className="space-y-4">
              {[
                { icon: Target, text: 'Explains compiler errors in plain English' },
                { icon: Shield, text: 'Detects bugs, infinite loops, and unused variables' },
                { icon: Zap, text: 'Analyzes time & space complexity with Big-O notation' },
                { icon: Sparkles, text: 'Suggests interview-grade optimizations' },
                { icon: Brain, text: 'Simulates real FAANG technical interviews' },
              ].map(({ icon: Icon, text }, i) => (
                <motion.div
                  key={text}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-violet-500/15 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-violet-400" />
                  </div>
                  <span className={`text-sm ${muted}`}>{text}</span>
                </motion.div>
              ))}
            </div>
            <Link
              to="/ai-interview"
              className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-xl transition-all shadow-xl shadow-violet-500/30"
            >
              Try AI Interview <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* AI chat panel mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={`rounded-2xl border overflow-hidden shadow-2xl ${
              isDark ? 'bg-[#1e293b] border-white/10' : 'bg-white border-black/10'
            }`}
          >
            <div className={`flex items-center gap-2 px-4 py-3 border-b ${isDark ? 'border-white/10 bg-[#0f172a]' : 'border-black/10 bg-slate-50'}`}>
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center">
                <Brain className="w-3.5 h-3.5 text-white" />
              </div>
              <div>
                <p className="text-xs font-semibold">CodeForge AI</p>
                <p className="text-[10px] text-emerald-400">● Online</p>
              </div>
            </div>
            <div className="p-4 space-y-4 min-h-[320px]">
              {[
                { role: 'ai', text: 'I found 2 issues in your code. On line 7, you\'re accessing an index that might be out of bounds. Also, your current approach is O(n²) — I can show you an O(n) solution.' },
                { role: 'user', text: 'Show me the optimized version please!' },
                { role: 'ai', text: 'Here\'s the optimized approach using a hash map. This reduces time complexity from O(n²) to O(n) by trading space for speed — a common interview pattern:\n\nconst map = new Map();\nfor (let i = 0; i < nums.length; i++) {\n  const complement = target - nums[i];\n  if (map.has(complement)) return [map.get(complement), i];\n  map.set(nums[i], i);\n}' },
              ].map(({ role, text }, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className={`flex ${role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] rounded-xl px-3 py-2.5 text-xs leading-relaxed ${
                    role === 'user'
                      ? 'bg-blue-600 text-white rounded-br-sm'
                      : isDark ? 'bg-white/10 text-slate-300 rounded-bl-sm' : 'bg-slate-100 text-slate-700 rounded-bl-sm'
                  }`}>
                    <pre className="whitespace-pre-wrap font-sans">{text}</pre>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══ TESTIMONIALS ═══ */}
      <section className="py-24 max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
            ))}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Trusted by{' '}
            <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
              top engineers
            </span>
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${muted}`}>
            Join thousands of developers who got hired at top tech companies using CodeForge.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map(({ name, role, avatar, text }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`p-6 rounded-2xl border ${card}`}
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-current" />
                ))}
              </div>
              <p className={`text-sm leading-relaxed mb-5 ${muted}`}>"{text}"</p>
              <div className="flex items-center gap-3">
                <img src={avatar} alt={name} className="w-10 h-10 rounded-full" />
                <div>
                  <p className="text-sm font-semibold">{name}</p>
                  <p className={`text-xs ${muted}`}>{role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══ PRICING ═══ */}
      <section id="pricing" className={`py-24 border-y ${isDark ? 'border-white/10 bg-[#0a1120]' : 'border-black/10 bg-slate-50'}`}>
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Simple pricing</h2>
            <p className={`text-lg ${muted}`}>Start free. Upgrade when you're ready.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {PRICING.map(({ name, price, period, features, cta, highlighted }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative p-6 rounded-2xl border transition-all ${
                  highlighted
                    ? 'border-blue-500 bg-gradient-to-b from-blue-600/10 to-transparent scale-105 shadow-2xl shadow-blue-500/20'
                    : `${card}`
                }`}
              >
                {highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full">
                    MOST POPULAR
                  </div>
                )}
                <div className="mb-6">
                  <p className="font-semibold mb-2">{name}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">{price}</span>
                    <span className={`text-sm ${muted}`}>/{period}</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {features.map((f) => (
                    <li key={f} className={`flex items-center gap-2 text-sm ${muted}`}>
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/signup"
                  className={`block text-center px-4 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                    highlighted
                      ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-500/30'
                      : isDark
                        ? 'bg-white/10 hover:bg-white/20'
                        : 'bg-black/10 hover:bg-black/20'
                  }`}
                >
                  {cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className="py-24 max-w-3xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Frequently asked</h2>
        </motion.div>
        <div className="space-y-3">
          {FAQ.map(({ q, a }, i) => (
            <motion.div
              key={q}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`rounded-xl border overflow-hidden ${card}`}
            >
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full px-5 py-4 flex items-center justify-between text-left font-medium text-sm hover:opacity-80 transition-opacity"
              >
                {q}
                <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${openFaq === i ? 'rotate-90' : ''}`} />
              </button>
              {openFaq === i && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: 'auto' }}
                  className={`px-5 pb-4 text-sm leading-relaxed ${muted}`}
                >
                  {a}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="py-24 px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-br from-blue-600 via-blue-700 to-violet-700 p-12 text-center text-white shadow-2xl shadow-blue-500/30"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Ready to forge your career?
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Join 50,000+ developers who use CodeForge to sharpen their skills, ace interviews, and land top engineering roles.
          </p>
          <Link
            to="/signup"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-700 font-bold rounded-xl hover:bg-blue-50 transition-all shadow-xl hover:-translate-y-0.5 text-lg"
          >
            Start for Free Today
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </section>
    </div>
  )
}
