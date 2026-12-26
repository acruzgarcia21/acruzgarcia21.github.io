import { cursedKnight } from '../../data/projects'
import './FeaturedProject.scss'

function FeaturedProject() {
  return (
    <section className="featured-project" aria-labelledby={cursedKnight.id}>
      <div className="featured-project__overview">
        <div>
          <h2 id={cursedKnight.id}>{cursedKnight.title}</h2>
          <p className="featured-project__meta">
            {cursedKnight.role} · {cursedKnight.technologies.join(' & ')}<br />
            {cursedKnight.status} {cursedKnight.version}
          </p>
        </div>
        <div className="featured-project__copy">
          <p>{cursedKnight.summary}</p>
          <p className="featured-project__meta">
            {cursedKnight.metrics.join(' · ')}
          </p>
          <div className="featured-project__sources">
            <a href={cursedKnight.url} aria-label={`View Project: ${cursedKnight.title}`}>View Project <span aria-hidden="true">→</span></a>
            <a href={cursedKnight.github} aria-label={`GitHub: ${cursedKnight.title}`}>
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeaturedProject
