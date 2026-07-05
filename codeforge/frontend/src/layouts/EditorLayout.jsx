import { Outlet } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import EditorNavbar from '../components/editor/EditorNavbar'

export default function EditorLayout() {
  const { isDark } = useTheme()
  return (
    <div className={`h-screen flex flex-col overflow-hidden ${isDark ? 'bg-[#0d1117] text-white' : 'bg-[#f6f8fa] text-[#0f172a]'}`}>
      <EditorNavbar />
      <div className="flex-1 overflow-hidden">
        <Outlet />
      </div>
    </div>
  )
}
