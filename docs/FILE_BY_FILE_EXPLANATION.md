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

### `src/components/sections/Hero.jsx`
- **Purpose:** First-impression introduction with your real circular portrait (`src/assets/vartika-profile.jpg`), degree specialization, technical focus, and primary CTAs.
- **Key Implementation Details:**
  - Uses a 12-column CSS grid (`lg:grid-cols-12`), assigning 7 columns (`lg:col-span-7`) to copy/buttons and 5 columns (`lg:col-span-5`) to the centered circular portrait (`flex justify-center lg:justify-end`).
  - **Circular Crop & Sizing:** Responsive circle sizes (`h-64 w-64 sm:h-72 sm:w-72 lg:h-[340px] lg:w-[340px]`) keep the portrait prominent on mobile and balanced on desktop. `rounded-full` (`border-radius: 50%`), `object-cover` (`object-fit: cover`), and `object-[50%_20%]` (`object-position`) keep your face naturally centered without distortion.
  - **Depth & Framing Layers:**
    1. Soft radial glow behind the portrait (`radial-gradient` using `rgba(214, 163, 106, 0.14)` fading to transparent).
    2. Second subtle offset outline (`translate-x-3 translate-y-3 rounded-full border border-accent/25`) that gently shifts on `group-hover`.
    3. Thin warm amber ring (`border-[1.5px] border-accent/80 bg-canvas p-1.5`) framing the image.
    4. Single bottom-centered pill badge (`Software Developer`) positioned with `absolute bottom-0 left-1/2 -translate-x-1/2`.
  - `loading="eager"` ensures your portrait loads immediately above the fold.
  - Includes **View Projects** (`#projects`), **Download Resume** (`download={PROFILE.resumeFilename}`), and **Contact Me** (`#contact`), plus verified GitHub & LinkedIn links (no phone number).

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
