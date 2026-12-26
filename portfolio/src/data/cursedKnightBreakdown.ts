import type { TechnicalSection } from '../types/technicalSection'

const release = 'https://github.com/acruzgarcia21/Cursed-Knight/blob/ffebfd43b8c76ebcdf955ad59118fb828160ffc1/Assets'
const scripts = `${release}/Scripts`

export const cursedKnightBreakdown: TechnicalSection[] = [
  {
    id: 'card-architecture',
    title: 'Card Architecture',
    paragraphs: [
      'The starting deck contains five copies of Rusty Sword. Upgrading one needs to leave the other four untouched.',
      'I use ScriptableObjects to define shared values like Energy cost, damage, targeting rules and upgraded stats. Each copy in the deck gets its own RuntimeCard instance with a reference to that definition and its own upgrade flag.',
      'I move those instances between piles during combat. A card created during a fight can stay out of the permanent deck. When I load a checkpoint, I rebuild one instance per saved entry, so two swords with the same definition ID can keep different upgrades.',
    ],
    sources: [
      { label: 'RuntimeCard.cs', url: `${scripts}/Data/Cards/RuntimeCard.cs#L3-L22` },
      { label: 'DeckManager.cs', url: `${scripts}/Combat/Cards/DeckManager.cs#L43-L135` },
      { label: 'CardUpgradeManager.cs', url: `${scripts}/Run/Cards/CardUpgradeManager.cs#L22-L31` },
    ],
  },
  {
    id: 'enemy-ai',
    title: 'Enemy AI & Decision Making',
    paragraphs: [
      'An enemy can plan to heal an injured ally and then lose that ally before its turn. I store the planned action so players can see the intent, then check whether the action is still possible before executing it.',
      'Some enemies follow fixed patterns. For others, I filter out ineligible actions before making a weighted random selection. If consecutive-use limits rule out every option, I relax only those limits. A summoner still needs an open slot and fewer than its desired number of living minions.',
      'I also use health thresholds to change boss behavior. When the Blighted Treant reaches 55 HP or less, its phase change replaces the list of actions it can choose from.',
    ],
    sources: [
      { label: 'Enemy.cs', url: `${scripts}/Enemies/Enemy.cs#L311-L424` },
      { label: 'EnemyManager.cs', url: `${scripts}/Enemies/EnemyManager.cs#L145-L180` },
      { label: 'The Blighted Treant.asset', url: `${release}/ScriptableObjects/Enemies/Act%202%20-%20Corrupted%20Wilds/The%20Blighted%20Treant.asset#L80-L90` },
    ],
  },
  {
    id: 'combat-resolution',
    title: 'Combat Resolution',
    paragraphs: [
      'A single card can hit several enemies, trigger a relic and draw more cards. I check whose turn it is, whether the target is valid and whether the player can afford the final Energy cost before spending it.',
      'After the card’s main effect, a shared coroutine resolves follow-up effects and status damage, moves the card to its destination and waits for pending enemy deaths. I block further plays and turn changes while that sequence runs.',
      'On the enemy turn, I apply damage when the attack animation reaches its impact point. I wait for movement to finish before the next hit and check that combat is still active before returning control to the player.',
    ],
    sources: [
      { label: 'CardPlayManager.cs', url: `${scripts}/Combat/Cards/CardPlayManager.cs#L51-L269` },
      { label: 'Enemy.cs', url: `${scripts}/Enemies/Enemy.cs#L106-L132` },
      { label: 'TurnManager.cs', url: `${scripts}/Combat/TurnManager.cs#L34-L143` },
    ],
  },
  {
    id: 'corruption',
    title: 'Corruption System',
    paragraphs: [
      'Dark Pact costs no Energy. It gives you two Energy and adds three Corruption. Some attacks grow stronger as Corruption rises, so there’s a reason to keep the meter high.',
      'I calculate a scaling attack’s damage before adding the Corruption it generates. At the limit, Curse Surge resets the meter and deals damage that Block can absorb. A temporary status then hides incoming attack damage and costs the player health when they play cards.',
      'I use the same Corruption Overflow trigger for relics. Corrupted Heart grants two Energy on overflow, giving players another reason to risk crossing the threshold.',
    ],
    sources: [
      { label: 'Player.cs', url: `${scripts}/Player/Player.cs#L297-L340` },
      { label: 'EnemyDisplay.cs', url: `${scripts}/UI/EnemyUI/EnemyDisplay.cs#L111-L166` },
      { label: 'Corrupted Heart.asset', url: `${release}/ScriptableObjects/Relics/Utility/Corrupted%20Heart.asset#L14-L31` },
    ],
  },
  {
    id: 'map-progression',
    title: 'Map Generation & Run Progression',
    paragraphs: [
      'I authored the connections between map nodes and randomized what happens along each route. That lets me vary the encounters while keeping control over which paths players can take.',
      'I process nodes in stage order and filter the weighted choices before rolling. I keep elites out of early stages, cap their total and use neighboring nodes to avoid consecutive rest sites.',
      'I track previous draws in a separate hash set for each encounter pool. When the player chooses a route, RunManager checks that the destination is connected and that a suitable enemy formation fits before committing the move.',
    ],
    sources: [
      { label: 'Map.cs', url: `${scripts}/Map/Map.cs#L93-L280` },
      { label: 'RunManager.cs', url: `${scripts}/Run/RunManager.cs#L310-L361` },
    ],
  },
  {
    id: 'save-recovery',
    title: 'Save Architecture & Recovery',
    paragraphs: [
      'A checkpoint can contain valid JSON and still reference a card the game no longer recognizes. I validate the saved IDs, player values and map state before restoring a run.',
      'I serialize health, Corruption, deck entries, relics and route progress. Stable IDs let me reconnect those records to game assets and rebuild individual cards with their upgrades. Temporary combat objects, hand positions and animation timers stay out of the save.',
      'I write changes to a temporary file and flush it before replacing the primary checkpoint. I keep a valid previous checkpoint as a backup. If the primary file is unreadable or fails validation, Continue tries that backup.',
    ],
    sources: [
      { label: 'SaveManager.cs', url: `${scripts}/Managers/SaveManager.cs#L129-L223` },
      { label: 'SaveManager.cs · validation', url: `${scripts}/Managers/SaveManager.cs#L340-L410` },
      { label: 'DeckManager.cs', url: `${scripts}/Combat/Cards/DeckManager.cs#L107-L136` },
    ],
  },
  {
    id: 'targeting',
    title: 'Targeting Mathematics & Object Pooling',
    paragraphs: [
      'When a player aims a card at an enemy, a dotted arrow follows the cursor. I use a quadratic Bézier curve for its shape. Stepping through the curve parameter at equal intervals can bunch the dots together near a bend.',
      'I sample the curve and keep a running total of the distances between samples. For each dot, I find the samples on either side of its desired distance and interpolate between their parameter values. That gives me more even spacing as the curve changes.',
      'I reserve space for the arrowhead and reuse a pool of dots. As the cursor moves, I update their positions and visibility without creating a new set of objects each frame.',
    ],
    sources: [
      { label: 'ArcRenderer.cs · spacing', url: `${scripts}/Utilities/ArcRenderer.cs#L58-L99` },
      { label: 'ArcRenderer.cs · curve and pool', url: `${scripts}/Utilities/ArcRenderer.cs#L113-L145` },
    ],
  },
]
