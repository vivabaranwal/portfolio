// An original decorated compact camera, drawn in SVG + CSS, used as a photo frame.
export default function CameraFrame({ src, alt, objectPosition = '50% 50%', zoom = 1, fit = 'cover', width = 640, height = 480 }) {
  return (
    <figure className="cam">
      <div className="cam-body">
        <div className="cam-top" aria-hidden="true">
          <span className="cam-viewfinder" />
          <span className="cam-shutter" />
        </div>
        <div className="cam-row">
          <div className="cam-screen">
            <img src={src} alt={alt} width={width} height={height} loading="eager" decoding="async"
              style={{ objectFit: fit, objectPosition, transform: `scale(${zoom})`, transformOrigin: objectPosition }} />
            <span className="cam-rec pixel" aria-hidden="true">● REC</span>
          </div>
          <div className="cam-controls" aria-hidden="true">
            <span className="cam-dot" />
            <span className="cam-dpad"><i /></span>
            <span className="cam-dot small" />
            <span className="cam-dot small" />
          </div>
        </div>
      </div>
      {/* ribbon bow */}
      <svg className="cam-bow" viewBox="0 0 64 48" aria-hidden="true">
        <path d="M32 22 C20 6 4 6 6 18 C8 28 22 28 32 24 Z" fill="var(--titlebar)" stroke="var(--line)" strokeWidth="1.2" />
        <path d="M32 22 C44 6 60 6 58 18 C56 28 42 28 32 24 Z" fill="var(--titlebar)" stroke="var(--line)" strokeWidth="1.2" />
        <path d="M30 24 L22 46 L28 42 L31 47 L33 25 Z" fill="var(--titlebar)" stroke="var(--line)" strokeWidth="1.2" />
        <path d="M34 24 L42 46 L36 42 L33 47 L31 25 Z" fill="var(--titlebar)" stroke="var(--line)" strokeWidth="1.2" />
        <rect x="27.5" y="17" width="9" height="9" rx="3" fill="var(--accent)" stroke="var(--line)" strokeWidth="1.2" />
      </svg>
      {/* heart charm on a chain */}
      <svg className="cam-charm" viewBox="0 0 24 60" aria-hidden="true">
        <path d="M12 0 V34" stroke="var(--gold)" strokeWidth="1.4" strokeDasharray="2 2" />
        <path d="M12 56 C2 48 2 38 8 38 C10 38 12 40 12 42 C12 40 14 38 16 38 C22 38 22 48 12 56 Z" fill="var(--gold)" stroke="var(--line)" strokeWidth="1" />
      </svg>
      <style>{`
        .cam { position: relative; width: min(100%, 340px); margin: 0 auto; }
        .cam-body { position: relative; padding: 18px 16px 16px; border-radius: 22px; border: 1px solid var(--line);
          background: linear-gradient(160deg, #FBE3EE 0%, #F1C6D9 45%, #E9B3CB 100%);
          box-shadow: inset 2px 2px 0 rgba(255,255,255,.75), inset -3px -3px 0 rgba(168,40,106,.18), 6px 6px 0 var(--shadow); }
        [data-theme='night'] .cam-body { background: linear-gradient(160deg, #2A3366 0%, #182157 50%, #121A45 100%);
          border-color: var(--silver); box-shadow: inset 1px 1px 0 rgba(201,206,217,.5), inset -2px -2px 0 #05060B, 0 0 40px var(--glow); }
        .cam-top { position: absolute; top: -9px; right: 34px; display: flex; gap: 10px; }
        .cam-viewfinder { width: 30px; height: 12px; border-radius: 4px 4px 0 0; border: 1px solid var(--line); background: var(--silver); }
        .cam-shutter { width: 22px; height: 9px; margin-top: 3px; border-radius: 4px 4px 0 0; border: 1px solid var(--line); background: var(--accent); }
        .cam-row { display: flex; gap: 12px; align-items: stretch; }
        .cam-screen { position: relative; flex: 1; aspect-ratio: 4 / 3; overflow: hidden; border-radius: 6px; border: 2px solid var(--line);
          background: radial-gradient(120% 90% at 50% 20%, #FFF9FB 0%, #F8E8EF 60%, #EFB8CF 100%); }
        [data-theme='night'] .cam-screen { background: radial-gradient(120% 90% at 50% 20%, #2E2A6B 0%, #1A2459 60%, #0B1030 100%); border-color: var(--silver); }
        .cam-screen img { position: absolute; inset: 0; width: 100%; height: 100%; }
        .cam-rec { position: absolute; top: 6px; left: 8px; font-size: 14px; color: var(--accent); background: color-mix(in srgb, var(--window) 70%, transparent); padding: 0 4px; border-radius: 2px; }
        .cam-controls { width: 46px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; }
        .cam-dot { width: 14px; height: 14px; border-radius: 50%; border: 1px solid var(--line); background: var(--window); box-shadow: inset -1px -1px 0 var(--bevel-lo); }
        .cam-dot.small { width: 10px; height: 10px; }
        .cam-dpad { position: relative; width: 38px; height: 38px; border-radius: 50%; border: 1px solid var(--line);
          background: conic-gradient(from 45deg, var(--silver) 0 25%, var(--window) 0 50%, var(--silver) 0 75%, var(--window) 0); }
        .cam-dpad i { position: absolute; inset: 11px; border-radius: 50%; border: 1px solid var(--line); background: var(--titlebar); }
        .cam-bow { position: absolute; top: -26px; left: -18px; width: 72px; transform: rotate(-14deg); }
        .cam-charm { position: absolute; top: 34px; left: -16px; width: 22px; height: 56px; transform-origin: top center; animation: sway 5s ease-in-out infinite; }
        @keyframes sway { 0%,100% { transform: rotate(4deg); } 50% { transform: rotate(-4deg); } }
      `}</style>
    </figure>
  )
}
