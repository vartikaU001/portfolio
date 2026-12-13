# Project Guide — Vartika Upadhyay Developer Portfolio

> **Status:** Complete (Phases 1–7 Built & Verified)

## 1. Project Introduction & Objectives
This project is a dark-themed, editorial developer portfolio for **Vartika Upadhyay** (B.E. Computer Science Engineering — Cyber Security, Class of 2026).

Objectives:
1. Present verified professional experience, full-stack projects (*SupportFlow* and *Linkify*), categorized technical skills, education, and co-curricular recognition clearly to recruiters and engineering managers.
2. Provide a fast, accessible, responsive layout across mobile, tablet, laptop, and desktop viewports.
3. Keep all resume content separated from UI presentation (`src/data/*.js` -> `src/components/**`) so future updates are clean and maintainable.
4. Respect privacy: keep your phone number completely out of all website code, metadata, and visible UI, while preserving your original resume PDF in `public/Vartika_Upadhyay_Resume.pdf`.

---

## 2. Technologies Used & Why Each Was Selected

| Technology | Purpose | Why Selected |
|---|---|---|
| **React.js (`react`, `react-dom`)** | UI library | Component-based architecture, clean state hooks (`useState`, `useEffect`), and alignment with your frontend skill set. |
| **Vite (`vite`, `@vitejs/plugin-react`)** | Dev server & production bundler | Fast local Hot Module Replacement (HMR) and tree-shaken, hashed production bundles in `dist/`. |
| **JavaScript (ES6+ Modules)** | Application language | Standard modern JS (`import`/`export`, `.map()`, destructuring, `encodeURIComponent`) without extra boilerplate. |
| **Tailwind CSS v4 (`tailwindcss`, `@tailwindcss/vite`)** | Utility-first CSS framework | Registers exact palette tokens (`#151719`, `#222629`, `#292D30`, `#D6A36A`, `#F0EEE9`, `#92969A`) via `@theme` and compiles only used CSS classes. |
| **Framer Motion (`framer-motion`)** | Animations | Restrained viewport entrance animations (`Reveal`) with automatic `useReducedMotion()` accessibility support. |
| **Lucide React (`lucide-react`)** | SVG icons | Lightweight, tree-shakeable UI icons with consistent stroke weight. |

---

## 3. Complete Folder Structure

```text
vartika-portfolio/
├── docs/                                # Learning & engineering documentation
│   ├── ARCHITECTURE.md
│   ├── CHANGELOG.md
│   ├── FILE_BY_FILE_EXPLANATION.md
│   ├── INTERVIEW_PREPARATION.md
│   ├── LEARNING_NOTES.md
│   └── PROJECT_GUIDE.md
├── public/                              # Static files served directly at root URL (/)
│   ├── favicon.svg                      # Custom "VU" monogram SVG icon
│   └── Vartika_Upadhyay_Resume.pdf      # Unmodified resume PDF for Download Resume button
├── src/                                 # Application source code compiled by Vite
│   ├── assets/
│   │   ├── vartika-hero-cutout.png      # New transparent cutout portrait (Stage 1)
│   │   ├── vartika-profile.jpg          # Original studio portrait (preserved backup)
│   │   └── vartika-profile-cutout.png   # Previous cutout backup
│   ├── components/
│   │   ├── common/
│   │   │   ├── Reveal.jsx               # Reduced-motion-aware Framer Motion reveal wrapper
│   │   │   ├── SectionHeader.jsx        # Reusable numbered section header (01–07)
│   │   │   └── SpaceBackdrop.jsx        # Subtle starfield, drifting particles, & orbital backdrop
│   │   ├── layout/
│   │   │   ├── Footer.jsx               # Minimal footer with nav & verified social links
│   │   │   └── Navbar.jsx               # Sticky navbar + accessible mobile drawer
│   │   └── sections/
│   │       ├── About.jsx                # 01 — Narrative bio & engineering focus cards
│   │       ├── Achievements.jsx         # 06 — Rotaract, Magazine, Multicon PPC Best Poster
│   │       ├── Contact.jsx              # 07 — "Let's build something together" + optional mailto form
│   │       ├── Education.jsx            # 05 — B.E. (9.61 CGPA), H.S.C., S.S.C.
│   │       ├── Experience.jsx           # 03 — Timeline for 2Factor & Aloyt
│   │       ├── Hero.jsx                 # Intro, cutout portrait, View Projects / Resume / Contact CTAs
│   │       ├── JavaWorkspace.jsx        # 00 — Signature VartikaUpadhyay.java IDE & Console Output
│   │       ├── ProjectCard.jsx          # Reusable card with Features / Architecture Flow tabs
│   │       ├── Projects.jsx             # 04 — SupportFlow & Linkify (with live demo link)
│   │       ├── Skills.jsx               # 02 — Minimal floating technology marquee showcase
│   │       └── TechMarquee.jsx          # Seamless 2-row opposite-direction tech ticker
│   ├── data/
│   │   ├── education.js                 # Education & co-curricular achievements data
│   │   ├── experience.js                # Work experience entries
│   │   ├── profile.js                   # Profile details, bio, nav links, email/GitHub/LinkedIn
│   │   ├── projects.js                  # SupportFlow & Linkify specs & architecture steps
│   │   └── skills.js                    # 5 categorized technical skill groups
│   ├── App.jsx                          # Root layout assembling Navbar, <main> sections, Footer
│   ├── index.css                        # Tailwind v4 @theme tokens, base rules, .workspace-grid
│   └── main.jsx                         # React DOM root mount
├── .gitignore
├── index.html                           # SEO/Open Graph meta tags, Google Fonts, #root
├── package.json
└── vite.config.js
```

