import { additionalProjects } from '../../data/additionalProjects'
import './AdditionalProjects.scss'

function AdditionalProjects() {
  return (
    <section className="additional-projects" aria-labelledby="other-work">
      <h2 id="other-work">Other work</h2>
      <div>
        {additionalProjects.map(({ title, stack, description }) => (
          <details key={title}>
            <summary>{title}</summary>
            <p className="additional-projects__stack">{stack}</p>
            <p>{description}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export default AdditionalProjects
