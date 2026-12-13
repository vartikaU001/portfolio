# Portfolio Architecture

> **Status:** Dense Scroll-Reactive Starfield Canvas Complete

## 1. Layered Application Structure
`App.jsx` layers a single high-performance HTML5 `<canvas>` starfield (`SpaceBackdrop.jsx`, `z-0`, `pointer-events-none`) behind all scrollable portfolio sections (`relative z-10`).

```mermaid
flowchart TD
    App["src/App.jsx (relative overflow-x-clip bg-[#050608])"] --> Canvas["SpaceBackdrop.jsx (<canvas> + useScroll().scrollY)"]
    App --> Content["Content Wrapper (relative z-10)"]

    Canvas --> L0["Distant Stars (62%, 0.16x scrollY)"]
    Canvas --> L1["Midground Stars (28%, 0.44x scrollY + -0.045x X drift)"]
    Canvas --> L2["Foreground Glowing Stars (10%, 0.88x scrollY + +0.06x X drift)"]

    Content --> Sections["Navbar + Hero -> JavaWorkspace -> About -> Skills -> Experience -> Projects -> Education -> Achievements -> Contact + Footer"]
```

## 2. How Continuous Full-Page Parallax Works
1. `SpaceBackdrop` computes star positions once per viewport size using a deterministic Mulberry32 PRNG (`createSeededRandom`).
2. Inside `requestAnimationFrame`, `scrollY.get()` reads the current document scroll offset from Framer Motion without triggering React re-renders.
3. Each star shifts by `scrollY * star.scrollYFactor` (plus subtle ambient drift) and wraps seamlessly across `[0, width]` and `[0, height]` via `wrapCoord()`, guaranteeing seamless coverage across the entire portfolio height.

## Recruiter Redesign — Stage 1 Background Architecture
- Lowered star count (`95–220` total) and slowed parallax speeds (`0.14x`, `0.34x`, `0.62x`) on `#0a0c0f` canvas so scrolling creates calm depth without competing with typography or diagrams.
