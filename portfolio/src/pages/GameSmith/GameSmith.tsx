import ProjectLayout from '../../components/ProjectLayout/ProjectLayout'
import ProjectMedia from '../../components/ProjectMedia/ProjectMedia'
import { gameSmith } from '../../data/projects'

function GameSmith() {
  return (
    <ProjectLayout project={gameSmith}>
      <ProjectMedia media={gameSmith.preview} />
      <h2>Project overview</h2>
      {gameSmith.description.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <h2>Returning to a choice</h2>
      <p>
        A writer can fight the phantom, go back and offer a memory instead.
        Choosing the fight again should reopen the scene they already wrote.
        I linked each child scene to its parent and the choice that led to it.
      </p>
      <p>
        The FastAPI route checks for a matching child before asking for another
        scene. If the branch exists, the backend updates the selected choice and
        the project’s current scene in a single database commit. The alternate
        branch stays available.
      </p>
      <p><a href="https://github.com/ezerenm/gamesmith/blob/8af44591bb216bc4432257f1122a5c8397b9affe/backend/crud.py#L159-L191">Branch lookup and restoration ↗</a></p>
      <h2>Custom actions</h2>
      <p>
        The editor accepts a suggested choice or a custom action. The backend
        trims the text and checks for an existing choice without regard to case.
        That keeps an action typed with different capitalization on the same path.
      </p>
      <p><a href="https://github.com/ezerenm/gamesmith/blob/8af44591bb216bc4432257f1122a5c8397b9affe/backend/routers/scenes.py#L35-L111">Scene continuation route ↗</a></p>
    </ProjectLayout>
  )
}

export default GameSmith
