# File-by-File Code Explanation

> **Current Coverage:** Phase 1 files (`package.json`, `vite.config.js`, `index.html`, `public/favicon.svg`, `src/index.css`, `src/main.jsx`, `src/App.jsx`, `.gitignore`).  
> Each new phase will add detailed walkthroughs for every newly created or modified file.

---

### `package.json`
- **Purpose:** Defines project identity, npm scripts, and external packages.
- **Responsibilities:** Tells Node/npm this is an ES module package (`"type": "module"`), exposes `dev`, `build`, and `preview` scripts, and tracks runtime `dependencies` vs build-time `devDependencies`.
- **Key Fields:**
  - `"dependencies"`: Packages shipped into the browser bundle (`react`, `react-dom`, `framer-motion`, `lucide-react`).
  - `"devDependencies"`: Tools used only during development and bundling (`vite`, `@vitejs/plugin-react`, `tailwindcss`, `@tailwindcss/vite`).
- **Possible Modifications:** Add a package via `npm install <name>`, or add a `lint` script later if ESLint is added.

---

### `vite.config.js`
- **Purpose:** Configures how Vite compiles and bundles the application.
- **Responsibilities:** Registers `@vitejs/plugin-react` (JSX & React Fast Refresh) and `@tailwindcss/vite` (Tailwind CSS v4 compilation).
- **Code Walkthrough:**
  - `defineConfig({ plugins: [react(), tailwindcss()] })` passes an array of Vite plugins; `defineConfig` provides editor autocomplete and validation.
- **Dependencies:** Imported automatically by Vite CLI (`vite`, `vite build`).

---

### `index.html`
- **Purpose:** The single HTML document served to the browser in a Single Page Application (SPA).
- **Responsibilities:** Sets page `<title>`, SEO `<meta name="description">`, Open Graph preview tags, loads Google Fonts (`Space Grotesk`, `Inter`, `JetBrains Mono`), mounts `<div id="root"></div>`, and loads `/src/main.jsx`.
- **Concepts Used:** Semantic HTML metadata, `scroll-smooth` class on `<html>` for smooth anchor scrolling, `type="module"` script loading.
- **Execution Flow:** Browser parses `index.html` -> fetches fonts & favicon -> downloads `/src/main.jsx` -> React renders UI inside `#root`.

---

### `public/favicon.svg`
- **Purpose:** Vector browser tab icon ("VU" monogram on `#151719` with `#D6A36A` accent border and dot).
- **Why SVG:** Scales crisply on high-DPI Retina displays with a tiny file size (< 1 KB).

---

### `src/index.css`
- **Purpose:** Global stylesheet, Tailwind CSS entry point, and design token definitions.
- **Code Walkthrough:**
  - `@import "tailwindcss";` loads Tailwind v4.
  - `@theme { ... }` defines custom color tokens (`--color-canvas: #151719`, `--color-surface: #222629`, `--color-card: #292d30`, `--color-accent: #d6a36a`, `--color-ink: #f0eee9`, `--color-muted: #92969a`, `--color-line: #32373b`) and font families (`--font-display`, `--font-sans`, `--font-mono`).
  - `@layer base` sets default page background, font family, `scroll-padding-top: 5rem` (prevents sticky navbar from covering section headings on anchor jumps), and accessible `:focus-visible` outlines.
  - `.workspace-grid` draws a subtle 48px architectural coordinate grid using two perpendicular CSS `linear-gradient` layers at 3.5% opacity.
- **Possible Modifications:** Adjust `--color-accent` or grid spacing in one place to update the entire app consistently.

---

### `src/main.jsx`
- **Purpose:** JavaScript entry point that boots React.
- **Code Walkthrough:**
  - `import './index.css';` ensures global styles are bundled.
  - `createRoot(document.getElementById('root')).render(...)` attaches React 19's concurrent root to `<div id="root">`.
  - `<StrictMode>` runs extra development-only checks (like detecting impure renders or missing cleanups) without affecting production builds.

---

### `src/App.jsx`
- **Purpose:** Top-level React component.
- **Current State (Phase 1):** Renders a minimal verification card using our palette tokens (`bg-canvas`, `bg-surface`, `text-accent`, `text-ink`, `text-muted`, `workspace-grid`) to verify Vite + Tailwind CSS v4 before building full sections in Phases 2–6.

---

