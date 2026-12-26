import GameplayShowcase from '../../components/GameplayShowcase/GameplayShowcase'
import ProjectLayout from '../../components/ProjectLayout/ProjectLayout'
import TechnicalBreakdown from '../../components/TechnicalBreakdown/TechnicalBreakdown'
import { cursedKnightBreakdown } from '../../data/cursedKnightBreakdown'
import { cursedKnight } from '../../data/projects'

function CursedKnight() {
  return (
    <ProjectLayout project={cursedKnight} returnId="work">
      <GameplayShowcase />
      <h2>Project overview</h2>
      {cursedKnight.description.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <TechnicalBreakdown sections={cursedKnightBreakdown} />
      <h2>Engineering challenges</h2>
      <p>
        A summoner can add an enemy while another is fading out. If I used the live
        roster as the turn order, a new enemy could act before the player had a
        chance to read its intent. I take a snapshot at the start of the turn and
        check each actor against the live roster before it moves. That costs a list
        copy, but keeps turn order predictable even when the roster changes.
      </p>
      <p>
        Checkpoints presented a different problem. A saved definition ID tells me
        which sword to rebuild, but the same ID can appear five times. I save a
        separate upgrade flag with every deck entry. This preserves the differences
        between copies without assigning each one a permanent ID.
      </p>
      <h2>Development reflection</h2>
      <p>
        The question I kept coming back to was how long a piece of state needs
        to live. A sword’s definition belongs to the game, its upgrade belongs to
        the run, and its position in the hand belongs to one fight. Those boundaries
        helped me decide what to share, what to rebuild and what to save.
      </p>
    </ProjectLayout>
  )
}

export default CursedKnight
