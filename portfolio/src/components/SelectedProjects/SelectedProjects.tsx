import { selectedProjects } from '../../data/projects'
import ProjectPreview from '../ProjectPreview/ProjectPreview'
import './SelectedProjects.scss'

function SelectedProjects() {
  return (
    <section className="selected-projects" aria-labelledby="selected-projects">
      <h2 id="selected-projects">Selected Projects</h2>
      {selectedProjects.map(project => <ProjectPreview key={project.id} project={project} />)}
    </section>
  )
}

export default SelectedProjects
