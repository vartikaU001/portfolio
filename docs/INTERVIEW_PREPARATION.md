# Interview Preparation Guide

> Updated incrementally after every phase so every answer reflects real code you built and understand.

---

## Phase 1 Questions & Answers (Tooling, Architecture & Setup)

### Beginner Level

**Q1: Why did you choose Vite + React instead of plain HTML, CSS, and JavaScript?**  
**Answer:** Plain HTML/CSS/JS works for very small pages, but React lets me break the portfolio into reusable components (like project cards, timeline items, and section headers) and separate my resume data (`src/data/`) from the UI layout. Vite gives me an instant local dev server with Hot Module Replacement (HMR) and automatically optimizes, minifies, and tree-shakes my JavaScript and CSS when building for production.

**Q2: What is the difference between `public/` and `src/assets/` in Vite?**  
**Answer:** Files in `public/` (like `Vartika_Upadhyay_Resume.pdf` and `favicon.svg`) are copied directly to the root of `dist/` with their exact filenames preserved—this is ideal when a file needs a fixed URL for direct download links. Files inside `src/assets/` (like `vartika-profile.jpg`) are imported in JavaScript so Vite can process them and append content hashes during production builds for safe browser caching.

**Q3: What is the difference between `dependencies` and `devDependencies` in `package.json`?**  
**Answer:** `dependencies` (`react`, `react-dom`, `framer-motion`, `lucide-react`) are needed at runtime in the user's browser. `devDependencies` (`vite`, `@vitejs/plugin-react`, `tailwindcss`, `@tailwindcss/vite`) are only used on my machine or CI server to compile JSX, process Tailwind CSS, and create the production bundle.

---

### Intermediate Level

**Q4: How does Tailwind CSS v4 work in your `vite.config.js` and `src/index.css`?**  
**Answer:** Instead of requiring a separate `tailwind.config.js` and `postcss.config.js`, Tailwind v4 integrates directly as a Vite plugin (`@tailwindcss/vite`). Inside `src/index.css`, `@import "tailwindcss";` enables Tailwind, and the `@theme` block registers my custom CSS variables (`--color-canvas`, `--color-accent`, etc.) so Tailwind automatically generates utility classes like `bg-canvas` and `text-accent`.

**Q5: Why did you set `scroll-padding-top: 5rem` on `html` in `src/index.css`?**  
**Answer:** Because the portfolio uses a sticky top navigation bar. Without `scroll-padding-top`, clicking an anchor link like `#projects` scrolls the heading flush to the top of the viewport, hiding it underneath the fixed navbar. Adding `scroll-padding-top` offsets the scroll target cleanly below the header.

---

### Advanced Level

**Q6: How does `<StrictMode>` in `src/main.jsx` help during development, and does it slow down production?**  
**Answer:** `<StrictMode>` wraps `<App />` in development mode to catch subtle bugs—for example, intentionally double-invoking render functions and effects in dev to surface missing cleanup logic or accidental side effects. It is automatically stripped out in the production build (`npm run build`), so it adds zero runtime overhead for visitors.

---

## Phase 2 Questions & Answers (Data Separation, Props & Accessibility)

### Beginner Level

**Q7: Why did you store your resume content in `src/data/` JavaScript files instead of writing it directly inside your React components?**  
**Answer:** Separating data from UI components makes the project much easier to maintain. If I complete a new project or gain a new skill, I only update an array in `src/data/projects.js` or `src/data/skills.js` without touching layout or Tailwind classes. It also keeps components reusable and easier to read.

**Q8: What is the `children` prop in `Reveal.jsx`, and why is it useful?**  
**Answer:** `children` is a special React prop representing whatever JSX is placed between a component's opening and closing tags (`<Reveal> ... </Reveal>`). It lets `Reveal` act as a reusable animation wrapper around headings, cards, or grids without needing to know what specific content sits inside.

---

### Intermediate Level

**Q9: How does conditional rendering `{description && <p>...</p>}` work in `SectionHeader.jsx`?**  
**Answer:** In JavaScript, the `&&` operator short-circuits: if `description` is undefined, `null`, or an empty string (falsy), JavaScript stops and React renders nothing. If `description` is a non-empty string (truthy), React renders the `<p>` element. This avoids empty `<p>` tags taking up margin space when a section doesn't need a subtitle.

