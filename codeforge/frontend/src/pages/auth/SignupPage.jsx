import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Eye, EyeOff, Code2, Mail, Lock, User, ArrowRight, CheckCircle2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'
import toast from 'react-hot-toast'

const schema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters').max(20).regex(/^[a-zA-Z0-9_]+$/, 'Only letters, numbers, underscores'),
  email: z.string().email('Enter a valid email'),
  password: z.string().min(8, 'At least 8 characters').regex(/[A-Z]/, 'One uppercase letter').regex(/[0-9]/, 'One number'),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
})

const STRENGTH_RULES = [
  { label: '8+ characters', test: (p) => p.length >= 8 },
  { label: 'Uppercase letter', test: (p) => /[A-Z]/.test(p) },
  { label: 'Number', test: (p) => /[0-9]/.test(p) },
]

export default function SignupPage() {
  const { signup } = useAuth()
  const { isDark } = useTheme()
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [password, setPassword] = useState('')

  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) })

  const onSubmit = async (data) => {
    setIsLoading(true)
    try {
      await signup({ username: data.username, email: data.email, password: data.password })
      toast.success('Account created! Please verify your email.')
      navigate('/login')
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Registration failed')
    } finally {
      setIsLoading(false)
    }
  }

  const inputClass = `w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 ${
    isDark
      ? 'bg-white/5 border-white/10 text-white placeholder:text-slate-500'
      : 'bg-white border-black/15 text-[#0f172a] placeholder:text-slate-400'
  }`

  const card = isDark ? 'bg-[#1e293b] border-white/10' : 'bg-white border-black/10'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-2xl border shadow-2xl p-8 ${card}`}
    >
      <div className="text-center mb-8">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-500/30">
          <Code2 className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-2xl font-bold mb-1">Create your account</h1>
        <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
          Join 50,000+ developers on CodeForge
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-6">
        {[
          { icon: Code2, label: 'GitHub', href: 'https://github.com/signup' },
          { icon: Mail, label: 'Google', href: 'https://accounts.google.com/signup' }
        ].map(({ icon: Icon, label, href }) => (
          <a key={label} href={href}
            className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
              isDark ? 'border-white/10 hover:bg-white/10' : 'border-black/10 hover:bg-black/5'
            }`}
          >
            <Icon className="w-4 h-4" /> {label}
          </a>
        ))}
      </div>

      <div className="relative flex items-center gap-3 mb-6">
        <div className={`flex-1 h-px ${isDark ? 'bg-white/10' : 'bg-black/10'}`} />
        <span className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>or register with email</span>
        <div className={`flex-1 h-px ${isDark ? 'bg-white/10' : 'bg-black/10'}`} />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-xs font-medium mb-1.5">Username</label>
          <div className="relative">
            <User className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
            <input {...register('username')} placeholder="johndoe" className={`${inputClass} pl-10`} id="signup-username" />
          </div>
          {errors.username && <p className="text-red-400 text-xs mt-1">{errors.username.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-medium mb-1.5">Email</label>
          <div className="relative">
            <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
            <input {...register('email')} type="email" placeholder="you@example.com" className={`${inputClass} pl-10`} id="signup-email" />
          </div>
          {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-medium mb-1.5">Password</label>
          <div className="relative">
            <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
            <input
              {...register('password', { onChange: (e) => setPassword(e.target.value) })}
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              className={`${inputClass} pl-10 pr-10`}
              id="signup-password"
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className={`absolute right-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {/* Password strength */}
          {password.length > 0 && (
            <div className="mt-2 space-y-1">
              {STRENGTH_RULES.map(({ label, test }) => (
                <div key={label} className={`flex items-center gap-1.5 text-xs ${test(password) ? 'text-emerald-400' : isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                  <CheckCircle2 className="w-3 h-3" /> {label}
                </div>
              ))}
            </div>
          )}
          {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-medium mb-1.5">Confirm Password</label>
          <div className="relative">
            <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
            <input {...register('confirmPassword')} type="password" placeholder="••••••••" className={`${inputClass} pl-10`} id="signup-confirm-password" />
          </div>
          {errors.confirmPassword && <p className="text-red-400 text-xs mt-1">{errors.confirmPassword.message}</p>}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          id="signup-submit-btn"
          className="w-full py-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-500/30 mt-2"
        >
          {isLoading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><ArrowRight className="w-4 h-4" /> Create Account</>}
        </button>
      </form>

      <p className={`text-center text-xs mt-4 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
        By signing up, you agree to our{' '}
        <a href="/" className="text-blue-400 hover:underline">Terms</a> and{' '}
        <a href="/" className="text-blue-400 hover:underline">Privacy Policy</a>
      </p>

      <p className={`text-center text-sm mt-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
        Already have an account?{' '}
        <Link to="/login" className="text-blue-400 hover:text-blue-300 font-medium">Sign in</Link>
      </p>
    </motion.div>
  )
}
