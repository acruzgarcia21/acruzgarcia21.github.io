# Portfolio context

Alejandro Cruz-Garcia is a Computer Science graduate and solo game developer
based in the San Francisco Bay Area. The portfolio presents gameplay programming
and software engineering work to hiring teams. Use real footage and concrete
engineering decisions to show what Alejandro built and how it works.

## Projects

- **[Cursed Knight](https://github.com/acruzgarcia21/Cursed-Knight)** is the
  flagship project and first solo release (v1.0.0). This Unity 6.6 and C#
  deck-building roguelike features branching maps and a corruption mechanic.
  Highlight ScriptableObject definitions, independent runtime card instances,
  coroutine combat sequencing, enemy AI, and JSON checkpoints with stable IDs.
- **Switch-It-Up** (SFSU Student Marketplace) involved leading eight people including Alejandro on a
  React, Express, and MySQL marketplace. Cover frontend and backend coordination,
  messaging, search, and deployment on EC2 with NGINX and PM2.
- **GameSmith** is an AI-assisted interactive storytelling app. Alejandro led
  a team of three and worked on architecture, FastAPI backend development,
  React integration, and persistent branching stories with SQLAlchemy and SQLite.
- **Custom File System** demonstrates C and Linux systems work through block
  addressing, directory and free-space management, file operations, and a shell.
- **Planned work** includes Overnight Delivery and Unreal Engine C++ projects.
  Keep these out of completed work.

## Architecture

Use React, TypeScript, Vite, SCSS, and ESLint in `portfolio/`. Vite builds
multiple HTML entries via `build.rolldownOptions.input` with base `/`.
The homepage uses `index.html` and `src/main.tsx`. Each dedicated project
uses `projects/<slug>/index.html` and a page-specific React entry under
`src/pages/`. Share Navbar and global SCSS. Use ordinary links, root-relative
assets and homepage fragments such as `/#work`. No SPA fallback is required.

Cursed Knight remains the flagship. ProjectLayout and typed records in
`src/data/projects.ts` support four dedicated case studies. Selected Projects
alternates screenshots and source excerpts with text on desktop and stacks
media first on mobile. Keep the seven detailed Cursed Knight sections on its
project page. Use only verified project media and links.

Keep component styles beside
their TSX, shared Sass in `src/styles/`, typed content in `src/data/`, shared
types in `src/types/`, and public media and resume files under `public/`.

Future GitHub Actions deployment should build from `portfolio/` and publish
the contents of `portfolio/dist/` to https://acruzgarcia21.github.io/.

## Visual direction and starting values

Use restrained typography, generous spacing, and dark neutral surfaces.
Let real screenshots and cinematic gameplay supply most of the color.
Keep navigation simple and interactions subtle, responsive, and accessible.
Avoid decorative glow, generic card grids, fake terminals, and filler copy.

| Setting | Value |
| --- | --- |
| Background / surface | `#111110` / `#191918` |
| Primary / secondary text | `#F5F3EC` / `#ABA9A3` |
| Border / hover accent | `#454542` / `#C7A4FF` |
| Body | Arial, Helvetica, sans-serif at 1.0625rem |
| Content | 90% wide, maximum 1420px |
| Spacing (xs, sm, md, lg, xl, 2xl, 3xl, 4xl) | 0.25, 0.5, 1, 1.5, 2, 3, 4, 6rem |
| Breakpoints (mobile, tablet, desktop, wide) | 480, 768, 1024, 1440px |
| Transitions (fast, default, slow) | 150, 250, 400ms |