---

## 4. Key Engineering Mechanics

### How Styling Works
- `src/index.css` declares palette tokens inside `@theme` (`--color-canvas`, `--color-surface`, `--color-card`, `--color-accent`, `--color-ink`, `--color-muted`, `--color-line`).
- Tailwind v4 turns those tokens into classes (`bg-canvas`, `bg-surface`, `text-accent`, `border-line`).
- Responsive prefixes (`sm:`, `md:`, `lg:`) adapt layouts cleanly from 1-column mobile stacks to 12-column desktop grids (`Hero`, `About`, `Contact`) and 2- or 3-column card grids (`Skills`, `Projects`, `Education`, `Achievements`).

### How Assets Load
- `src/assets/vartika-profile-cutout.png` (created via exterior pixel flood-fill + boundary alpha matting from the original `src/assets/vartika-profile.jpg` without altering facial features) is imported in `Hero.jsx` so Vite bundles and fingerprints it.
- `public/Vartika_Upadhyay_Resume.pdf` is referenced as `/Vartika_Upadhyay_Resume.pdf` with the HTML `download="Vartika_Upadhyay_Resume.pdf"` attribute in both `Navbar.jsx` and `Hero.jsx`.

### How Contact Works (Honest Mailto + Clipboard)
- No backend server or third-party form SaaS is required.
- `Contact.jsx` validates `name`, `email`, and `message` in React state, encodes a `mailto:vartikau8@gmail.com?subject=...&body=...` URL with `encodeURIComponent`, opens the visitor's email app, and shows a transparent status message (no fake "sent" confirmation).
- The **Copy Email** button uses `navigator.clipboard.writeText(...)` with a 2-second `"Copied to clipboard"` indicator.

---

## 5. Running Locally, Building & Deploying

### Run Locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually `http://localhost:5173`).

### Build & Preview Production Bundle
```bash
npm run build
npm run preview
```
`npm run build` outputs the static site into `dist/`.

### Preparing for GitHub & Deployment (Netlify / Vercel)
1. Initialize Git (when ready to commit):
   ```bash
   git init
   git add .
   git commit -m "Build developer portfolio with documentation"
   ```
2. Create an empty repository on GitHub (`github.com/vartikaU001`), add it as `origin`, and push `main`.
3. **Deploy on Netlify or Vercel**:
   - Connect your GitHub repository.
   - Build command: `npm run build`
   - Output directory: `dist`
   - Both platforms detect Vite automatically and serve `public/Vartika_Upadhyay_Resume.pdf` at `/Vartika_Upadhyay_Resume.pdf`.

---

## 6. Common Errors & Solutions

| Issue | Likely Cause | Fix |
|---|---|---|
| Anchor link hides section title under navbar | Missing `scroll-padding-top` | Keep `scroll-padding-top: 5rem;` on `html` in `src/index.css`. |
| Mobile menu stays open after clicking a link | Missing click handler on mobile `<a>` | `handleNavClick` calls `setIsMenuOpen(false)` on every mobile link click. |
| Resume opens in tab instead of downloading | Browser PDF viewer setting or missing `download` | Ensure `<a href="/Vartika_Upadhyay_Resume.pdf" download="Vartika_Upadhyay_Resume.pdf">` is present. |
| Horizontal scroll on small screens | Long unbreakable URL or wide fixed element | `body` sets `overflow-x: hidden`, and email links use `break-all`. |
