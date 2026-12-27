// Decorative stickers, drawn with CSS. Use at most 3 per screen.

export function Washi({ style, tone = 'pink' }) {
  return <span aria-hidden="true" className={`washi washi-${tone}`} style={style} />
}

// Cut-out letters, for one accent word only.
export function CutOut({ word, label }) {
  const tilts = [-6, 4, -3, 7, -5, 3]
  return (
    <span className="cutout" role="img" aria-label={label ?? word}>
      {[...word].map((ch, i) => (
        <span key={i} aria-hidden="true" className={`co co-${i % 4}`} style={{ transform: `rotate(${tilts[i % tilts.length]}deg)` }}>{ch}</span>
      ))}
    </span>
  )
}

export function StickerStyles() {
  return (
    <style>{`
      .washi { position: absolute; width: 96px; height: 24px; opacity: .85; border-left: 2px dotted rgba(255,255,255,.6); border-right: 2px dotted rgba(255,255,255,.6);
        background: repeating-linear-gradient(45deg, rgba(168,40,106,.28) 0 6px, rgba(239,184,207,.55) 6px 12px); }
      .washi-lilac { background: repeating-linear-gradient(90deg, rgba(205,189,235,.7) 0 8px, rgba(255,249,251,.6) 8px 10px); }
      [data-theme='night'] .washi { opacity: .7; background: repeating-linear-gradient(45deg, rgba(185,162,242,.35) 0 6px, rgba(201,206,217,.25) 6px 12px); }
      .cutout { display: inline-flex; gap: 3px; vertical-align: middle; }
      .co { display: inline-grid; place-items: center; min-width: 30px; height: 36px; padding: 0 5px; font-family: 'Cormorant Garamond', serif; font-weight: 600; font-size: 28px; line-height: 1;
        border: 1px solid var(--line); box-shadow: 2px 2px 0 var(--shadow); clip-path: polygon(3% 6%, 97% 0, 100% 92%, 6% 100%); }
      .co-0 { background: var(--accent); color: var(--accent-contrast); }
      .co-1 { background: var(--window); color: var(--accent); font-style: italic; }
      .co-2 { background: var(--lilac); color: var(--text); }
      .co-3 { background: var(--titlebar); color: var(--text); font-family: 'Pixelify Sans', monospace; font-size: 24px; }
      [data-theme='night'] .co-2 { color: #EEF0F8; }
    `}</style>
  )
}
