# Changelog

## [Phase 1] — 2026-12-13
### Added
- Initialized Vite + React + Tailwind CSS v4 project (`package.json`, `vite.config.js`, `.gitignore`).
- Added `index.html` with SEO metadata, Open Graph tags, and Google Fonts (`Space Grotesk`, `Inter`, `JetBrains Mono`).
- Created `public/favicon.svg` ("VU" monogram).
- Copied original photograph to `src/assets/vartika-profile.jpg` and original resume PDF to `public/Vartika_Upadhyay_Resume.pdf` (phone number kept strictly out of all website code/content).
- Configured Tailwind v4 `@theme` palette tokens (`#151719`, `#222629`, `#292D30`, `#D6A36A`, `#F0EEE9`, `#92969A`) and `.workspace-grid` in `src/index.css`.
- Created `src/main.jsx` and Phase 1 verification `src/App.jsx`.
- Created initial documentation suite inside `docs/`.

## [Phase 2] — 2026-12-13
### Added
- Created `src/data/profile.js`, `src/data/skills.js`, `src/data/experience.js`, `src/data/projects.js`, and `src/data/education.js` from verified resume data (excluding phone number from website code; including Linkify live demo URL and GitHub profile URL).
- Created reusable `src/components/common/SectionHeader.jsx` and `src/components/common/Reveal.jsx`.
### Changed
- Updated `src/App.jsx` to verify data modules and reusable primitives.
- Updated all 6 files in `docs/` for Phase 2.

## [Phases 3–7] — 2026-12-13
### Added
- Layout components: `src/components/layout/Navbar.jsx` and `src/components/layout/Footer.jsx`.
- Page sections: `Hero.jsx`, `About.jsx`, `Skills.jsx`, `Experience.jsx`, `ProjectCard.jsx`, `Projects.jsx`, `Education.jsx`, `Achievements.jsx`, and `Contact.jsx`.
### Changed
- Assembled full application layout in `src/App.jsx` inside semantic `<main>` landmarks.
- Completed full project documentation and interview preparation Q&A across all 6 files in `docs/`.
### Verified
- Executed `npm run build` and confirmed zero phone number occurrences in website source/docs.

## [Hero Portrait Redesign] — 2026-12-13
### Changed
- Redesigned `src/components/sections/Hero.jsx` portrait from a rectangular card into a circular composition with `#D6A36A` outer ring, offset depth outline, soft radial glow, single `"Software Developer"` badge, and subtle hover/entrance animations.
- Updated `docs/FILE_BY_FILE_EXPLANATION.md`, `docs/INTERVIEW_PREPARATION.md`, and `docs/LEARNING_NOTES.md`.

## [Space / Developer Universe Refinement] — 2026-12-13
### Added
- Created `src/assets/vartika-profile-cutout.png` via exterior flood-fill + boundary alpha matting from the original portrait.
- Created `src/components/common/SpaceBackdrop.jsx` and CSS keyframes (`twinkle`, `drift`, `orbitSpin`) with `prefers-reduced-motion` support in `src/index.css`.
### Changed
- Updated `Hero.jsx` and `src/data/profile.js` to position Vartika as an **Aspiring Software Developer** with transparent cutout + amber orbital rings.
- Streamlined `About.jsx`, `Skills.jsx` (visual tech icon chips), `Experience.jsx` (current role visual distinction), `ProjectCard.jsx` (clickable 4-node architecture flow diagram), `Education.jsx` (vertical academic timeline, no cards), and `Achievements.jsx` (editorial hairline list, no cards).
- Synced `docs/PROJECT_GUIDE.md`, `docs/FILE_BY_FILE_EXPLANATION.md`, `docs/ARCHITECTURE.md`, and `docs/LEARNING_NOTES.md`.

