import { useEffect, useRef, useState } from 'react'
import PixelIcon from './PixelIcon'
import { useSound } from '../hooks/useSound'

// Two original lo-fi loops, generated live with Web Audio. Off by default.
const LOOPS = [
  { name: 'rose paper', bpm: 72, chords: [[261.63, 329.63, 392, 493.88], [220, 261.63, 329.63, 392], [174.61, 220, 261.63, 329.63], [196, 246.94, 293.66, 349.23]] },
  { name: 'midnight silk', bpm: 64, chords: [[220, 261.63, 329.63, 392], [174.61, 220, 261.63, 329.63], [261.63, 329.63, 392, 493.88], [196, 246.94, 293.66, 369.99]] },
]

export default function MediaPlayer() {
  const [open, setOpen] = useState(false)
  const [playing, setPlaying] = useState(null)
  const ctx = useRef(null)
  const timer = useRef(null)
  const master = useRef(null)

  const stop = () => {
    clearInterval(timer.current)
    if (master.current) { master.current.gain.setTargetAtTime(0, ctx.current.currentTime, 0.2) }
    setPlaying(null)
  }

  const start = i => {
    stop()
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    ctx.current ??= new AC()
    const c = ctx.current
    c.resume()
    const g = c.createGain(); g.gain.value = 0.0001; g.connect(c.destination)
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1400; lp.connect(g)
    g.gain.setTargetAtTime(0.09, c.currentTime, 0.4)
    master.current = g
    const loop = LOOPS[i]
    const beat = 60 / loop.bpm
    let bar = 0
    const playBar = () => {
      const t = c.currentTime + 0.05
      const chord = loop.chords[bar % loop.chords.length]
      chord.forEach((f, k) => {
        const o = c.createOscillator(); const e = c.createGain()
        o.type = 'triangle'; o.frequency.value = f; o.detune.value = (k - 1.5) * 4
        e.gain.setValueAtTime(0.0001, t); e.gain.exponentialRampToValueAtTime(0.18, t + 0.08); e.gain.exponentialRampToValueAtTime(0.0001, t + beat * 3.8)
        o.connect(e).connect(lp); o.start(t); o.stop(t + beat * 4)
      })
      // soft melody pluck on beats 2 and 4
      ;[1, 3].forEach(b => {
        const o = c.createOscillator(); const e = c.createGain(); const tt = t + b * beat
        o.type = 'sine'; o.frequency.value = chord[(bar + b) % 4] * 2
        e.gain.setValueAtTime(0.0001, tt); e.gain.exponentialRampToValueAtTime(0.08, tt + 0.01); e.gain.exponentialRampToValueAtTime(0.0001, tt + 0.5)
        o.connect(e).connect(lp); o.start(tt); o.stop(tt + 0.55)
      })
      bar++
    }
    playBar()
    timer.current = setInterval(playBar, beat * 4 * 1000)
    setPlaying(i)
  }

  const { muted } = useSound()
  useEffect(() => { if (muted) stop() }, [muted]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => clearInterval(timer.current), [])

  return (
    <div className="mp">
      <button type="button" className="chrome-btn" aria-expanded={open} aria-label="Music player" onClick={() => setOpen(o => !o)} style={{ width: 40, height: 36, borderRadius: 4 }}>
        <PixelIcon name="music" size={22} />
      </button>
      {open && (
        <div className="win mp-pop" role="group" aria-label="Lo-fi player">
          <div className="titlebar"><PixelIcon name="music" size={16} /><span className="pixel" style={{ fontSize: 14, flex: 1 }}>mood.wav</span>
            <button type="button" className="chrome-btn pixel" aria-label="Close player" onClick={() => setOpen(false)}>×</button></div>
          <ul>
            {LOOPS.map((l, i) => (
              <li key={l.name}>
                <button type="button" className="mp-track" aria-pressed={playing === i} disabled={muted} onClick={() => (playing === i ? stop() : start(i))}>
                  <span className="pixel">{playing === i ? '❚❚' : '▶'}</span> <span className="pixel">0{i + 1}. {l.name}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="pixel muted" style={{ fontSize: 14, padding: '0 12px 10px' }}>{muted ? 'sound is muted' : playing === null ? 'stopped' : 'now playing ♡'}</p>
        </div>
      )}
      <style>{`
        .mp { position: relative; }
        .mp-pop { position: absolute; right: 0; bottom: 48px; width: 220px; }
        .mp-pop ul { list-style: none; padding: 8px; }
        .mp-track { display: flex; gap: 10px; width: 100%; padding: 6px 8px; background: none; border: 0; color: var(--text); text-align: left; border-radius: 3px; }
        .mp-track:hover, .mp-track[aria-pressed='true'] { background: var(--titlebar); color: var(--titlebar-text); }
      `}</style>
    </div>
  )
}
