import { useTheme } from '../../context/ThemeContext'
import { useMemo } from 'react'

/**
 * GitHub-style contribution heatmap
 * @param {Array} data - [{date: 'YYYY-MM-DD', count: number}]
 */
export default function HeatMap({ data = [] }) {
  const { isDark } = useTheme()

  // Build a map of date -> count
  const dateMap = useMemo(() => {
    const m = {}
    data.forEach(({ date, count }) => { m[date] = count })
    return m
  }, [data])

  // Generate 52 weeks of dates ending today
  const weeks = useMemo(() => {
    const today = new Date()
    const result = []
    // Start from Monday 52 weeks ago
    const start = new Date(today)
    start.setDate(start.getDate() - 364)
    // Align to Monday
    while (start.getDay() !== 1) start.setDate(start.getDate() - 1)

    let current = new Date(start)
    while (current <= today) {
      const week = []
      for (let d = 0; d < 7; d++) {
        const dateStr = current.toISOString().split('T')[0]
        week.push({ date: dateStr, count: dateMap[dateStr] || 0, inFuture: current > today })
        current.setDate(current.getDate() + 1)
      }
      result.push(week)
    }
    return result
  }, [dateMap])

  const getColor = (count, inFuture) => {
    if (inFuture) return isDark ? 'bg-white/5' : 'bg-black/5'
    if (count === 0) return isDark ? 'bg-white/8' : 'bg-black/8'
    if (count <= 2) return 'bg-blue-900'
    if (count <= 4) return 'bg-blue-700'
    if (count <= 6) return 'bg-blue-500'
    return 'bg-blue-400'
  }

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const days = ['M', 'W', 'F']

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[600px]">
        {/* Month labels */}
        <div className="flex ml-6 mb-1">
          {weeks.filter((_, i) => i % 4 === 0).map((week, i) => (
            <div key={i} className={`text-[10px] flex-1 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
              {months[new Date(week[0].date).getMonth()]}
            </div>
          ))}
        </div>

        <div className="flex gap-1">
          {/* Day labels */}
          <div className="flex flex-col gap-1 mr-1">
            {['', 'M', '', 'W', '', 'F', ''].map((d, i) => (
              <div key={i} className={`h-3 text-[9px] flex items-center ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>
                {d}
              </div>
            ))}
          </div>

          {/* Cells */}
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-1">
              {week.map(({ date, count, inFuture }) => (
                <div
                  key={date}
                  title={`${date}: ${count} submissions`}
                  className={`w-3 h-3 rounded-sm transition-all hover:scale-125 cursor-pointer ${getColor(count, inFuture)}`}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-end gap-1 mt-2">
          <span className={`text-[10px] ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Less</span>
          {['bg-white/8', 'bg-blue-900', 'bg-blue-700', 'bg-blue-500', 'bg-blue-400'].map((c) => (
            <div key={c} className={`w-3 h-3 rounded-sm ${c}`} />
          ))}
          <span className={`text-[10px] ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>More</span>
        </div>
      </div>
    </div>
  )
}
