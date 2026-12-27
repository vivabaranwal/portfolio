import { useEffect, useRef, useState } from 'react'
import { useTheme } from '../hooks/useTheme'
import { useSound } from '../hooks/useSound'

// "Floppi", an original pixel floppy-disk mascot. Blinks, sleeps at night,
// wakes when clicked.
const BODY = [
  '................',
  '.kkkkkkkkkkkkk..',
  '.kllkssssskllkk.',
  '.kllksskssklllk.',
  '.kllksskssklllk.',
  '.kllkkkkkkklllk.',
  '.klllllllllllllk',
  '.klwwwwwwwwwwwlk',
  '.klwwEwwwwEwwwlk',
  '.klwwEwwwwEwwwlk',
  '.klwwwwmmwwwwwlk',
  '.klwcwwwwwwwcwlk',
  '.klwwwwwwwwwwwlk',
  '.klllllllllllllk',
  '..kkkkkkkkkkkkk.',
  '................',
]
const CLOSED = { 8: '.klwwwwwwwwwwwlk', 9: '.klwEEwwwwEEwwlk' }
const COLORS = { k: 'var(--line)', l: 'var(--mascot-body)', s: 'var(--silver)', w: 'var(--mascot-label)', E: '#3B1635', m: 'var(--accent)', c: 'var(--cheek)' }

export default function Mascot({ size = 64 }) {
  const { theme } = useTheme()
  const { play } = useSound()
  const [blink, setBlink] = useState(false)
  const [awake, setAwake] = useState(false)
  const asleep = theme === 'night' && !awake
  const pats = useRef([])

  useEffect(() => {
    if (asleep) return
    const id = setInterval(() => {
      setBlink(true)
      setTimeout(() => setBlink(false), 140)
    }, 3600)
    return () => clearInterval(id)
  }, [asleep])

  useEffect(() => {
    if (!awake) return
    const t = setTimeout(() => setAwake(false), 8000)
    return () => clearTimeout(t)
  }, [awake])

  const closed = asleep || blink
  const rows = BODY.map((r, i) => (closed && CLOSED[i]) || r)

  return (
    <button
      type="button"
      onClick={() => {
        setAwake(true); play('achieve')
        const now = Date.now()
        pats.current = [...pats.current.filter(t => now - t < 3000), now]
        if (pats.current.length >= 5) { pats.current = []; window.dispatchEvent(new Event('vivaos:error')) }
      }}
      aria-label={asleep ? 'Floppi the mascot is asleep. Click to wake' : 'Floppi the mascot'}
      style={{ background: 'none', border: 0, position: 'relative', padding: 0 }}
    >
      <svg viewBox="0 0 16 16" width={size} height={size} className="crisp" aria-hidden="true">
        {rows.flatMap((row, y) => [...row].map((c, x) => (c !== '.' ? <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill={COLORS[c]} /> : null)))}
      </svg>
      {asleep && (
        <span className="pixel" aria-hidden="true" style={{ position: 'absolute', top: -6, right: -10, color: 'var(--silver)', fontSize: 14 }}>z<sup>z</sup></span>
      )}
    </button>
  )
}