## [Developer Galaxy — Stage 1] — 2026-12-13
### Added
- Created local Git baseline commit (`3bb93cb`) preserving working portfolio before redesign.
- Added `src/assets/vartika-hero-cutout.png` from newly attached transparent portrait.
- Added `starDrift`, `floatGlyph`, and `shootingStar` keyframes + reduced-motion rules in `src/index.css`.
### Changed
- Upgraded `src/components/common/SpaceBackdrop.jsx` with parametric SVG orbital mesh (`MESH_RINGS`), multi-depth star layers (`FAR_STARS`, `MID_STARS`), occasional shooting stars, and subtle outer-margin developer/Java glyphs.
- Synced `docs/` files for Stage 1.

## [Stage 1 Starfield Refinement] — 2026-12-13
### Changed
- Replaced wireframe mesh, nebula clouds, and developer glyphs in `src/components/common/SpaceBackdrop.jsx` with a 3-layer scroll-linked parallax starfield (`useScroll` + `useTransform`), ~297 deterministic white stars (`box-shadow` + twinkling `<span>` nodes), slow drifting particles, and 1 rare shooting star.
- Streamlined `src/index.css` animations (`twinkle`, `drift`, `shootingStar`, `orbitSpin`) with `prefers-reduced-motion` support and lighter coordinate grid opacity.
- Updated `docs/` files to reflect the scroll-linked parallax starfield implementation.

## [Full-Page Parallax Galaxy Environment] — 2026-12-13
### Changed
- Upgraded `src/components/common/SpaceBackdrop.jsx` to a full-page (`absolute inset-0`) 4-layer scroll-reactive galaxy (`nebulaY`, `farY`, `midY`, `nearY`) with ~494 stars, navy/violet/indigo/amber nebula clouds, delicate orbital curves, cosmic dust, 4 diagonal shooting stars, and depth-layered developer glyphs (`Java`, `{ }`, `</>`, `() =>`, `;`).
- Updated `src/App.jsx` outer container (`overflow-x-clip bg-[#07090d]`) and `src/index.css` keyframes (`twinkle`, `drift`, `floatGlyph`, `shootingStar`).
- Synced `docs/` files.

## [Stage 1 Starfield Canvas Match] — 2026-12-13
### Changed
- Rebuilt `src/components/common/SpaceBackdrop.jsx` using an HTML5 `<canvas>` starfield matching the dense deep-black white-star video reference (`460–1,350` deterministic stars across 3 scroll-reactive parallax layers, subtle twinkling, glow halos on selected foreground stars, zero nebula/mesh/symbols).
- Updated `src/index.css` base canvas color (`#050608`) and removed unused nebula/shooting-star/glyph CSS rules.
- Updated `src/App.jsx` background color token to `#050608` and synced `docs/`.

## [Stage 2 — Hero Redesign] — 2026-12-13
### Changed
- Updated `src/components/sections/Hero.jsx` to render `src/assets/vartika-hero-cutout.png` inside layered orbital rings (tilted elliptical SVG orbit + counter-rotating circular tracks + subtle rim glow) alongside `"Aspiring Software Developer"` positioning and hover-lifted CTAs.
- Synced `docs/` files for Stage 2.

## [Stage 3 — Skills Marquee & Java Spotlight] — 2026-12-13
### Added
- Created `src/components/sections/TechMarquee.jsx` with seamless 2-row opposite-direction marquee, hover-pause, edge fade mask, reduced-motion static fallback, and shared `TechIcon` helper.
- Added `marqueeLeft` and `marqueeRight` keyframes + hover-pause rules to `src/index.css`.
### Changed
- Updated `src/data/skills.js` and `src/components/sections/Skills.jsx` with Java-first Core Stack layout below the marquee.
- Synced `docs/` files for Stage 3.

## [Stage 4 — Projects Showcase & Timelines] — 2026-12-13
### Changed
- Redesigned `src/components/sections/ProjectCard.jsx` and `src/data/projects.js` with compact summaries, clickable 3-stage illustrative architecture/workflow diagrams (`React Frontend -> Spring Boot APIs -> MySQL` and Linkify URL/analytics workflow), tech badges, and `<AnimatePresence>` expandable details.
- Polished `src/components/sections/Experience.jsx` and `src/components/sections/Education.jsx` timeline styling over the `#050608` starfield.
- Synced `docs/` files for Stage 4.

