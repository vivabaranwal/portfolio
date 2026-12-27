import { useTheme } from '../hooks/useTheme'
import PixelIcon from './PixelIcon'

export default function ThemeToggle({ size = 22 }) {
  const { theme, toggleTheme } = useTheme()
  const toNight = theme === 'day'
  return (
    <button type="button" className="chrome-btn" onClick={toggleTheme}
      aria-label={toNight ? 'Switch to night theme' : 'Switch to day theme'}
      style={{ width: 40, height: 36, borderRadius: 4 }}>
      <PixelIcon name={toNight ? 'moon' : 'sun'} size={size} />
    </button>
  )
}
