# Learning Notes & Journal

## Session 1 — Phase 1: Project Scaffolding, Assets & Design System

### What We Built
- Initialized a React + Vite project (`package.json`, `vite.config.js`, `.gitignore`).
- Created `index.html` with SEO metadata, Open Graph tags, Google Fonts, and `public/favicon.svg`.
- Copied your real photograph into `src/assets/vartika-profile.jpg` and your unmodified resume PDF into `public/Vartika_Upadhyay_Resume.pdf`.
- Configured Tailwind CSS v4 custom design tokens and base styles in `src/index.css`.
- Created `src/main.jsx` and a Phase 1 shell `src/App.jsx` to verify everything builds cleanly.

### Key Concepts Learned
1. **ES Modules (`"type": "module"`):** Modern JavaScript uses `import` and `export` statements instead of older `require()`.
2. **Design Tokens (`@theme`):** Defining colors (`#151719`, `#D6A36A`, etc.) once in CSS variables prevents magic hex codes from scattering across components.
3. **`public/` vs `src/assets/`:** Static predictable URLs go in `public/`; bundled/hashed images go in `src/assets/`.
4. **DOM Mounting (`createRoot`):** React takes control of a single `<div id="root">` inside `index.html` and dynamically renders components inside it.

### What to Revise Before Phase 2
- How `index.html` connects to `src/main.jsx` and `src/App.jsx`.
- Why `scroll-padding-top` and `:focus-visible` matter for usability and accessibility.
- How Tailwind v4 `@theme` variables map to utility classes (`--color-accent` -> `text-accent`, `bg-accent`).

### Questions You Should Be Able to Answer Independently
1. If you wanted to change the primary accent color across the whole site, which single line would you edit?
2. Why is your resume PDF placed in `public/` instead of `src/assets/`?
3. What happens in `npm run build` vs `npm run dev`?

---

## Session 2 — Phase 2: Data Layer & Core UI Primitives

### What We Built
- Created 5 structured data modules (`src/data/profile.js`, `skills.js`, `experience.js`, `projects.js`, `education.js`) strictly reflecting your verified resume and privacy rules.
- Built `SectionHeader.jsx` for consistent numbered section headings (`01`, `02`, etc.).
- Built `Reveal.jsx` for subtle, `prefers-reduced-motion`-aware scroll animations.
- Updated `src/App.jsx` to verify all data exports and common primitives compile cleanly.

### Key Concepts Learned
1. **Separation of Data & UI:** Storing structured objects/arrays in `src/data/` so components stay clean and reusable.
2. **React Props & Destructuring:** Passing `number`, `eyebrow`, `title`, and `description` into `SectionHeader({ number, eyebrow, title, description })`.
3. **Default Parameter Values:** `delay = 0, className = ''` prevents `undefined` errors when optional props are omitted.
4. **Conditional Rendering (`&&`):** Rendering optional elements like `description` only when present.
5. **Accessibility (`useReducedMotion`, `aria-hidden`):** Respecting user OS motion preferences and hiding purely decorative divider lines from screen readers.

### Questions You Should Be Able to Answer Independently
1. Why is `liveUrl` set to `null` on `SupportFlow` instead of `'#'`?
2. What does `viewport={{ once: true, amount: 0.15 }}` tell Framer Motion to do?
3. If a new skill category is added to `src/data/skills.js`, what happens in `App.jsx`?

---

## Sessions 3–7 — Complete Build & Verification