**Q10: Why does `Reveal.jsx` check `useReducedMotion()`?**  
**Answer:** Some users enable "Reduce motion" in Windows, macOS, or mobile accessibility settings due to vestibular sensitivity. `useReducedMotion()` reads that OS preference and lets `Reveal` skip vertical slide transitions and render a plain `<div>` instead, keeping the portfolio comfortable and accessible.

---

## Phases 3–7 Questions & Answers (State, Hooks, Forms & Security)

### Beginner Level

**Q11: How does the mobile menu in `Navbar.jsx` open and close?**  
**Answer:** It uses `const [isMenuOpen, setIsMenuOpen] = useState(false)`. Clicking the menu button toggles `isMenuOpen`, and conditional rendering (`{isMenuOpen && (<nav>...</nav>)}`) adds or removes the mobile drawer from the DOM. Clicking any navigation link calls `setIsMenuOpen(false)` so the drawer closes automatically after scrolling.

**Q12: Why do external links like Live Demo, GitHub, and LinkedIn include `target="_blank" rel="noopener noreferrer"`?**  
**Answer:** `target="_blank"` opens the external URL in a new tab so visitors do not lose their place on my portfolio. `rel="noopener noreferrer"` prevents the newly opened tab from accessing `window.opener` on my page (a standard security safeguard against reverse tabnabbing) and avoids leaking referrer details unnecessarily.

---

### Intermediate Level

**Q13: Why does `Navbar.jsx` return a cleanup function inside `useEffect`, and why does `Contact.jsx` clear its `setTimeout`?**  
**Answer:** Whenever a component attaches a global `window.addEventListener` or starts a `setTimeout`, leaving it active after the component unmounts or re-runs can cause memory leaks or stale state updates. Returning `() => window.removeEventListener('keydown', handleKeyDown)` and `() => clearTimeout(timer)` ensures old listeners and timers are always cleaned up.

**Q14: How does `handleChange` in `Contact.jsx` handle all 4 input fields (`name`, `email`, `subject`, `message`) with one single function?**  
**Answer:** Each `<input>` and `<textarea>` has a `name` attribute matching a key in `formData`. Inside `handleChange`, destructuring `const { name, value } = event.target` lets me update just that field using a JavaScript computed property name: `setFormData((prev) => ({ ...prev, [name]: value }))`.

**Q15: Why did you choose a validated `mailto:` workflow instead of showing a fake "Message sent!" banner?**  
**Answer:** Because this portfolio is a static React frontend without a backend mail server. Faking a success message would mislead recruiters or lose their message. Validating inputs in React, encoding them safely with `encodeURIComponent`, opening the user's email app, and providing a one-click Copy Email fallback is honest and reliable.

---

### Advanced Level

**Q16: How does `ProjectCard.jsx` keep tab state independent between SupportFlow and Linkify?**  
**Answer:** `activeTab` (`useState('features')`) lives *inside* `ProjectCard`, not inside the parent `Projects` component. When `Projects.jsx` renders `<ProjectCard key={project.id} ... />` twice, React creates two separate component instances, each with its own isolated state slot. Toggling Linkify to "Architecture Flow" leaves SupportFlow untouched.

**Q17: Why do we use `project.id` or `link.href` as the React `key` prop in `.map()` instead of the array index where possible?**  
**Answer:** React uses `key` to track which list items stayed the same, moved, or changed between renders. Stable unique identifiers like `project.id` (`'supportflow'`, `'linkify'`) or `skill` strings give React reliable identity across updates rather than positional numbers.

### Hero Portrait Redesign Q&A

**Q18: How did you create a perfect circular portrait without distorting your photo, and how did you layer the rings and glow?**  
**Answer:** I sized the portrait frame as an equal width/height square (`h-64 w-64 sm:h-72 sm:w-72 lg:h-[340px] lg:w-[340px]`) and applied `rounded-full` (`border-radius: 50%`) together with `object-cover` (`object-fit: cover`) and `object-[50%_20%]` (`object-position`) so the photo fills the circle proportionally with the face centered. Behind the frame, two `aria-hidden="true"` `pointer-events-none` absolute layers add a subtle radial amber glow and a slightly offset circular outline (`translate-x-3 translate-y-3`) for depth, with Tailwind `group` / `group-hover:` driving smooth hover transitions in pure CSS.