## [Stage 5 — Contact & Footer Redesign] — 2026-12-13
### Changed
- Redesigned `src/components/sections/Contact.jsx` around `"Let's build something together"` with prominent email CTA, Copy Email button, compact GitHub/LinkedIn buttons, and collapsible optional `mailto:` form (`showForm` + `<AnimatePresence>`).
- Polished `src/components/layout/Footer.jsx` with `motion-safe:animate-pulse` indicator, `Aspiring Software Developer` subtitle, quick nav shortcuts, and `© 2026 Vartika Upadhyay` line.
- Synced all `docs/` files and verified clean `npm run build`.

## [Recruiter Redesign — Stage 1] — 2026-12-13
### Changed
- Refined `src/components/common/SpaceBackdrop.jsx` to `95–220` subtle stars across slower 3-layer scroll parallax (`0.14x`, `0.34x`, `0.62x`) over `#0a0c0f`.
- Refined `src/index.css` design tokens (`--color-canvas`, `--color-surface`, `--color-card`, `--color-line`) and `body` line-height; updated `src/App.jsx` outer `bg-canvas`.
- Synced `docs/` files for Stage 1.

## [Recruiter Redesign — Stage 2] — 2026-12-13
### Added
- Created `src/components/sections/JavaWorkspace.jsx` (`Inside My Developer Workspace` IDE editor with `VartikaUpadhyay.java`, line numbers, syntax highlighting, illustrative Console Output / Structure toggle, and `"Why Java First"` summary).
### Changed
- Updated `src/data/profile.js` and `src/components/sections/Hero.jsx` with refined Aspiring Software Developer positioning and `Workspace` nav anchor.
- Wired `<JavaWorkspace />` into `src/App.jsx` and synced `docs/`.

## [Recruiter Redesign — Stage 3] — 2026-12-13
### Changed
- Refined `src/components/sections/JavaWorkspace.jsx` (Line 4 active-line highlight, explicit non-execution disclaimer in Console Preview, balanced right-column layout).
- Enhanced `src/components/sections/TechMarquee.jsx` icons (`JS`, `HTML`, `CSS`, `Java`, `React.js`).
- Redesigned `src/data/skills.js` and `src/components/sections/Skills.jsx` with `Java -> Spring Boot -> REST APIs -> MySQL` backend flow, `React.js + JavaScript` frontend panel, and semantic `<dl>` 5-category taxonomy.
- Synced `docs/` files for Stage 3.

## [Recruiter Redesign — Stage 3 Simplification] — 2026-12-13
### Changed
- Simplified `src/data/skills.js` and `src/components/sections/Skills.jsx` to showcase a minimal floating 2-row opposite-direction `TechMarquee` without extra flow panels, cards, or taxonomy lists.
- Refined `src/components/sections/TechMarquee.jsx` pill sizing (`px-5 py-3`), icon sizing (`h-5 w-5`), hover lift, and subtle `Java` highlight.
- Synced `docs/` files.

## [Recruiter Redesign — Stage 4] — 2026-12-13
### Changed
- Updated `src/data/projects.js` and `src/components/sections/ProjectCard.jsx` into compact recruiter showcases with illustrative architecture/workflow diagrams (`React Frontend -> Spring Boot Backend -> MySQL Database` + workload routing for SupportFlow; `Long URL -> Backend Processing -> Short URL -> Redirection` for Linkify), icon-paired tech badges, and expandable implementation details.
- Extended `TechIcon` in `src/components/sections/TechMarquee.jsx` for `JWT`, `WebSocket`, `Spring Security`, and `Chart.js`.
- Synced `docs/` files for Stage 4.