### What We Built
- **Phase 3:** `Navbar.jsx` (sticky bar, smooth scroll, `useState` + `Escape`-key `useEffect` mobile drawer, Download Resume CTA), `Hero.jsx` (real photo imported from `src/assets/`, View Projects / Download Resume / Contact Me buttons), and `About.jsx`.
- **Phase 4:** `Skills.jsx` (5 domain cards) and `Experience.jsx` (chronological timeline for 2Factor & Aloyt).
- **Phase 5:** `ProjectCard.jsx` & `Projects.jsx` (SupportFlow & Linkify with problem, overview, stack, interactive Features/Architecture Flow tabs, and Linkify's verified Live Demo link).
- **Phase 6:** `Education.jsx`, `Achievements.jsx`, `Contact.jsx` (Copy Email + validated `mailto:` form without fake success claims), `Footer.jsx`, and full `App.jsx` composition.
- **Phase 7:** Verified production build (`npm run build`), privacy audit (0 phone number matches in website code/docs), and complete documentation sync.

### Key Concepts Learned
1. **`useState` & Functional Updates:** `setIsMenuOpen((prev) => !prev)` safely flips boolean state based on the latest value.
2. **`useEffect` Cleanup:** Removing `keydown` event listeners and clearing `setTimeout` timers on cleanup.
3. **Controlled Form Inputs & Validation:** Storing form inputs in React state, validating before submit, and building safe `mailto:` URIs with `encodeURIComponent`.
4. **Per-Instance State Isolation:** Keeping `activeTab` inside `ProjectCard` so each project card toggles independently.

### Independent Review Exercise
Open `src/components/sections/Contact.jsx` and trace what happens line-by-line when a user enters an invalid email (`"abc"`) and clicks **Open Email App**. Then trace what happens when they fix it and click **Open Email App** again.

---

## Hero Portrait Redesign — Circular Frame & CSS Depth

### What Changed
- Replaced the rectangular `profile.jpg` card in `src/components/sections/Hero.jsx` with a circular portrait presentation.
- Added a `#D6A36A` outer ring, a subtle offset circular outline (`translate-x-3 translate-y-3`), a soft radial glow (`radial-gradient`), subtle Framer Motion entrance + CSS `group-hover` transitions, and a single `"Software Developer"` badge.

### CSS & Tailwind Concepts Learned
1. **`rounded-full` + Equal Dimensions (`h-64 w-64`):** `border-radius: 50%` only produces a true circle when width and height are equal.
2. **`object-cover` + `object-[50%_20%]`:** Ensures the portrait fills the circle without stretching while keeping the face centered.
3. **Tailwind `group` & `group-hover:`:** Placing `group` on the outer container lets hovering anywhere on the portrait simultaneously scale the image (`group-hover:scale-[1.03]`) and gently shift the background ring (`group-hover:translate-x-2`).
4. **`pointer-events-none` & `aria-hidden="true"`:** Keeps decorative glow and ring layers from blocking clicks or confusing screen readers.

---

## Space / Developer Universe Refinement Notes

### What Changed
- Added `SpaceBackdrop.jsx` and lightweight CSS animations (`twinkle`, `drift`, `orbitSpin`) with `prefers-reduced-motion` support.
- Prepared `src/assets/vartika-profile-cutout.png` (transparent PNG cutout of your original photo) and redesigned `Hero.jsx` around `"Aspiring Software Developer"` and orbital rings.
- Streamlined `About.jsx`, redesigned `Skills.jsx` with visual technology chips (`TechIcon`), refined `Experience.jsx`, added an interactive 4-node visual Architecture Flow inside `ProjectCard.jsx`, and replaced cards in `Education.jsx` and `Achievements.jsx` with a vertical academic timeline and hairline editorial list.

### Key Concepts Learned
1. **Deterministic Coordinates vs `Math.random()` in Render:** Storing fixed star coordinates in `STARS` prevents layout jumps or mismatched renders.
2. **CSS Custom Properties Inside Inline Styles (`--twinkle-duration`):** Passing per-star timing via CSS variables lets one reusable `.star-twinkle` CSS class animate 25 stars at different speeds.
3. **CSS `mask-image` Gradient Fade:** Softly blending the bottom edge of a transparent PNG cutout into a dark canvas without adding hard rectangular borders.
4. **GPU-Friendly Animations:** Animating `opacity` and `transform` (`translate3d`, `rotate`, `scale`) avoids expensive browser layout reflows.

---

## Developer Galaxy Redesign — Stage 1: Backup, Cutout Asset & Galaxy Backdrop

### What We Built
- Created a local Git baseline commit (`3bb93cb`) so you can safely inspect or revert any future change.
- Copied your newly attached transparent portrait into `src/assets/vartika-hero-cutout.png` (keeping `vartika-profile.jpg` preserved).
- Upgraded `src/index.css` and `src/components/common/SpaceBackdrop.jsx` with a parametric orbital mesh, 2-depth drifting starfields, floating particles, occasional shooting stars, and subtle outer-margin developer/Java glyphs.

---

## Starfield Refinement — Scroll-Linked 3-Layer Parallax

### What Changed
- Reworked `SpaceBackdrop.jsx` and `index.css` to replace static orbital meshes/glyphs with a deep black space sky filled with ~297 subtle white stars across 3 scroll-linked parallax depth layers (`farY`, `midY`, `nearY`), independent gentle twinkles, slow particles, and 1 rare shooting star.

### Concepts Learned
1. **Framer Motion `MotionValue` (`useScroll` + `useTransform`):** Animating scroll parallax directly on the DOM compositor without triggering React re-renders.
2. **Overscan Sizing (`h-[260vh]`):** Ensuring a parallax layer moving `-155vh` never runs out of stars before the bottom of the viewport (`260 - 155 = 105vh > 100vh`).
3. **Seeded PRNG (`Mulberry32`) + CSS `box-shadow`:** Rendering hundreds of deterministic responsive (`vw`/`vh`) stars inside 3 DOM elements.

---

## Full-Page Parallax Galaxy Upgrade

### What Changed
- Upgraded `SpaceBackdrop.jsx`, `index.css`, and `App.jsx`'s outer wrapper so the galaxy spans the full document height (`absolute inset-0`) with 4 distinct scroll-linked layers (`nebulaY`, `farY`, `midY`, `nearY`), ~494 stars (distant, medium, twinkling, and radial-glow foreground), deep navy/violet/indigo/amber nebulas, cosmic dust, 4 staggered diagonal shooting stars, and subtle depth-separated developer glyphs.

### Concepts Learned
1. **`overflow-x-clip` vs `overflow-hidden`:** Preserving `position: sticky` on `Navbar` while clipping horizontal overflow.
2. **SVG `<radialGradient>` Star Halos:** Giving foreground stars soft atmospheric glow inside a single scalable vector layer.
3. **Overscan Height Math:** Sizing `h-[145%]` / `h-[160%]` containers so `+14%` and `-30%` scroll transforms never reveal empty borders at either end of the page.

---

## Dense Starfield Reference Match (`SpaceBackdrop.jsx`)

### What Changed
- Replaced the nebula/orbital/glyph backdrop with a dense, deep-black (`#050608`) white-star canvas inspired directly by your second video reference.
- Implemented 3 independent parallax star layers (`0.16x`, `0.44x`, `0.88x` scroll speed + subtle horizontal drift on mid/foreground stars) with seamless coordinate wrapping across the entire scroll journey.

### Concepts Learned
1. **HTML5 `<canvas>` + `devicePixelRatio`:** Scaling `canvas.width = width * dpr` and `ctx.setTransform(dpr, ...)` keeps tiny `0.5px`–`2px` stars razor sharp on Retina screens.
2. **Modulo Coordinate Wrapping (`((v % span) + span) % span`):** Allows stars to wrap seamlessly around viewport boundaries regardless of document height.
3. **Reading `MotionValue.get()` inside `requestAnimationFrame`:** Connects Framer Motion's scroll tracker to a `<canvas>` draw loop with zero React re-renders.

---

## Stage 2 — Hero Section Redesign

### What We Built
- Switched `Hero.jsx` to import `src/assets/vartika-hero-cutout.png` (preserving `vartika-profile.jpg` as backup).
- Paired `"Aspiring Software Developer"` and `"Hi, I'm Vartika Upadhyay"` with a tilted elliptical SVG orbit, counter-rotating dashed and solid orbital rings, warm radial rim glow, and smooth bottom-edge gradient mask.

---

## Stage 3 — Skills Marquee & Java Spotlight

### What We Built
- Created `TechMarquee.jsx` with shared `TechIcon` emblems and two opposite-direction infinite marquee rows.
- Redesigned `Skills.jsx` and `src/data/skills.js` to spotlight **Java** as your core language alongside Backend & Data, Frontend Engineering, and Workflow & API Tooling—without artificial percentage bars.

---

## Stage 4 — Projects Showcase, Experience & Education

### What We Built
- Upgraded `ProjectCard.jsx` and `src/data/projects.js` into compact product showcases with clickable 3-stage illustrative architecture/workflow diagrams and `<AnimatePresence>` expandable implementation details.
- Refined `Experience.jsx` and `Education.jsx` timelines with subtle translucent surface depth (`backdrop-blur-sm`) and `#050608`-bordered timeline markers.

---

## Stage 5 — Contact Redesign, Footer & Final Verification

### What We Built
- Redesigned `Contact.jsx` around `"Let's build something together"` with prominent direct email action, Copy Email feedback, compact GitHub/LinkedIn links, and an optional collapsible `mailto:` form (`showForm` + `<AnimatePresence>`).
- Polished `Footer.jsx` with `motion-safe:animate-pulse` status indicator, `"Aspiring Software Developer"`, navigation shortcuts, verified links, and copyright line.

---

## Recruiter Redesign — Stage 1: Subtle Starfield & Foundation

### What We Changed
- Dialed back starfield density (`95–220` stars) and animation speeds in `SpaceBackdrop.jsx` so scrolling feels calm and effortless.
- Standardized `--color-canvas: #0a0c0f`, `--color-surface: #16191e`, `--color-card: #1f2329`, `--color-line: #2a2f36`, and `body { line-height: 1.6 }` in `src/index.css` and `src/App.jsx`.

---

## Recruiter Redesign — Stage 2: Hero & `VartikaUpadhyay.java` Workspace

### What We Built
- Refined `Hero.jsx` and `src/data/profile.js` with recruiter-ready `"Aspiring Software Developer"` messaging (`"Hi, I'm Vartika."`) and clean `vartika-hero-cutout.png` framing.
- Created `JavaWorkspace.jsx` featuring a realistic `VartikaUpadhyay.java` IDE editor (file tab, Java badge, line numbers, blinking cursor, syntax highlighting), an illustrative Console Output / Structure toggle panel, and a concise `"Why Java First"` explanation.
- Wired `<JavaWorkspace />` into `App.jsx` directly below `<Hero />`.

---

## Recruiter Redesign — Stage 3: JavaWorkspace Refinements & Technology Stack

### What We Built
- Balanced `JavaWorkspace.jsx` (active-line highlight on Line 4, explicit static preview disclaimer, compact 2-tile summary eliminating bottom dead space).
- Expanded `TechIcon` with recognizable `JS`, `HTML`, and `CSS` SVGs alongside `Java` and `React.js`.
- Built the `Java → Spring Boot → REST APIs → MySQL` backend flow, `React.js + JavaScript` frontend stack, and 5-category `<dl>` taxonomy below the 2-row marquee in `Skills.jsx`.

---

## Stage 3 Simplification — Floating Technology Logo Marquee

### What We Changed
- Streamlined `Skills.jsx` and `skills.js` to render solely the floating 2-row opposite-direction `TechMarquee`, removing redundant cards, taxonomy lists, and extra flow panels.
- Kept all 11 technologies cleanly divided between Row 1 and Row 2, with subtle `#D6A36A` visual distinction on **Java**.

---

## Recruiter Redesign — Stage 4: Project Showcase Redesign

### What We Built
- Upgraded `projects.js` and `ProjectCard.jsx` into compact product showcases with `React Frontend → Spring Boot Backend → MySQL Database` + Sales/Support routing schematic for SupportFlow and `Long URL → Backend Processing → Short URL → Redirection` for Linkify, plus icon-paired tech badges and expandable implementation details.
