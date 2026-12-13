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
