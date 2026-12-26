import type { Project } from '../../types/project'
import ProjectMedia from '../ProjectMedia/ProjectMedia'
import './ProjectPreview.scss'

function ProjectPreview({ project }: { project: Project }) {
  return (
    <article className="project-preview" id={project.id}>
      {project.preview && <ProjectMedia media={project.preview} />}
      <div className="project-preview__copy">
        <h3>{project.title}</h3>
        {project.subtitle && <p>{project.subtitle}</p>}
        <p className="project-preview__meta">
          {project.role} · {project.technologies.join(' · ')}
        </p>
        <p>{project.summary}</p>
        <div className="project-preview__links">
          <a href={project.url} aria-label={`View Project: ${project.title}`}>View Project <span aria-hidden="true">→</span></a>
          {project.github && <a href={project.github} aria-label={`GitHub: ${project.title}`}>GitHub <span aria-hidden="true">↗</span></a>}
        </div>
      </div>
    </article>
  )
}

export default ProjectPreview
