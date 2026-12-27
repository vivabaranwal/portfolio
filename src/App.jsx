import { useEffect, useState } from 'react'
import { SoundContext, useSoundEngine } from './hooks/useSound'
import { ThemeContext, useThemeEngine } from './hooks/useTheme'
import BootScreen from './os/BootScreen'
import MenuBar from './os/MenuBar'
import Taskbar from './os/Taskbar'
import DesktopIcons from './os/DesktopIcons'
import NightSky from './os/NightSky'
import { StickerStyles } from './os/Stickers'
import Home from './sections/Home'

export default function App() {
  const sound = useSoundEngine()
  const themeApi = useThemeEngine(sound.play)
  const [active] = useState('home')

  useEffect(() => {
    const title = document.title
    const onVis = () => { document.title = document.hidden ? 'come back ♡' : title }
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  return (
    <SoundContext.Provider value={sound}>
      <ThemeContext.Provider value={themeApi}>
        <StickerStyles />
        <NightSky />
        <BootScreen />
        <a href="#home" className="skip pixel">Skip to content</a>
        <MenuBar active={active} />
        <DesktopIcons />
        <main className="desktop">
          <Home />
        </main>
        <Taskbar active={active} />
        <style>{`
          .desktop { position: relative; min-height: calc(100vh - 44px); padding-bottom: 96px;
            background-image: radial-gradient(var(--line-soft) 1px, transparent 1px); background-size: 24px 24px; }
          [data-theme='night'] .desktop { background-image: none; }
          .skip { position: absolute; left: -9999px; }
          .skip:focus { left: 8px; top: 8px; z-index: 200; background: var(--window); padding: 8px 12px; border: 1px solid var(--line); }
        `}</style>
      </ThemeContext.Provider>
    </SoundContext.Provider>
  )
}
