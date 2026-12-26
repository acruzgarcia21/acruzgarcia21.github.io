import { useRef, useState, useSyncExternalStore } from 'react'
import { gameplayClips } from '../../data/gameplayClips'
import { cursedKnight } from '../../data/projects'
import './GameplayShowcase.scss'

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')

function subscribeToMotion(onChange: () => void) {
  motionPreference.addEventListener('change', onChange)
  return () => motionPreference.removeEventListener('change', onChange)
}

function GameplayShowcase() {
  const reducedMotion = useSyncExternalStore(subscribeToMotion, () => motionPreference.matches)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)
  const clip = gameplayClips[index]
  const count = gameplayClips.length

  async function togglePlayback() {
    const video = videoRef.current
    if (!video) return

    if (!video.paused) {
      video.pause()
      return
    }

    setError(false)
    try {
      await video.play()
    } catch {
      if (video === videoRef.current && video.paused) setError(true)
    }
  }

  function changeClip(direction: -1 | 1) {
    if (reducedMotion) setPlaying(false)
    setError(false)
    setIndex(current => (current + direction + count) % count)
  }

  return (
    <figure className="showcase" id="work">
      <video
        key={clip.src}
        ref={videoRef}
        src={clip.src}
        poster={clip.poster}
        aria-label={`${cursedKnight.title} gameplay, ${clip.title}`}
        aria-describedby="clip-description"
        muted
        loop={!reducedMotion}
        playsInline
        preload="none"
        autoPlay={playing}
        onClick={togglePlayback}
        onPlay={() => setPlaying(true)}
        onEnded={() => setPlaying(false)}
        onPause={() => setPlaying(false)}
        onError={() => {
          setPlaying(false)
          setError(true)
        }}
      />
      {error && <p role="alert">Unable to play this clip. Try another clip or reload the page.</p>}
      <figcaption className="showcase__bar">
        <button type="button" onClick={togglePlayback}>
          <span aria-hidden="true">{playing ? 'Ⅱ' : '▶'}</span>
          {playing ? 'Pause clip' : 'Play clip'}
        </button>
        <span className="showcase__title" aria-live="polite" aria-atomic="true">
          {cursedKnight.title} / {clip.title}
          <span id="clip-description" className="visually-hidden">. {clip.description}</span>
        </span>
        <div className="showcase__controls">
          <button type="button" aria-label="Previous clip" onClick={() => changeClip(-1)}>←</button>
          <span>{String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</span>
          <button type="button" aria-label="Next clip" onClick={() => changeClip(1)}>→</button>
        </div>
      </figcaption>
    </figure>
  )
}

export default GameplayShowcase
