# Portfolio Architecture

> **Status:** Final Polish Complete on Restored Design

## 1. Layered Application Structure
`App.jsx` layers a quiet 2-depth HTML5 `<canvas>` starfield (`SpaceBackdrop.jsx`, `z-0`, `pointer-events-none`) behind the semantic scrollable portfolio (`relative z-10`).

```mermaid
flowchart TD
    App["src/App.jsx (relative overflow-x-clip bg-[#050608])"] --> Canvas["SpaceBackdrop.jsx (2-layer scroll-reactive starfield)"]
    App --> Content["Content Wrapper (relative z-10)"]

    Content --> Navbar["Navbar.jsx (IntersectionObserver activeSection + isMenuOpen)"]
    Content --> MainEl["<main>"]
    Content --> Footer["Footer.jsx"]

    MainEl --> Hero["Hero.jsx (vartika-hero-cutout.png + orbital rings)"]
    MainEl --> About["01 About.jsx"]
    MainEl --> Skills["02 Skills.jsx -> TechMarquee.jsx (2-row ticker)"]
    MainEl --> Experience["03 Experience.jsx (responsive centered timeline)"]
    MainEl --> Projects["04 Projects.jsx -> ProjectCard.jsx (illustrative diagram + expandable details)"]
    MainEl --> Education["05 Education.jsx (responsive centered academic timeline)"]
    MainEl --> Achievements["06 Achievements.jsx"]
    MainEl --> Contact["07 Contact.jsx (Copy Email + collapsible mailto form)"]
```

## 2. Key Technical Mechanics
- **Scroll Parallax (`SpaceBackdrop.jsx`):** Uses Framer Motion `useScroll().scrollY.get()` inside `requestAnimationFrame` with `wrapCoord()` across 2 layers (`0.16x` distant, `0.44x` foreground), producing smooth depth with zero React re-renders.
- **Active Navigation (`Navbar.jsx`):** Uses `IntersectionObserver` (`rootMargin: '-35% 0px -55% 0px'`) to highlight whichever section sits in view (`aria-current="location"`).
- **Responsive Timeline Centering (`Experience.jsx`, `Education.jsx`):** Places the vertical `border-l` on the list container and padding (`pl-6`/`pl-7 sm:pl-10`) on each item wrapper so `left-0 -translate-x-1/2` centers every dot precisely on the line at all widths.
