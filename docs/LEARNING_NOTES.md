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
