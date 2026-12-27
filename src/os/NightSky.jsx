import { useMemo } from 'react'
import { useTheme } from '../hooks/useTheme'

// Slow star field and a thin crescent moon, night theme only.
export default function NightSky() {
  const { theme } = useTheme()
  const stars = useMemo(() => {
    let seed = 7
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    return Array.from({ length: 70 }, () => ({ x: rnd() * 100, y: rnd() * 100, s: rnd() < 0.15 ? 2 : 1, d: 3 + rnd() * 5, o: 0.35 + rnd() * 0.6 }))
  }, [])
  if (theme !== 'night') return null
  return (
    <div className="sky" aria-hidden="true">
      <div className="sky-drift">
        {stars.map((st, i) => (
          <span key={i} style={{ left: `${st.x}%`, top: `${st.y}%`, width: st.s, height: st.s, opacity: st.o, animationDuration: `${st.d}s` }} />
        ))}
      </div>
      <svg className="moon" viewBox="0 0 40 40">
        <path d="M26 4 A16 16 0 1 0 36 30 A13 13 0 1 1 26 4 Z" fill="none" stroke="var(--gold)" strokeWidth="1.2" />
      </svg>
      <style>{`
        .sky { position: fixed; inset: 0; z-index: 0; pointer-events: none;
          background: radial-gradient(80% 60% at 70% 0%, rgba(109,74,184,.22) 0%, transparent 60%), linear-gradient(180deg, #05060B 0%, #0B1030 55%); }
        .sky-drift { position: absolute; inset: -10% 0 0 0; animation: drift 120s linear infinite; }
        .sky span { position: absolute; background: var(--silver); border-radius: 50%; animation: twinkle ease-in-out infinite alternate; }
        .moon { position: absolute; top: 58px; right: 2.5%; width: 56px; height: 56px; filter: drop-shadow(0 0 8px rgba(217,182,106,.35)); }
        @keyframes twinkle { from { transform: scale(1); } to { transform: scale(.4); opacity: .2; } }
        @keyframes drift { from { transform: translateY(0); } to { transform: translateY(10%); } }
        @media (prefers-reduced-motion: reduce) { .sky-drift, .sky span { animation: none; } }
      `}</style>
    </div>
  )
}