### `.gitignore`
- **Purpose:** Prevents generated or environment-specific folders (`node_modules/`, `dist/`, `.env*`) from being committed to Git.

---

## Phase 2 Additions — Data Layer & Core UI Primitives

### `src/data/profile.js`
- **Purpose:** Stores verified personal intro, bio paragraphs, public links (`email`, `github`, `linkedin`), resume download path, and `NAV_LINKS`.
- **Privacy Note:** Intentionally excludes your phone number from all exported objects.
- **Concepts Used:** Named exports (`export const PROFILE`, `export const NAV_LINKS`), nested objects, arrays of strings/objects.

### `src/data/skills.js`
- **Purpose:** Groups technical skills into 5 domain categories (`Programming Languages`, `Frontend Development`, `Backend Development`, `Databases`, `Tools & Technologies`).
- **Why structured this way:** Components can map over `SKILL_CATEGORIES` instead of duplicating markup 5 times.

### `src/data/experience.js`
- **Purpose:** Holds chronological work history (`2Factor` and `Aloyt – The Technology Company`) with `period`, `current` boolean flag, `responsibilities` array, and `technologies` array.

### `src/data/projects.js`
- **Purpose:** Holds structured metadata for `SupportFlow` and `Linkify`, including `problem`, `overview`, `technologies`, `features`, `architectureFlow` (4-step pipeline), and verified `liveUrl` / `repoUrl` (`null` when unavailable).

### `src/data/education.js`
- **Purpose:** Exports `EDUCATION` (B.E. 9.61 CGPA, H.S.C. 73.50%, S.S.C. 73.50%) and `ACHIEVEMENTS` (Rotaract Editorial Director, Departmental Magazine, Multicon PPC Best Poster 2024).

### `src/components/common/SectionHeader.jsx`
- **Purpose:** Renders a consistent numbered editorial heading (`01 — About`, `02 — Skills`, etc.) across every section.
- **Code Walkthrough:**
  - Receives `{ number, eyebrow, title, description }` via **object destructuring** of React props.
  - Uses **conditional rendering** (`{description && (<p>...</p>)}`) so the paragraph only renders in the DOM if a description string is passed.
  - Uses `aria-hidden="true"` on the decorative horizontal hairline (`<span className="h-px w-8 bg-line" />`) so screen readers skip decorative lines.

