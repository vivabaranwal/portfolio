import { useSound } from '../hooks/useSound'
import PixelIcon from './PixelIcon'

export default function SoundToggle() {
  const { muted, toggleMute, play } = useSound()
  return (
    <button type="button" className="chrome-btn" onClick={() => { toggleMute(); play('click') }}
      aria-pressed={!muted} aria-label={muted ? 'Turn sound on' : 'Mute sound'}
      style={{ width: 40, height: 36, borderRadius: 4 }}>
      <PixelIcon name={muted ? 'soundOff' : 'soundOn'} size={22} />
    </button>
  )
}
