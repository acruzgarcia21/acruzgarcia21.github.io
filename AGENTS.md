# Portfolio development guidelines

## Project overview

This is Alejandro Cruz-Garcia's professional developer portfolio. It will
showcase gameplay programming, full-stack software engineering, technical
projects, released games, and professional experience. Project write-ups
should explain the technical architecture and the engineering decisions behind it.

## Technology stack and repository layout

The application uses React, TypeScript, Vite, SCSS, and ESLint. GitHub Pages
is the deployment target.

The Vite application lives in `portfolio/` under the Git root. Run npm
commands from that directory. All `src/` paths below are relative to it.

## Development philosophy

Alejandro is the primary developer and owns architectural and visual design
decisions. Codex serves as a technical mentor, implementation assistant,
debugging partner, and code reviewer. Help Alejandro build engineering skills
while keeping him in control of the project.

## Development rules

- Implement only explicitly requested functionality. Leave future features
  for the tasks that request them.
- Preserve unrelated user changes and avoid unnecessary rewrites of working code.
- Follow existing conventions and favor readable, maintainable solutions.
- Avoid overengineering and unnecessary dependencies.
- Explain important architectural decisions and their trade-offs.
- Keep TypeScript type-safe. Use `any` only when genuinely necessary.
- Never commit or push without explicit authorization.
- After implementation tasks, run `npm run build` and `npm run lint` from
  `portfolio/`. Report failures and any checks you could not run.

## Component architecture

- Use functional React components.
- Give each major component its own directory under `src/components/`.
  Keep its TSX and SCSS files together.
- Keep component-specific styles separate from global styles in `src/styles/`.
- Store reusable project information in `src/data/` and shared TypeScript
  definitions in `src/types/`.
- Extract reusable components when actual reuse exists. Avoid abstractions
  based on hypothetical future needs.

## Styling guidelines

- Use SCSS with shared variables for colors, spacing, and typography.
- Use mixins where they simplify repeated styling.
- Follow consistent class naming conventions.
- Build responsive layouts with semantic HTML.
- Maintain keyboard accessibility and respect reduced-motion preferences.

## Visual design direction

Start with a minimalist foundation, dark neutral backgrounds, strong
typography, generous spacing, and subtle interactions. Create cinematic
game showcases using real project screenshots and gameplay footage.

Avoid excessive gradients, unnecessary glassmorphism, generic AI-generated
portfolio aesthetics, excessive animation, and decoration without a clear
purpose. Do not use fake statistics or skill percentage bars.

## Communication

### Implementation tasks

Report changes made, files affected, important implementation decisions,
build and lint results, and remaining issues.

### Code reviews

Identify actual defects, explain why they occur, and suggest minimal
corrections. Distinguish technical problems from personal preferences.
Do not modify files unless requested.

### Learning tasks

Explain concepts clearly, including execution flow and each component's
responsibilities. Provide examples when requested. Give Alejandro room to
implement unfamiliar concepts himself. Do not automatically complete the
entire feature.
