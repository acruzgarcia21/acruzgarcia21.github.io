import type { TechnicalSection } from '../../types/technicalSection'
import './TechnicalBreakdown.scss'

function TechnicalBreakdown({ sections }: { sections: TechnicalSection[] }) {
  return (
    <section className="technical-breakdown" aria-labelledby="technical-breakdown">
      <h2 id="technical-breakdown">Technical Breakdown</h2>
      {sections.map(({ id, title, paragraphs, sources }, index) => (
        <details key={id}>
          <summary>
            <span className="technical-breakdown__number" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span>{title}</span>
          </summary>
          <div className="technical-breakdown__copy technical-breakdown__breakdown">
            {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            <div className="technical-breakdown__sources">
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

export default TechnicalBreakdown
