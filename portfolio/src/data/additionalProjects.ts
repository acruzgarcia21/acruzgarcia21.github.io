export const additionalProjects = [
  {
    title: 'SFSU Marketplace',
    stack: 'Team lead · React, Node.js, Express, MySQL',
    description:
      'I led an eight-person team building a campus marketplace where students could search listings, upload photos and message sellers. I coordinated frontend and backend work, managed our GitHub workflow and deployed the app to AWS EC2 with NGINX and PM2.',
  },
  {
    title: 'GameSmith',
    stack: 'Team lead · React, FastAPI, SQLAlchemy, SQLite',
    description:
      'I led a team of three building an AI-assisted storytelling app. I connected the React editor to the FastAPI backend and linked each scene to its parent. Writers can return to an earlier scene, try a different action and keep both versions of the story.',
  },
  {
    title: 'Custom File System',
    stack: 'C · Linux',
    description:
      'I implemented reads and writes using logical block addresses, designed the volume control block and tracked which blocks were free. I integrated file and directory operations with a custom shell so users could navigate the file system and manage files.',
  },
] as const
