import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'

// All sounds are generated with the Web Audio API. Audio starts only after
// the first click or key press, and the mute choice is remembered.

const MUTE_KEY = 'vivaos-muted'

export const SoundContext = createContext(null)

const NOTES = { C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880, C6: 1046.5, E6: 1318.5, G4: 392, E4: 329.63, C4: 261.63 }

export function useSoundEngine() {
  const ctxRef = useRef(null)
  const unlocked = useRef(false)
  const lastHover = useRef(0)
  const [muted, setMuted] = useState(() => {
    try { return localStorage.getItem(MUTE_KEY) === '1' } catch { return false }
  })
  const mutedRef = useRef(muted)
  useEffect(() => {
    mutedRef.current = muted
    try { localStorage.setItem(MUTE_KEY, muted ? '1' : '0') } catch { /* private mode */ }
  }, [muted])

  useEffect(() => {
    const unlock = () => {
      unlocked.current = true
      if (!ctxRef.current) {
        const AC = window.AudioContext || window.webkitAudioContext
        if (AC) ctxRef.current = new AC()
      }
      ctxRef.current?.resume?.()
    }
    window.addEventListener('pointerdown', unlock, { once: true })
    window.addEventListener('keydown', unlock, { once: true })
    return () => {
      window.removeEventListener('pointerdown', unlock)
      window.removeEventListener('keydown', unlock)
    }
  }, [])

  const tone = useCallback((freq, start, dur, { type = 'sine', gain = 0.06 } = {}) => {
    const ctx = ctxRef.current
    if (!ctx) return
    const t = ctx.currentTime + start
    const osc = ctx.createOscillator()
    const g = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, t)
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(gain, t + 0.008)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    osc.connect(g).connect(ctx.destination)
    osc.start(t)
    osc.stop(t + dur + 0.02)
  }, [])

  const play = useCallback((name, opts = {}) => {
    if (mutedRef.current || !unlocked.current || !ctxRef.current) return
    switch (name) {
      case 'click': tone(1800, 0, 0.03, { type: 'triangle', gain: 0.035 }); break
      case 'hover': {
        const now = performance.now()
        if (now - lastHover.current < 120) return
        lastHover.current = now
        tone(2400, 0, 0.025, { type: 'sine', gain: 0.012 })
        break
      }
      case 'open': tone(NOTES.C5, 0, 0.08, { type: 'triangle' }); tone(NOTES.G5, 0.07, 0.1, { type: 'triangle' }); break
      case 'close': tone(NOTES.G5, 0, 0.08, { type: 'triangle' }); tone(NOTES.C5, 0.07, 0.1, { type: 'triangle' }); break
      case 'theme': {
        const day = opts.to === 'day'
        const base = day ? [NOTES.C6, NOTES.E6, NOTES.G5] : [NOTES.C4, NOTES.E4, NOTES.G4]
        base.forEach((f, i) => tone(f, i * 0.09, 0.32, { type: 'sine', gain: 0.045 }))
        break
      }
      case 'coin': tone(NOTES.E6, 0, 0.06, { type: 'square', gain: 0.02 }); tone(NOTES.G5 * 2, 0.06, 0.12, { type: 'square', gain: 0.02 }); break
      case 'achieve': [NOTES.C5, NOTES.E5, NOTES.G5].forEach((f, i) => tone(f, i * 0.06, 0.09, { type: 'triangle' })); break
      case 'jingle': [NOTES.C5, NOTES.E5, NOTES.G5, NOTES.C6, NOTES.G5, NOTES.C6].forEach((f, i) => tone(f, i * 0.15, 0.16, { type: 'square', gain: 0.025 })); break
      default: break
    }
  }, [tone])

  return useMemo(() => ({ play, muted, setMuted, toggleMute: () => setMuted(m => !m) }), [play, muted])
}

export function useSound() {
  return useContext(SoundContext) ?? { play: () => {}, muted: true, setMuted: () => {}, toggleMute: () => {} }
}
