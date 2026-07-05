import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react'
import { authAPI } from '../../api/auth.api'
import { useTheme } from '../../context/ThemeContext'
import toast from 'react-hot-toast'

export default function ForgotPasswordPage() {
  const { isDark } = useTheme()
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email) return
    setLoading(true)
    try {
      await authAPI.forgotPassword(email)
      setSent(true)
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to send reset email')
    } finally {
      setLoading(false)
    }
  }

  const card = isDark ? 'bg-[#1e293b] border-white/10' : 'bg-white border-black/10'
  const inputClass = `w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 ${
    isDark ? 'bg-white/5 border-white/10 text-white placeholder:text-slate-500' : 'bg-white border-black/15 text-[#0f172a] placeholder:text-slate-400'
  }`

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className={`rounded-2xl border shadow-2xl p-8 ${card}`}>
      {sent ? (
        <div className="text-center py-6">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-emerald-400" />
          </div>
          <h2 className="text-xl font-bold mb-2">Check your inbox</h2>
          <p className={`text-sm mb-6 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            We sent a password reset link to <strong>{email}</strong>. It expires in 1 hour.
          </p>
          <Link to="/login" className="text-blue-400 hover:text-blue-300 text-sm font-medium flex items-center gap-1 justify-center">
            <ArrowLeft className="w-4 h-4" /> Back to Sign In
          </Link>
        </div>
      ) : (
        <>
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center mx-auto mb-4">
              <Mail className="w-6 h-6 text-blue-400" />
            </div>
            <h1 className="text-2xl font-bold mb-1">Forgot password?</h1>
            <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Enter your email and we'll send you a reset link.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium mb-1.5">Email address</label>
              <div className="relative">
                <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={`${inputClass} pl-10`}
                  id="forgot-email"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white font-semibold rounded-xl transition-all shadow-lg shadow-blue-500/30"
            >
              {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto" /> : 'Send Reset Link'}
            </button>
          </form>
          <Link to="/login" className={`flex items-center gap-1 justify-center mt-6 text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            <ArrowLeft className="w-4 h-4" /> Back to Sign In
          </Link>
        </>
      )}
    </motion.div>
  )
}