### `src/components/common/Reveal.jsx`
- **Purpose:** Wraps any section or card in a subtle entrance animation (`opacity: 0 -> 1`, `y: 18 -> 0`) when it enters the viewport.
- **Code Walkthrough:**
  - Calls `useReducedMotion()` from `framer-motion`. If the user has enabled "Reduce motion" in their OS accessibility settings, it returns a plain `<div>` without animation.
  - `viewport={{ once: true, amount: 0.15 }}` animates once when at least 15% of the element becomes visible, preventing distracting re-triggers while scrolling back up.
  - Accepts `children` (React's built-in prop for nested JSX), `delay`, and `className` with default values (`delay = 0`, `className = ''`).

---

## Phases 3–6 Additions — Layout & Page Sections

### `src/components/layout/Navbar.jsx`
- **Purpose:** Sticky top header providing brand identity, section navigation, mobile drawer, and Download Resume button.
- **State & Hooks:**
  - `const [isMenuOpen, setIsMenuOpen] = useState(false);` tracks whether the mobile menu is expanded.
  - `useEffect` attaches a `keydown` listener on `window` only while `isMenuOpen` is `true`, closing the menu when `Escape` is pressed and cleaning up the listener on unmount/close (`return () => window.removeEventListener(...)`).
- **Accessibility:** Uses `aria-expanded={isMenuOpen}`, `aria-controls="mobile-navigation"`, and descriptive `aria-label` strings.

### `src/components/sections/Hero.jsx` (Stage 2 Redesign)
- **Purpose:** Creates an atmospheric focal introduction pairing your `"Aspiring Software Developer"` positioning with your newly attached transparent portrait (`src/assets/vartika-hero-cutout.png`).
- **Key Implementation Details:**
  - **Left Column (`lg:col-span-7`):** Displays the `"Aspiring Software Developer"` pill (`PROFILE.roleTitle`), greeting `"Hi, I'm"`, prominent `h1` name, `PROFILE.headline`, core technology summary (`Java · Spring Boot · React.js · MySQL · REST APIs`), three CTAs (`View Projects`, `Download Resume`, `Contact Me`), and verified `Mumbai, Maharashtra`, `GitHub`, and `LinkedIn` links (zero phone number).
  - **Right Column (`lg:col-span-5`):**
    1. Radial warm-amber backlight (`rgba(214, 163, 106, 0.18)`) separating your dark blazer cleanly from `#050608` deep space.
    2. Tilted elliptical SVG orbital ring (`transform="rotate(-18 200 205)"`) adding 3D depth behind the portrait.
    3. Two counter-rotating circular orbital rings (`orbit-spin-reverse` dashed outer ring + `orbit-spin` amber inner ring with a subtle satellite dot).
    4. `vartika-hero-cutout.png` inside a circular frame with `[mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)]` so the bottom blazer edge fades smoothly into space, plus `group-hover:scale-[1.03]`.
    5. Restrained `"B.E. CSE · 2026"` pill at the bottom rim.
  - **Accessibility:** `useReducedMotion()` disables entrance transitions and orbital spin classes when reduced motion is preferred.

### `src/components/sections/About.jsx`
- **Purpose:** Section `01` — presents your narrative bio (`PROFILE.about.map(...)`) alongside 3 focus cards (`Full-Stack Engineering`, `API Integration & Debugging`, `Database & Security Foundations`).
- **React Pattern:** `const Icon = area.icon;` stores the Lucide icon component from the local `FOCUS_AREAS` array into a capitalized variable so JSX can render `<Icon />`.

### `src/components/sections/Skills.jsx`
- **Purpose:** Section `02` — renders `SKILL_CATEGORIES` in a responsive 3-column grid (`sm:grid-cols-2 lg:grid-cols-3`).
- **Design Choice:** Uses crisp monospace skill badges instead of arbitrary percentage bars.

### `src/components/sections/Experience.jsx`
- **Purpose:** Section `03` — editorial vertical timeline (`border-l border-line pl-6 sm:pl-8`) rendering `EXPERIENCES` (`2Factor` and `Aloyt – The Technology Company`).
- **Details:** Uses `item.current` boolean to highlight your active role at `2Factor` with an accent timeline dot and `"Current"` pill.

### `src/components/sections/ProjectCard.jsx`
- **Purpose:** Reusable card displaying a featured project's problem, overview, tech stack, and interactive details.
- **State:** `const [activeTab, setActiveTab] = useState('features');` toggles between `'features'` (feature checklist) and `'architecture'` (4-step `architectureFlow` breakdown).
- **Conditional Links:** Renders the **Live Demo** button (`target="_blank" rel="noopener noreferrer"`) only when `project.liveUrl` is truthy (`Linkify` has `https://benevolent-macaron-aba714.netlify.app/`; `SupportFlow` has `null`).

### `src/components/sections/Projects.jsx`
- **Purpose:** Section `04` — renders `PROJECTS` in a 2-column grid (`lg:grid-cols-2`) plus a footer bar linking to your verified GitHub profile (`https://github.com/vartikaU001`).

### `src/components/sections/Education.jsx`
- **Purpose:** Section `05` — displays B.E. CSE (Cyber Security, 9.61 CGPA, 2026), H.S.C. (73.50%, 2022), and S.S.C. (73.50%, 2020) in a 3-column grid, highlighting your B.E. card with `border-accent/50`.

### `src/components/sections/Achievements.jsx`
- **Purpose:** Section `06` — displays your verified co-curricular leadership and honors (`ACHIEVEMENTS`).

### `src/components/sections/Contact.jsx`
- **Purpose:** Section `07` — provides direct email copy + verified LinkedIn/GitHub links on the left, and a validated `mailto:` email composer on the right.
- **Key Mechanics:**
  - `copied` state + `useEffect` `setTimeout` reset (`clearTimeout` on cleanup).
  - `formData` controlled inputs (`value={formData.name}`, `onChange={handleChange}`).
  - `validateForm()` checks non-empty name, email pattern `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`, and message length `>= 10`.
  - On valid submit, encodes `subject` and `body` via `encodeURIComponent` and assigns `window.location.href = mailtoUrl`, then displays `openedMailClient` informational status (never a fake backend success message).

### `src/components/layout/Footer.jsx`
- **Purpose:** Minimal footer with name, specialization, section links, verified external links (`mailto:`, GitHub, LinkedIn — zero phone number), and a back-to-top anchor (`#home`).

### `src/App.jsx`
- **Purpose:** Root layout component composing `Navbar`, `<main>` (all 8 sections in order), and `Footer` inside the `.workspace-grid` container.

---

## Space / Developer Universe Visual Refinement

### `src/components/common/SpaceBackdrop.jsx`
- **Purpose:** Renders a fixed, non-interactive (`pointer-events-none z-0`) space-inspired ambient layer behind the entire portfolio.
- **How it works:**
  - Two soft `radial-gradient` ambient glows provide gentle depth without neon colors.
  - An inline `<svg>` draws faint dashed & solid orbital arcs in `#32373B` and `#D6A36A`.
  - `STARS` (25 deterministic coordinate entries) render tiny `1.5px`–`2px` stars with staggered CSS `@keyframes twinkle` durations (`--twinkle-duration`, `--twinkle-delay` CSS custom properties).
  - `PARTICLES` render 5 slow-drifting micro-particles using `@keyframes drift` (`26s`–`34s`).
  - Checks `useReducedMotion()` and disables animations when the user prefers reduced motion.

### `src/assets/vartika-profile-cutout.png` & `src/components/sections/Hero.jsx`
- **How the Transparent Cutout Was Prepared:** Using a deterministic exterior flood-fill (starting from the top, left, and right studio edges—never the bottom-center shirt region) plus 3px boundary alpha feathering and background spill decontamination on `vartika-profile.jpg`. Every interior pixel of your face, hair, white shirt, and blazer remains authentic.
- **Display & Orbital Framing:**
  - Copy reflects `Aspiring Software Developer` (`PROFILE.roleTitle`) with concise greeting `"Hi, I'm Vartika Upadhyay"`.
  - Concentric orbital rings (`orbit-spin` and `orbit-spin-reverse`) + soft radial amber glow frame the cutout.
  - Tailwind arbitrary CSS mask `[mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)]` fades the lower jacket edge seamlessly into `#151719`.

### Visual Section Refinements
- **`About.jsx`:** Trimmed to 2 concise paragraphs + 4 visual highlight strips (`divide-y divide-line`) showing Full-Stack Focus, API Diagnostics, Backend Data, and Cyber Security track (`9.61 CGPA`).
- **`Skills.jsx`:** Compact category cards with inline SVG/Lucide tech icons inside hoverable chips (`TechIcon`), zero verbose descriptions.
- **`Experience.jsx`:** Visually distinguishes the active **2Factor** role with a glowing `#D6A36A` node (`ring-4 ring-accent/20`) and `"Current Role"` badge.
- **`ProjectCard.jsx`:** Displays a clickable 4-node visual Architecture Pipeline (`Monitor` -> `Shield` -> `Server` -> `Database`) with `activeStep` state, concise overview + feature bullets, tech chips, and Linkify's verified Live Demo link.
- **`Education.jsx`:** Replaced rectangular cards with a vertical editorial academic timeline (`<ol className="border-l border-line">`), highlighting `B.E. Computer Science Engineering (Cyber Security)` (`2026 | CGPA: 9.61`) above `HSC` and `SSC`.
- **`Achievements.jsx`:** Replaced rectangular cards with a hairline-divided editorial list (`divide-y divide-line border-y border-line`) with icons and category labels.

---

## Developer Galaxy Redesign — Stage 1 (Portrait Asset & Galaxy Backdrop)

### `src/assets/vartika-hero-cutout.png`
- **Purpose:** Clean `1024×1024` 32-bit ARGB transparent portrait copied directly from your newly provided image while preserving `vartika-profile.jpg` as backup.

### `src/index.css` (Stage 1 Additions)
- **Purpose:** Adds GPU-composited `@keyframes` for the Developer Galaxy backdrop while preserving exact palette variables.
- **Key Animations:**
  - `starDrift`: Translates starfield layers smoothly (`translate3d(-18px, -12px, 0)`) at differing speeds (`64s` vs `42s`) for subtle depth parallax.
  - `shootingStar`: Keeps streak invisible for 84% of a 15s–22s cycle (`opacity: 0`), then glides diagonally (`rotate(24deg)`) with a brief `opacity: 0.85` peak.
  - `floatGlyph`: Gently floats monospace developer glyphs (`21s`–`28s`).
  - All animation classes are disabled under `@media (prefers-reduced-motion: reduce)`.

### `src/components/common/SpaceBackdrop.jsx` (Stage 1 Upgrade)
- **Purpose:** Renders a fixed, non-interactive (`pointer-events-none z-0`) multi-layered cosmic backdrop behind `App.jsx`.
- **Layers:**
  1. Soft radial edge vignette (`rgba(10, 12, 14, 0.55)`) + subtle nebula glows.
  2. Parametric SVG orbital mesh (`MESH_RINGS`) generated with `Array.from({ length: 18 }, ...)` using `Math.cos` / `Math.sin` for curved architectural depth.
  3. Two depth starfield layers (`FAR_STARS` + `MID_STARS`) drifting at different speeds (`64s` and `42s`).
  4. Slow floating micro-particles (`PARTICLES`) and two staggered occasional `.shooting-star` streaks.
  5. Five subtle monospace glyphs (`{ }`, `</>`, `Java`, `;`, `() =>`) visible only on wide viewports (`hidden xl:block`) in outer margins at `6%–9%` opacity so readability is unaffected.

---

## Interactive Scrolling Starfield Update (`SpaceBackdrop.jsx` & `index.css`)

### `src/components/common/SpaceBackdrop.jsx`
- **Purpose:** Renders a deep black space starfield with ~297 tiny white stars across 3 scroll-linked parallax depth layers—without wireframe meshes, planets, bright nebula clouds, or floating text symbols.
- **How Scroll-Linked Parallax Works:**
  - Calls `const { scrollYProgress } = useScroll()` (Framer Motion), which tracks document scroll from `0` (top) to `1` (bottom) using a `MotionValue` outside React state—meaning scrolling triggers **zero React re-renders**.
  - Maps `scrollYProgress` into 3 separate vertical translations via `useTransform`:
    - `farY`: `'0vh'` → `'-40vh'` (slowest background stars)
    - `midY`: `'0vh'` → `'-95vh'` (moderate midground stars)
    - `nearY`: `'0vh'` → `'-155vh'` (fastest foreground stars)
  - Each `<motion.div>` layer spans `h-[260vh]`, so even at maximum scroll (`-155vh`), `105vh` remains visible—covering 100% of the viewport continuously from Hero through Contact.
- **Performance Optimization (`generateStarField`):**
  - Uses a deterministic Mulberry32 seeded PRNG (`createSeededRandom`) at module load to build 3 CSS `box-shadow` strings (`140` far + `85` mid + `40` near = `265` stars rendered inside just **3 DOM nodes**), paired with `32` individual twinkling `<span>` stars, `5` drifting micro-particles, and `1` rare `24s`-cycle shooting star.
- **Accessibility:** `useReducedMotion()` disables parallax transforms, twinkling, drifting, and shooting stars when reduced motion is preferred.

---

## Full-Page Parallax Galaxy Environment (`SpaceBackdrop.jsx`, `index.css`, `App.jsx`)

### `src/App.jsx` (Container Change)
- Changed root wrapper from `bg-canvas workspace-grid` to `overflow-x-clip bg-[#07090d] text-ink` so `SpaceBackdrop` spans the full document height (`absolute inset-0`) without breaking `Navbar`'s `position: sticky` (`overflow-x-clip` clips horizontal overflow without creating a scroll container).

### `src/components/common/SpaceBackdrop.jsx`
- **Full-Page Multi-Layer Parallax (`absolute inset-0`, NOT `position: fixed`):**
  - **Layer 0 (`nebulaY: 0% → +10%`):** Layered deep navy, violet, indigo, and subtle warm amber nebula clouds distributed from Hero down to Contact.
  - **Layer 1 (`farY: 0% → +14%`):** 260 distant crisp SVG stars + 3 delicate dashed/solid orbital arcs lagging slightly behind page scroll (`-top-[24%] h-[145%]`).
  - **Layer 2 (`midY: 0% → -15%`):** 140 medium stars + 42 CSS twinkling stars + mid-depth developer glyphs (`Java`, `() =>`) moving faster than distant stars.
  - **Layer 3 (`nearY: 0% → -30%`):** 52 brighter foreground stars with `<radialGradient>` white/amber glow halos + floating cosmic dust + 4 staggered diagonal shooting stars + foreground glyphs (`{ }`, `</>`, `;`).
- **Why this feels clearly noticeable on scroll:** Because the container scrolls 1:1 with the document, adding `+14%` to the background layer and `-30%` to the foreground layer creates ~44% of total document height in relative separation between far and near space layers while keeping every edge covered (`145%`, `142%`, `160%` layer heights).

---

## Dense Scroll-Reactive Starfield Canvas (`SpaceBackdrop.jsx` & `index.css`)

### `src/components/common/SpaceBackdrop.jsx`
- **Purpose:** Renders a realistic, dense deep-space starfield (`#050608`) matching your video reference using a single HTML5 `<canvas>` driven by Framer Motion's `useScroll` (`scrollY` MotionValue) and `requestAnimationFrame`.
- **Why Canvas + `scrollY` Wrapping Instead of Hundreds of SVG/DOM Nodes:**
  - Drawing `460`–`1,350` crisp stars (scaled dynamically to screen area) onto a single `<canvas>` avoids heavy DOM/SVG layout overhead and maintains smooth 60 FPS scrolling on both desktop and mobile.
  - Because each star's `x` and `y` position wraps seamlessly via `wrapCoord(value, span)` across viewport width/height, the starfield **never stops or ends early**, covering the full document height continuously from Hero to Contact while feeling like continuous travel through space.
- **3 Independent Scroll Parallax Layers (`createStarLayers`):**
  - **Distant Layer (`62%` of stars):** Tiny `0.45px–0.9px` stars (`scrollYFactor: 0.16`) moving slowly as you scroll.
  - **Midground Layer (`28%` of stars):** Medium `0.85px–1.4px` stars (`scrollYFactor: 0.44`, `scrollXFactor: -0.045`) moving moderately with slight horizontal parallax.
  - **Foreground Layer (`10%` of stars):** Brighter `1.25px–2.05px` stars with subtle white glow halos (`scrollYFactor: 0.88`, `scrollXFactor: 0.06`) moving noticeably faster past deeper layers.
- **Zero React Re-Renders & Reduced Motion:**
  - `scrollY.get()` reads Framer Motion's `MotionValue` directly inside `requestAnimationFrame` without triggering React state updates.
  - When `useReducedMotion()` is `true`, `SpaceBackdrop` renders a single static frame once on mount/resize without scroll parallax or twinkling loops.

---

## Stage 3 — Technology Marquee & Java-First Core Stack

### `src/data/skills.js`
- Exports `MARQUEE_ROW_ONE` (`Java`, `Spring Boot`, `REST APIs`, `MySQL`, `React.js`, `JavaScript`), `MARQUEE_ROW_TWO` (`HTML`, `CSS`, `Git`, `GitHub`, `Postman`), and `CORE_STACK` separating your primary language (`Java`), backend/data (`Spring Boot`, `REST APIs`, `MySQL`), frontend (`React.js`, `JavaScript`, `HTML`, `CSS`), and tooling (`Git`, `GitHub`, `Postman`).

### `src/components/sections/TechMarquee.jsx`
- **Purpose:** Renders a seamless two-row infinite technology marquee moving in opposite directions, plus exports the shared `TechIcon` SVG/Lucide component.
- **How the Seamless Loop Works:**
  - `MarqueeRow` duplicates items twice per half (`halfTrack = [...items, ...items]`) and renders two side-by-side tracks (`a` and `b`, with `aria-hidden="true"` on the duplicate `b` track so screen readers do not read every skill twice).
  - `@keyframes marqueeLeft` translates from `0` to `-50%` (the exact width of track `a`) and snaps invisibly back to `0` where track `b` looks identical.
  - `@keyframes marqueeRight` translates from `-50%` to `0` in reverse.
  - `.marquee-row:hover .marquee-track-left / -right` pauses animation smoothly (`animation-play-state: paused`).
  - `[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]` softly fades left and right edges.
  - When `useReducedMotion()` is true, `TechMarquee` renders a static wrapped list without duplicates.

### `src/components/sections/Skills.jsx`
- **Purpose:** Displays the `TechMarquee` above a compact 12-column `Java`-first Core Stack layout (`lg:col-span-5` spotlighting **Java** + Backend & Data, alongside `lg:col-span-7` Frontend Engineering and Workflow & API Tooling)—with zero synthetic proficiency percentages.

---

## Stage 4 — Projects Showcase & Timeline Refinements

### `src/data/projects.js`
- Added concise `summary`, `diagramLabel` (`"Illustrative Architecture"` / `"Illustrative Workflow"`), and 3-stage `diagramSteps` (`React Frontend` → `Spring Boot APIs` → `MySQL Database` for SupportFlow; `React + Axios` → `Spring Security` → `MySQL + JPA` for Linkify) while keeping all implemented `features` and Linkify's verified `liveUrl`.

### `src/components/sections/ProjectCard.jsx`
- **Compact Product Showcase:** Shows project index, title, subtitle, verified Live Demo button (Linkify only), concise 2-line summary, interactive 3-stage `ProjectIllustration`, and tech stack pills.
- **Expandable Implementation Details:** Uses `const [isExpanded, setIsExpanded] = useState(false)` with Framer Motion `<AnimatePresence>` to expand/collapse the Problem statement and full Implemented Features checklist on click—keeping cards compact and balanced on desktop.

### `src/components/sections/Experience.jsx` & `src/components/sections/Education.jsx`
- Polished translucent editorial timeline panels (`bg-surface/65` & `bg-surface/40` with `backdrop-blur-sm`) and `#050608`-bordered timeline nodes so the scrolling starfield shows cleanly around the timelines.

---

## Stage 5 — Contact Redesign & Compact Polished Footer

### `src/components/sections/Contact.jsx`
- **Purpose:** Section `07` — presents a strong `"Let's build something together"` CTA alongside verified email, GitHub, LinkedIn, and Mumbai location, plus an optional collapsible `mailto:` composer.
- **Key Mechanics:**
  - `showForm` state (`useState(false)`) keeps the section airy by default; clicking **Compose Message** reveals the form cleanly via `<AnimatePresence>`.
  - `validateForm()`, `handleCopyEmail()`, `useEffect` 2-second `"Copied"` reset timer, `encodeURIComponent` `mailto:` construction, and the honest `openedMailClient` notice remain intact—with zero fake success claims and zero phone numbers.

### `src/components/layout/Footer.jsx`
- **Purpose:** Compact footer featuring a subtle `motion-safe:animate-pulse` accent indicator, your name and `"Aspiring Software Developer"` title, quick navigation links, verified icon buttons, a back-to-top anchor, and `© 2026 Vartika Upadhyay. All rights reserved.`

---

## Recruiter Redesign — Stage 1: Quiet Scroll-Reactive Starfield & Visual Foundation

### `src/index.css` & `src/App.jsx`
- Updated `--color-canvas` to `#0a0c0f` (refined deep-space charcoal-black), `--color-surface` to `#16191e`, `--color-card` to `#1f2329`, and `--color-line` to `#2a2f36` for balanced dark contrast while preserving warm white text (`#f0eee9`) and warm amber accent (`#d6a36a`).
- Added `line-height: 1.6` to `body` for consistent readability across sections, and updated `App.jsx`'s root container to `bg-canvas` so canvas color stays synchronized with CSS design tokens.

### `src/components/common/SpaceBackdrop.jsx`
- **Reduced Visual Noise:** Lowered star density from `460–1,350` down to `95–220` quiet stars (`Math.round((width * height) / 7200)`) so text and cards stay dominant.
- **Refined Slow Scroll Parallax:** Three layers (`0.14x` distant, `0.34x` mid with `-0.025x` horizontal shift, `0.62x` foreground with `+0.035x` horizontal shift) plus very slow idle drift (`0.5–2.0px/s`) and soft twinkling on selected stars.

---

## Recruiter Redesign — Stage 2: Hero & Signature Java Workspace

### `src/data/profile.js` & `src/components/sections/Hero.jsx`
- Updated `PROFILE` with `shortGreeting` (`"Hi, I'm Vartika."`), `positioning`, `headline` (`"Building meaningful applications through clean code and thoughtful engineering."`), `supportingLine`, and added `{ label: 'Workspace', href: '#workspace' }` to `NAV_LINKS`.
- Refined `Hero.jsx` typography and layout so recruiters see your `ASPIRING SOFTWARE DEVELOPER` positioning, core technologies, primary CTAs, verified links, and transparent portrait (`vartika-hero-cutout.png`) immediately above the fold.

### `src/components/sections/JavaWorkspace.jsx`
- **Purpose:** Signature `"Inside My Developer Workspace"` section presenting your Java identity in a realistic IDE + Console Output layout.
- **How Syntax Highlighting Works:** Instead of embedding fragile HTML strings with `dangerouslySetInnerHTML`, `JAVA_LINES` stores structured `{ text, cls, cursor }` token arrays per line. React maps each line with an explicit line-number gutter (`index + 1`) and renders each token safely in JSX—making XSS impossible and keeping code readable.
- **Illustrative Terminal Output (`panelView` state):** Allows toggling between the illustrative `Output` console (`java VartikaUpadhyay // illustrative`) and `Structure` (explaining typed fields, OOP alignment with Spring Boot, and `buildSoftware()`), explicitly labeled as illustrative rather than claiming live JVM execution.

---

## Recruiter Redesign — Stage 3: JavaWorkspace Polish & Technology Stack Flow

### `src/components/sections/JavaWorkspace.jsx` (Refinements)
- Highlighted Line 4 (`String coreLanguage = "Java";`) with a left amber accent bar (`border-l-2 border-accent/80 bg-accent/[0.07]`) and status indicator (`Active: Ln 4 · Core Language`).
- Clarified the Console Preview header with `// Illustrative output preview (static UI, not live JVM execution)` so nothing implies live server execution.
- Tightened the right column (`lg:items-start` + 2-tile Backend Core / UI & Data summary strip) to eliminate unused vertical empty space.

### `src/data/skills.js`, `src/components/sections/TechMarquee.jsx`, & `src/components/sections/Skills.jsx`
- **Recognizable Icons (`TechIcon`):** Added crisp custom SVG marks for **Java**, **JavaScript (`JS`)**, **HTML**, **CSS**, and **React.js**, paired with Lucide icons for **Spring Boot**, **REST APIs**, **MySQL**, **Git**, **GitHub**, and **Postman**.
- **2-Row Marquee:** Seamless opposite-direction horizontal ticker with hover-pause and `prefers-reduced-motion` static fallback.
- **Java-First Stack Flow (`BACKEND_PIPELINE` + `FRONTEND_PAIR`):** Visually connects `Java → Spring Boot → REST APIs → MySQL` with responsive directional arrows (`ArrowRight` on desktop, `ArrowDown` on mobile) alongside `React.js + JavaScript`, plus a hairline-divided `<dl>` taxonomy covering all 5 required categories with zero fake percentages.

---

## Stage 3 Simplification — Floating 2-Row Technology Marquee (`Skills.jsx`, `TechMarquee.jsx`, `skills.js`)
- Removed the backend architecture flow, frontend interface panel, relationship diagrams, and 5-row `<dl>` taxonomy so the floating technology logos and names stand cleanly on their own.
- **`src/data/skills.js`:** Exports two non-overlapping arrays (`MARQUEE_ROW_ONE` with 6 core backend/JS technologies and `MARQUEE_ROW_TWO` with 5 frontend/tooling technologies) covering all 11 verified tools without cross-row duplication.
- **`src/components/sections/TechMarquee.jsx`:** Renders compact, floating pill chips directly over the space starfield with recognizable `TechIcon` emblems (`h-5 w-5`), subtle `#D6A36A` emphasis on `Java`, hover elevation, pause-on-hover, seamless `-50%` opposite-direction loops, and `useReducedMotion()` static fallback.
- **`src/components/sections/Skills.jsx`:** Cleanly composes `SectionHeader` (`02`) and `<TechMarquee />`.

---

## Recruiter Redesign — Stage 4: Compact Product Showcase (`ProjectCard.jsx` & `projects.js`)
- **`src/data/projects.js`:** Added explicit `Java` tech entries to both SupportFlow and Linkify, structured SupportFlow's `architectureNodes` as `React Frontend → Spring Boot Backend → MySQL Database` plus `workloadFlow` (`Sales / Support Request → Workload Limit Check → Balanced Assignment`), and Linkify's `architectureNodes` as `Long URL → Backend Processing → Short URL → Redirection`.
- **`src/components/sections/TechMarquee.jsx`:** Extended `TechIcon` with Lucide emblems for `Spring Security`, `JWT`, `WebSocket`, and `Chart.js` so project cards reuse the exact same icon system without duplication.
- **`src/components/sections/ProjectCard.jsx`:** Compact 2-column cards featuring `ProjectDiagram` (clearly badged `Illustrative`), 4 scannable highlights, icon-paired tech badges, Linkify's verified Live Demo link, and `<AnimatePresence>` expandable implementation details.
