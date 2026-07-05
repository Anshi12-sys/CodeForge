import { Routes, Route, Navigate } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import MainLayout from './layouts/MainLayout'
import AuthLayout from './layouts/AuthLayout'
import EditorLayout from './layouts/EditorLayout'
import LoadingScreen from './components/common/LoadingScreen'
import { useAuth } from './context/AuthContext'

// Lazy load all pages for code splitting
const LandingPage = lazy(() => import('./pages/LandingPage'))
const LoginPage = lazy(() => import('./pages/auth/LoginPage'))
const SignupPage = lazy(() => import('./pages/auth/SignupPage'))
const ForgotPasswordPage = lazy(() => import('./pages/auth/ForgotPasswordPage'))
const DashboardPage = lazy(() => import('./pages/DashboardPage'))
const ProblemsPage = lazy(() => import('./pages/ProblemsPage'))
const ProblemDetailPage = lazy(() => import('./pages/ProblemDetailPage'))
const EditorPage = lazy(() => import('./pages/EditorPage'))
const ContestsPage = lazy(() => import('./pages/ContestsPage'))
const ContestDetailPage = lazy(() => import('./pages/ContestDetailPage'))
const DiscussionPage = lazy(() => import('./pages/DiscussionPage'))
const DiscussionDetailPage = lazy(() => import('./pages/DiscussionDetailPage'))
const ProfilePage = lazy(() => import('./pages/ProfilePage'))
const SettingsPage = lazy(() => import('./pages/SettingsPage'))
const LeaderboardPage = lazy(() => import('./pages/LeaderboardPage'))
const AIInterviewPage = lazy(() => import('./pages/AIInterviewPage'))
const AdminPage = lazy(() => import('./pages/AdminPage'))
const SkillTreePage = lazy(() => import('./pages/SkillTreePage'))
const ArenaPage = lazy(() => import('./pages/ArenaPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

/** Protected route wrapper */
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <LoadingScreen />
  if (!user) return <Navigate to="/login" replace />
  return children
}

/** Admin route wrapper */
function AdminRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <LoadingScreen />
  if (!user) return <Navigate to="/login" replace />
  if (user.role !== 'admin') return <Navigate to="/dashboard" replace />
  return children
}

export default function App() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<LandingPage />} />
          <Route path="problems" element={<ProblemsPage />} />
          <Route path="problems/:slug" element={<ProblemDetailPage />} />
          <Route path="contests" element={<ContestsPage />} />
          <Route path="contests/:id" element={<ContestDetailPage />} />
          <Route path="discuss" element={<DiscussionPage />} />
          <Route path="discuss/:id" element={<DiscussionDetailPage />} />
          <Route path="leaderboard" element={<LeaderboardPage />} />
          <Route path="profile/:username" element={<ProfilePage />} />
          <Route path="skill-tree" element={<SkillTreePage />} />
          <Route path="arena" element={<ArenaPage />} />
        </Route>

        {/* Auth routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        </Route>

        {/* Protected routes */}
        <Route path="/dashboard" element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
          <Route index element={<DashboardPage />} />
        </Route>
        <Route path="/settings" element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
          <Route index element={<SettingsPage />} />
        </Route>
        <Route path="/ai-interview" element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
          <Route index element={<AIInterviewPage />} />
        </Route>

        {/* Editor (full-screen) */}
        <Route path="/editor/:slug" element={<ProtectedRoute><EditorLayout /></ProtectedRoute>}>
          <Route index element={<EditorPage />} />
        </Route>

        {/* Admin */}
        <Route path="/admin" element={<AdminRoute><MainLayout /></AdminRoute>}>
          <Route index element={<AdminPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  )
}
