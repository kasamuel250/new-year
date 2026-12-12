import { Music, Pause, Volume2, VolumeX } from 'lucide-react'
import { useMusic } from '../context/MusicContext.jsx'

export default function MusicDock({ entered }) {
  const { playing, muted, volume, toggle, setMuted, setVolume } = useMusic()

  if (!entered) return null

  return (
    <aside
      className={`music-dock ${playing ? 'is-playing' : ''}`}
      aria-label="Christmas music player"
    >
      <button
        type="button"
        className="music-toggle"
        onClick={toggle}
        aria-label={playing ? 'Pause Christmas music' : 'Play Christmas music'}
      >
        {playing ? (
          <Pause size={18} strokeWidth={1.6} aria-hidden="true" />
        ) : (
          <Music size={18} strokeWidth={1.6} aria-hidden="true" />
        )}
      </button>

      <div className="music-info">
        <span className="music-title">Our Christmas Melody</span>
        <span className="music-state">
          <span className="music-eq" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          {playing ? (muted ? 'Muted' : 'Now playing') : 'Tap to play'}
        </span>
      </div>

      <div className="music-volume">
        <button
          type="button"
          className="music-mute"
          onClick={() => setMuted(!muted)}
          aria-label={muted ? 'Unmute music' : 'Mute music'}
          aria-pressed={muted}
        >
          {muted ? (
            <VolumeX size={17} strokeWidth={1.6} aria-hidden="true" />
          ) : (
            <Volume2 size={17} strokeWidth={1.6} aria-hidden="true" />
          )}
        </button>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(event) => {
            setMuted(false)
            setVolume(Number(event.target.value))
          }}
          aria-label="Music volume"
        />
      </div>
    </aside>
  )
}
