import { Outlet } from 'react-router-dom'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import { useTheme } from '../context/ThemeContext'

export default function MainLayout() {
  const { isDark } = useTheme()

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${
      isDark 
        ? 'bg-[#0f172a] text-white' 
        : 'bg-[#f8fafc] text-[#0f172a]'
    }`}>
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
