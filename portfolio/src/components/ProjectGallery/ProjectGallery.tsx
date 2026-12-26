import { useRef, useState } from 'react'
import type { ProjectScreenshot } from '../../types/project'
import './ProjectGallery.scss'

interface GalleryProps {
  label: string
  images: ProjectScreenshot[]
}

function ProjectGallery({ label, images }: GalleryProps) {
  const track = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)

  function move(step: number) {
    const element = track.current
    if (!element) return
    const next = (index + step + images.length) % images.length
    element.scrollTo({ left: next * element.clientWidth })
  }

  return (
    <figure className="project-media project-gallery" aria-label={label}>
      <div
        className="project-gallery__track"
        ref={track}
        tabIndex={0}
        role="group"
        aria-label={label}
        onScroll={({ currentTarget }) => {
          const position = Math.round(currentTarget.scrollLeft / currentTarget.clientWidth)
          if (images[position]) setIndex(position)
        }}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault()
            move(event.key === 'ArrowLeft' ? -1 : 1)
          }
        }}
      >
        {images.map((image, position) => (
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            aria-hidden={position !== index}
            loading="lazy"
            fetchPriority={position === index ? 'auto' : 'low'}
          />
        ))}
      </div>
      <figcaption>
        <span aria-live="polite" aria-atomic="true">
          {index + 1} / {images.length} · {images[index].caption}
          <span className="visually-hidden">. {images[index].alt}</span>
        </span>
        <button type="button" aria-label="Previous screenshot" onClick={() => move(-1)}>←</button>
        <button type="button" aria-label="Next screenshot" onClick={() => move(1)}>→</button>
      </figcaption>
    </figure>
  )
}

export default ProjectGallery
