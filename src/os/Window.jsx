import PixelIcon from './PixelIcon'

// Reusable window frame. Minimise / close are wired in the full build;
// in the preview they're shown as chrome.
export default function Window({ title, icon = 'heart', children, actions = true, className = '', bodyClass = '', style, id, labelledBy }) {
  return (
    <section className={`win ${className}`} style={style} id={id} aria-labelledby={labelledBy}>
      <header className="titlebar">
        <PixelIcon name={icon} size={18} />
        <h2 className="pixel" id={labelledBy} style={{ fontSize: 15, fontWeight: 400, flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{title}</h2>
        {actions && (
          <div style={{ display: 'flex', gap: 4 }} aria-hidden="true">
            <span className="chrome-btn pixel" style={{ fontSize: 14 }}>_</span>
            <span className="chrome-btn pixel" style={{ fontSize: 14 }}>□</span>
            <span className="chrome-btn pixel" style={{ fontSize: 14 }}>×</span>
          </div>
        )}
      </header>
      <div className={bodyClass}>{children}</div>
    </section>
  )
}
