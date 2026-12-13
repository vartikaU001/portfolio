# Portfolio Architecture

> **Status:** Space / Developer Universe Refinement Complete

## 1. Layered Application Structure
The portfolio layers a fixed, non-interactive `SpaceBackdrop` (`z-0`) behind a scrollable semantic document (`z-10`), keeping starfield animations lightweight and separate from interactive content.

```mermaid
flowchart TD
    Index["index.html (#root)"] --> Main["src/main.jsx"]
    Main --> CSS["src/index.css (@theme + @keyframes twinkle/drift/orbitSpin)"]
    Main --> App["src/App.jsx"]

    App --> Backdrop["SpaceBackdrop.jsx (z-0, fixed, pointer-events-none)"]
    App --> Content["Content Wrapper (relative z-10)"]

    Content --> Navbar["Navbar.jsx (isMenuOpen state)"]
    Content --> MainEl["<main>"]
    Content --> Footer["Footer.jsx"]

    MainEl --> Hero["Hero.jsx (+ vartika-profile-cutout.png + orbital rings)"]
    MainEl --> About["01 About.jsx (concise bio + highlight strips)"]
    MainEl --> Skills["02 Skills.jsx (category cards + TechIcon chips)"]
    MainEl --> Experience["03 Experience.jsx (timeline, active 2Factor highlight)"]
    MainEl --> Projects["04 Projects.jsx -> ProjectCard.jsx (activeStep pipeline)"]
    MainEl --> Education["05 Education.jsx (vertical academic timeline)"]
    MainEl --> Achievements["06 Achievements.jsx (hairline editorial list)"]
    MainEl --> Contact["07 Contact.jsx (Copy Email + validated mailto:)"]
```

## 2. Interactive & Visual Mechanics

### Space Backdrop & Reduced Motion (`SpaceBackdrop.jsx` + `src/index.css`)
- Pure CSS GPU-friendly animations (`opacity`, `transform`) drive twinkling stars and slow drifting particles without running JavaScript animation loops on every frame.
- Both `@media (prefers-reduced-motion: reduce)` in CSS and `useReducedMotion()` in React disable animations cleanly for accessibility.

### Transparent Cutout & Orbital Portrait (`Hero.jsx`)
- `vartika-profile-cutout.png` is bundled via Vite ES import and displayed with a soft bottom CSS `mask-image` gradient so the blazer blends into `#151719` inside concentric rotating orbital tracks.

### Interactive Architecture Pipeline (`ProjectCard.jsx`)
- Clicking any of the 4 architecture nodes (`01`..`04`) updates `activeStep` state inside that `ProjectCard` instance and displays the step-specific explanation beneath the visual pipeline.

## 3. Privacy & Asset Rules
- Personal phone number exists **only** inside `public/Vartika_Upadhyay_Resume.pdf` and is excluded from all source code, data files, HTML metadata, and documentation.
