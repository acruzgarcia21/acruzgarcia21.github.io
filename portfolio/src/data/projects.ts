import type { Project } from '../types/project'

export const cursedKnight = {
  id: 'cursed-knight',
  title: 'Cursed Knight',
  role: 'Solo developer',
  technologies: ['Unity 6.6', 'C#'],
  status: 'Released',
  version: 'v1.0.0',
  summary: 'My first solo release is a dark fantasy deck-building roguelike. I built the combat, enemy AI and checkpoint system around a branching three-act run. A single card can give you enough Energy to finish a fight, but the Corruption it adds can hide an enemy’s next attack damage.',
  description: [
    'Cursed Knight is my first independently released game, a dark fantasy deck-building roguelike. Players build a deck, choose a path through branching maps and fight their way through three acts.',
    'A single card can give you enough Energy to finish a fight. The cost is Corruption, which can leave you guessing how much damage the next enemy will deal.',
    'I built the combat systems, enemy AI, interface, progression and checkpoint recovery in Unity and C#.',
  ],
  metrics: ['50 playable cards', '20 enemies', '15 relics', '3 acts'],
  github: 'https://github.com/acruzgarcia21/Cursed-Knight',
  url: '/projects/cursed-knight/',
} satisfies Project

export const marketplace = {
  id: 'sfsu-marketplace',
  title: 'Switch-It-Up',
  subtitle: 'SFSU Student Marketplace',
  role: 'Team lead',
  teamSize: 8,
  status: 'Completed',
  technologies: ['React', 'Node.js', 'Express', 'MySQL', 'AWS EC2'],
  summary: 'I led an eight-person team building a campus marketplace. I worked on listing management and the messaging interface, then deployed the application on AWS EC2 with NGINX and PM2.',
  description: [
    'Students can search for a course textbook, check its condition and arrange a campus pickup with the seller. Our team built Switch-It-Up as a software engineering capstone at San Francisco State University.',
    'I led a team of eight, coordinated frontend and backend milestones and managed our GitHub workflow. My development work included protected routes, the dashboard, listing management and the messaging interface.',
  ],
  preview: {
    type: 'gallery',
    label: 'Switch-It-Up screenshots',
    images: [
      {
        src: '/images/switch-it-up-homepage.webp',
        caption: 'Browse listings',
        alt: 'Featured listings with marketplace search, category filters, price range and sorting',
      },
      {
        src: '/images/switch-it-up-item-details.webp',
        caption: 'Item details',
        alt: 'Speaker listing with pickup location, seller information and offer controls',
      },
      {
        src: '/images/switch-it-up-message-seller.webp',
        caption: 'Message seller',
        alt: 'Conversation window for a calculus study guide',
      },
      {
        src: '/images/switch-it-up-login.webp',
        caption: 'Sign in',
        alt: 'Switch-It-Up sign-in form for students with an SFSU email address',
      },
      {
        src: '/images/switch-it-up-dashboard.webp',
        caption: 'Dashboard',
        alt: 'Switch-It-Up dashboard showing student listings and messages',
      },
      {
        src: '/images/switch-it-up.webp',
        caption: 'Create listing',
        alt: 'Listing editor with photo uploads, course tag and pickup location fields',
      },
    ],
  },
  github: 'https://github.com/acruzgarcia21/SFSU-Marketplace',
  url: '/projects/sfsu-marketplace/',
} satisfies Project

export const gameSmith = {
  id: 'gamesmith',
  title: 'GameSmith',
  role: 'Team lead',
  teamSize: 3,
  status: 'Completed',
  technologies: ['React', 'Python', 'FastAPI', 'SQLAlchemy', 'SQLite'],
  summary: 'I led a three-person team building an AI-assisted storytelling tool. I connected the React editor to the Python backend so writers could revisit a scene, try a different action and keep both branches.',
  description: [
    'GameSmith turns an initial game idea into a concept, characters and playable scenes. A writer can follow a suggested choice or type an action in their own words.',
    'I led a team of three and worked on the backend architecture and React integration. The challenge was letting writers explore alternate paths without losing a scene they had already generated.',
  ],
  preview: {
    type: 'gallery',
    label: 'GameSmith screenshots',
    images: [
      {
        src: '/images/gamesmith-prompt.webp',
        caption: 'Initial prompt',
        alt: 'GameSmith prompt with a dark fantasy RPG idea and suggested starting points',
      },
      {
        src: '/images/gamesmith-workspace.webp',
        caption: 'Narrative workspace',
        alt: 'Story history, character notes and two possible actions in a pirate adventure',
      },
      {
        src: '/images/gamesmith.webp',
        caption: 'Scene choices',
        alt: 'Scene editor offering a choice between fighting a phantom and trading a memory',
      },
    ],
  },
  github: 'https://github.com/ezerenm/gamesmith',
  url: '/projects/gamesmith/',
} satisfies Project

export const fileSystem = {
  id: 'file-system',
  title: 'Custom File System',
  role: 'Systems programmer',
  status: 'Completed',
  technologies: ['C', 'Linux'],
  summary: 'I built file and directory operations on top of a virtual block device. I designed the volume control block, tracked free space and connected the file system to a custom shell.',
  description: [
    'A shell command names a file, but the underlying device reads and writes numbered blocks. I worked on the layer between those two views, using the provided logical block addressing interface in C.',
    'I designed the volume control block, managed free space and integrated file and directory operations with a custom shell on Linux.',
  ],
  preview: {
    type: 'code',
    filename: 'fsFreeSpace.c',
    excerpt: `nextBlock = fat[currentBlock];
// if we are at EOF, then set EOF
if (i == numBlocks - 1) {
    fat[currentBlock] = FAT_EOF;
}
currentBlock = nextBlock;`,
    url: 'https://github.com/acruzgarcia21/FileSystem/blob/c519c07d024620ed8a7154c2e3aece9da13610a6/fsFreeSpace.c#L120-L125',
  },
  github: 'https://github.com/acruzgarcia21/FileSystem',
  url: '/projects/file-system/',
} satisfies Project

export const selectedProjects: Project[] = [marketplace, gameSmith, fileSystem]

