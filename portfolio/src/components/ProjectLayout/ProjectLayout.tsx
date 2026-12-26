import type { ReactNode } from 'react'
import type { Project } from '../../types/project'
import Footer from '../Footer/Footer'
import Navbar from '../Navbar/Navbar'
import './ProjectLayout.scss'

interface ProjectLayoutProps {
  project: Project
  returnId?: string
  children?: ReactNode
}

function ProjectLayout({ project, returnId = project.id, children }: ProjectLayoutProps) {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="project-layout">
        <a href={`/#${returnId}`}>← Back to projects</a>
        <header>
          <h1>{project.title}</h1>
          {project.subtitle && <p>{project.subtitle}</p>}
          <p>
            {project.role}
            {project.teamSize !== undefined && ` · Team of ${project.teamSize}`}
            {' · '}{project.technologies.join(' · ')}
          </p>
          <p>{project.status} {project.version}</p>
          {project.metrics?.length ? <p>{project.metrics.join(' · ')}</p> : null}
          {(project.github || project.live) && (
            <div className="project-layout__links">
              {project.github && <a href={project.github}>View source on GitHub ↗</a>}
              {project.live && <a href={project.live.url}>{project.live.label} ↗</a>}
            </div>
          )}
        </header>
        {children}
        <a href={`/#${returnId}`}>← Back to projects</a>
      </main>
      <Footer />
    </>
  )
}

export default ProjectLayout
