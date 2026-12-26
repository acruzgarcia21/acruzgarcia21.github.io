# Development progress

Tasks 01 and 02 are complete. The Vite starter UI was removed, the project
structure established, and repository guidelines recorded. Build and lint
passed during Task 01, before the current SCSS edits.

## Task 03 complete

- `portfolio/src/main.tsx` imports `./styles/global.scss` and renders `App`
  under StrictMode. The page contains a main element and a name heading.
- `_variables.scss` contains the design values. `_mixins.scss` defines
  container, flex layout, mobile, and tablet helpers.
- Replaced duplicate mixins in `global.scss` with a box-sizing and margin
  reset and body styles. Build and lint passed. Production CSS contains
  the expected background, text color, font family, and body size.

Alejandro confirmed the base styling in the browser. Build and lint passed
after adding responsive media, inherited link colors and control typography,
enabled button cursors, and visible keyboard focus. All rules appear in the
production CSS. Check them in the browser as the relevant elements are added.
Handle reduced motion in components that introduce motion.

## Asset preparation

Three Cursed Knight PNG posters, three WebM clips, and a DOCX resume are
in the corresponding public folders. Build and lint passed. All seven
files matched their production copies. UI integration is pending.

## Task 04 complete

The navbar uses native links and wraps on narrow screens. Build and lint
passed. Edge checks at 320, 375, 768, and 1440px found no horizontal overflow.
Tab order, visible focus, reduced motion, and the downloaded resume were verified.
Connect `#work`, `#about`, and `#contact` when their sections are built.

## Task 05 complete

The hero contains the page's single heading, role, and location. Build and
lint passed. Edge checks at eight widths from 320 to 1920px confirmed navbar
alignment, a single heading, and no horizontal overflow.

## Task 06 complete

The Work link targets the gameplay showcase. Edge tests verified all three
posters and videos, keyboard controls, wraparound, pause, and reduced-motion
behavior. No horizontal overflow at five widths from 320 to 1440px.
Build and lint passed.

## Task 07 complete

The Cursed Knight section includes a native disclosure for card upgrades
and combat sequencing, plus the supplied GitHub source link. Build and lint
passed. Edge verified keyboard toggling, link focus, and no horizontal
overflow at six widths from 320 to 1440px. No play URL has been supplied.

## Task 07.1 complete

The featured project now uses typed data for seven independent technical
disclosures. Verified all 19 source paths and line ranges against v1.0.0.
Build and lint passed. Edge checks covered keyboard focus, independent
expansion, reduced motion, alignment and overflow from 320 to 1920px.
The Work link, three gameplay clips, posters and playback controls passed.

## Task 08 complete

Other work presents three independently expandable projects from typed data.
Build and lint passed. Edge checks verified keyboard focus, independent
expansion, reduced motion and layout at seven widths from 320 to 1440px.
The Work link and all three gameplay clips passed regression checks.

## Tasks 07.2 and 07.3 complete

Approved the multi-page design. Vite 8.4.6 builds both `/` and
`/projects/cursed-knight/`. The project page is intentionally minimal.
The homepage still contains all seven technical sections and Other work.
App resolves incoming fragments after React mounts the homepage.

Build, TypeScript and lint passed. Edge verified direct access, reload,
back/forward, Work and return links, shared styling, resume and all three
clips on a static server with no SPA fallback. An unknown path returned
404 as expected. No browser errors on the two pages. About and Contact
targets remain pending Task 09. No deployment yet.

## Task 07.4 complete

The homepage and dedicated page share Cursed Knight data from
`src/data/projects.ts`. ProjectLayout owns navigation, the main landmark
and metadata. The page supplies the description as children.
Build, lint and static-server browser checks passed. Homepage screenshots
matched the baseline at 375px and 1440px. Verified optional field omission,
project navigation, all three clips and seven homepage disclosures.

## Tasks 07.5–07.7 and 08 complete

The homepage keeps the flagship gameplay and overview. The Cursed Knight
case study contains TechnicalBreakdown with all seven sections and 19 links.
Selected Projects replaces Other work. Each preview links to a dedicated
case study and repository. Switch-It-Up and GameSmith use real screenshots.
Custom File System shows the allocation loop from fsFreeSpace.c.

Build and lint passed. Edge checks on a static server covered all five pages,
navigation, refresh, six viewport widths, gameplay and disclosures. No
verified itch.io URL or terminal recording was available.

## Next step

Task 09 adds About, Contact and the footer.

## Project screenshot galleries

Switch-It-Up opens on the searchable listings grid, followed by item details,
seller messaging, sign-in, the dashboard and listing creation.
GameSmith opens on the prompt, followed by the workspace and scene choices.
Both pages and the homepage use ProjectGallery with native scroll snapping.
Build, lint and Edge checks passed, including keyboard controls and scrolling
at 320px and 1440px. Physical touch input still needs a manual check.

## Task 09 ? About, contact and footer

Added the homepage introduction, education, experience and technical skills.
The shared footer includes contact links and the existing DOCX download.
Build and lint passed. Edge checks on the static build covered navigation
from all five pages and horizontal overflow from 320px to 1440px.
Both homepage downloads matched the original file. Contact destinations
match the r?sum?. Live external link checks remain in Task 12.

## Task 10 ? Responsive design

Adjusted navigation targets, heading sizes, tablet preview columns and
media height limits. Kept the 1420px container cap and visible navigation.
Build and lint passed. Edge checked all five production pages at 17 widths
from 320px to 3440px with disclosures expanded. No horizontal page overflow.
Emulated touch checks covered gallery buttons and gameplay in portrait and
landscape. Physical phone verification remains outstanding.

## Task 11 - Accessibility, SEO and optimization

Added skip navigation, descriptive project links, gallery announcements,
gameplay descriptions and reduced-motion playback handling. Static HTML
now includes canonical URLs, social metadata and a shared SVG favicon.
The five preview JPEGs use the GitHub Pages origin. Update these URLs
if the site moves to a custom domain.

The original PNG and WebM files remain in portfolio/src/assets/originals.
Published WebP images and VP9 clips total 1.14 MB, down from 9.36 MB.
Gallery images remain lazy-loaded. The first gameplay poster is preloaded.

Build, lint, keyboard controls, gallery navigation, reduced motion, local
preview assets and the browser accessibility tree were checked in Edge.
Local mobile Lighthouse performance scores were 97 (home), 100 (Cursed
Knight), 94 (Switch-It-Up), 99 (GameSmith) and 100 (Custom File System).
All five scored 100 for accessibility, best practices and SEO. These lab
results do not replace manual screen reader checks or live deployment tests.

## Task 12 - GitHub Pages workflow

Prepared .github/workflows/pages.yml for pushes to main and manual runs.
Local lint and build passed with five HTML entry points and the resume.
GitHub deployment, live checks and the custom domain cutover are pending.
