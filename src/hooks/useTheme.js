import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const THEME_KEY = 'vivaos-theme'
export const ThemeContext = createContext(null)

function initialTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved === 'day' || saved === 'night') return saved
  } catch { /* ignore */ }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'night' : 'day'
}

export function useThemeEngine(play) {
  const [theme, setTheme] = useState(initialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    const fav = document.querySelector('link[rel="icon"]')
    if (fav) fav.href = theme === 'night' ? '/favicon-night.svg' : '/favicon-day.svg'
  }, [theme])

  // Reveals the new theme in a circle growing from the toggle (600ms).
  const toggleTheme = useCallback((event) => {
    const next = theme === 'day' ? 'night' : 'day'
    play?.('theme', { to: next })
    try { localStorage.setItem(THEME_KEY, next) } catch { /* ignore */ }
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || reduce) { setTheme(next); return }
    const rect = event?.currentTarget?.getBoundingClientRect?.()
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 40
    const y = rect ? rect.top + rect.height / 2 : window.innerHeight - 24
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    const vt = document.startViewTransition(() => {
      document.documentElement.dataset.theme = next
      setTheme(next)
    })
    vt.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 600, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' },
      )
    }).catch(() => {})
  }, [theme, play])

  return { theme, toggleTheme }
}

export function useTheme() {
  return useContext(ThemeContext)
}
