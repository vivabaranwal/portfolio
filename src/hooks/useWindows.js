import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { SECTIONS } from '../data/nav'

// Tracks each section window: open / minimised. Closed windows can always be
// reopened from the taskbar, the Start menu or the desktop icons.
export const WindowsContext = createContext(null)

export function useWindowsEngine(play) {
  const [state, setState] = useState(() => Object.fromEntries(SECTIONS.map(s => [s.id, { open: true, min: false, nonce: 0 }])))

  const close = useCallback(id => { play?.('close'); setState(s => ({ ...s, [id]: { ...s[id], open: false } })) }, [play])
  const toggleMin = useCallback(id => { play?.('click'); setState(s => ({ ...s, [id]: { ...s[id], min: !s[id].min } })) }, [play])
  const reveal = useCallback(id => {
    setState(s => {
      const cur = s[id]
      if (cur.open && !cur.min) return s
      play?.('open')
      return { ...s, [id]: { open: true, min: false, nonce: cur.nonce + 1 } }
    })
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }, [play])

  return useMemo(() => ({ state, close, toggleMin, reveal }), [state, close, toggleMin, reveal])
}

export function useWindows() {
  return useContext(WindowsContext)
}
