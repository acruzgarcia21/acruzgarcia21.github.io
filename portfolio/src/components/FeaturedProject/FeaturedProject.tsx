import { cursedKnightBreakdown } from '../../data/cursedKnightBreakdown'
import './FeaturedProject.scss'

function FeaturedProject() {
  return (
    <section className="featured-project" aria-labelledby="cursed-knight">
      <div className="featured-project__overview">
        <div>
          <h2 id="cursed-knight">Cursed Knight</h2>
          <p className="featured-project__meta">
            Solo developer · Unity 6.6 &amp; C#<br />
            Released v1.0.0
          </p>
        </div>
        <div className="featured-project__copy">
          <p>
            Cursed Knight is my first independently released game, a dark fantasy
            deck-building roguelike. Players build a deck, choose a path through
            branching maps and fight their way through three acts.
          </p>
          <p>
            A single card can give you enough Energy to finish a fight. The cost
            is Corruption, which can leave you guessing how much damage the next
            enemy will deal.
          </p>
          <p>
            I built the combat systems, enemy AI, interface, progression and
            checkpoint recovery in Unity and C#.
          </p>
          <p className="featured-project__meta">
            50 playable cards · 20 enemies · 15 relics · 3 acts
          </p>
          <div className="featured-project__sources">
            <a href="/projects/cursed-knight/">View Project <span aria-hidden="true">→</span></a>
            <a href="https://github.com/acruzgarcia21/Cursed-Knight">
              View source on GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>

      <h3>Technical Breakdown</h3>
      {cursedKnightBreakdown.map(({ id, title, paragraphs, sources }, index) => (
        <details key={id}>
          <summary>
            <span className="featured-project__number" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span>{title}</span>
          </summary>
          <div className="featured-project__copy featured-project__breakdown">
            {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            <div className="featured-project__sources">
              {sources.map(({ label, url }) => (
                <a key={url} href={url}>
                  {label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </details>
      ))}
    </section>
  )
}

export default FeaturedProject
