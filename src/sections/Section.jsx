// Shared outer wrapper so every section window sits on the same grid.
export default function Section({ children, narrow }) {
  return (
    <div className={`sec-wrap ${narrow ? 'narrow' : ''}`}>
      {children}
      <style>{`
        .sec-wrap { position: relative; max-width: 1080px; margin: 0 auto; padding: 24px 16px; }
        .sec-wrap.narrow { max-width: 860px; }
        .sec-h { font-family: 'Cormorant Garamond', serif; font-weight: 500; font-size: clamp(32px, 4.4vw, 48px); line-height: 1.05; margin-bottom: 8px; }
        .sec-h em { font-style: italic; color: var(--accent); }
        .sec-lede { color: var(--muted); margin-bottom: 24px; max-width: 60ch; }
        @media (max-width: 860px) { .sec-wrap { padding: 16px 12px; } }
      `}</style>
    </div>
  )
}
