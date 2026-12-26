import ProjectGallery from '../ProjectGallery/ProjectGallery'
import type { ProjectMedia as Media } from '../../types/project'
import './ProjectMedia.scss'

function ProjectMedia({ media }: { media: Media }) {
  if (media.type === 'code') {
    return (
      <figure className="project-media project-media--code">
        <figcaption>{media.filename} · Block allocation</figcaption>
        <pre><code>{media.excerpt}</code></pre>
      </figure>
    )
  }

  if (media.type === 'video') {
    return <video className="project-media" controls playsInline preload="none"
      src={media.src} poster={media.poster} aria-label={media.label} />
  }

  return <ProjectGallery label={media.label} images={media.images} />
}

export default ProjectMedia

