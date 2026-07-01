# Jayanth Prasad Portfolio

This repository contains the frontend foundation and canonical content layer for Jayanth Prasad's portfolio application.

## Current Phase

Phase 1.

Completed tasks:

- Task 1 — Repository Audit and Frontend Foundation
- Task 2 — Resume-Grounded Content Architecture
- Task 3 — Visual Design System and Global Styling
- Task 4 — Complete Responsive Portfolio UI
- Task 5 — Motion System, Interactive Effects, and Custom Cursor
- Task 6 — 3D Hero Background and Neon Visual Refinement

AI features, backend services, and deployment are intentionally deferred to later tasks.

## Stack

- React
- JavaScript
- Vite
- React Router in Data Mode
- CSS Modules with global CSS custom properties
- Motion for React
- GSAP ScrollTrigger
- Three.js
- React Three Fiber and Drei are installed for the 3D phase, though the current ambient scene uses direct Three.js rendering to keep the lazy scene payload smaller.
- Self-hosted variable fonts from Fontsource
- npm

## Prerequisites

- Node.js 22.22 or newer
- npm 10 or newer

## Commands

Install dependencies:

```sh
npm install
```

Start the development server:

```sh
npm run dev
```

Build for production:

```sh
npm run build
```

Preview the production build:

```sh
npm run preview
```

Lint the project:

```sh
npm run lint
```

Validate portfolio content:

```sh
npm run validate:content
```

## Deployment

- Host: Cloudflare Pages
- Build command: `npm run build`
- Output directory: `dist`
- Node version: `22.22.0`
- Production branch: `main`

## Routes

- `/` renders `HomePage`
- `/work/:slug` renders `ProjectPage`
- `/research/:slug` renders `ResearchPage`
- `*` renders `NotFoundPage`

Direct navigation uses browser history routes. Static hosting providers will need a rewrite to serve `index.html` for application paths.

Working example routes:

- `/work/ta-copilot`
- `/work/agentic-coursebot`
- `/research/flakeprobe`
- `/research/stablecoin-aml`

## Architecture

The application entry point is `src/main.jsx`, which renders a single React Router `RouterProvider`. The Data Mode router is defined once in `src/app/router.jsx`. `src/app/AppShell.jsx` provides the shared semantic layout with a skip link, header, main landmark, outlet, and footer. Page modules live under `src/pages`, shared building blocks are reserved under `src/components`, and foundational CSS lives under `src/styles`.

## Content Layer

Portfolio facts live in JavaScript modules under `src/content`:

- `profile.js` contains canonical public profile information.
- `education.js` contains education history.
- `experience.js` contains resume-grounded professional experience.
- `workItems.js` is the canonical source for both project and research entries.
- `skills.js` contains grouped skill labels.
- `focusAreas.js` defines the four portfolio focus areas.
- `selectors.js` exposes pure lookup and sorting helpers.
- `validateContent.js` validates required facts, IDs, slugs, route types, statuses, links, dates, and focus-area references.
- `index.js` provides named barrel exports.

The four focus areas are Full-Stack Engineering, Applied AI, Interactive Experiences, and Research & Experimentation. Cloud remains a supporting skill group rather than a highlighted identity module.

Social links intentionally remain `null` until exact LinkedIn and GitHub URLs are provided.

AI features, backend, deployment, analytics, and contact form have not been implemented.

## Visual System

Task 3 establishes the global visual foundation for a dark, cinematic, engineering-focused portfolio. The current homepage is a temporary design-system preview, not the final homepage composition.

Font stack:

- Display: Space Grotesk Variable with system fallbacks
- Body and interface: Inter Variable with system fallbacks
- Technical labels and metadata: JetBrains Mono Variable with monospace fallbacks

Color direction:

- Background: layered near-black surfaces using `#07090f`, `#0c111b`, and dark raised surfaces
- Text: high-contrast off-white and muted blue-gray text
- Accent: cyan for primary controls, focus, and system indicators
- Decorative spectrum: cyan, violet, and danger pink for restrained nonessential accents

Focus-area accent colors:

- Full-Stack Engineering: cyan
- Applied AI: violet
- Interactive Experiences: amber
- Research & Experimentation: lime

Foundational UI components live under `src/components/ui`:

- `ActionLink`
- `SectionLabel`
- `StatusBadge`
- `Tag`

Reusable global utilities live in `src/styles/utilities.css`:

- `.container`
- `.containerWide`
- `.containerNarrow`
- `.sectionSpacing`
- `.visuallyHidden`
- `.eyebrow`
- `.textGradientDecorative`
- `.surface`
- `.surfaceRaised`
- `.divider`

Accessibility principles:

- Visible focus states are global and high contrast.
- Status badges include text labels and do not rely on color alone.
- Skip-to-content remains keyboard accessible.
- Text uses solid colors for essential content.
- Reduced-motion preferences neutralize nonessential transitions.
- Layouts use fluid spacing and wrapping controls to avoid horizontal overflow.

Deferred work:

- AI features
- Backend
- Deployment

## Motion System

Task 5 adds the motion layer without changing the canonical content model or route structure. Reusable motion primitives live under `src/components/motion`:

- `Reveal` handles one-off entrance reveals.
- `StaggerGroup` coordinates child reveals for section grids and lists.
- `ScrollProgress` owns the top page progress indicator.
- `CustomCursor` renders the fine-pointer cursor enhancement.
- `Magnetic` adds restrained CTA attraction.
- `TiltSurface` adds restrained card tilt.

Pointer and motion capability hooks live under `src/hooks`:

- `useFinePointer`
- `useReducedMotionPreference`

Motion responsibilities:

- Motion for React owns entrance reveals, hero sequencing, gestures, and mobile menu transitions.
- GSAP ScrollTrigger owns scroll-linked effects only: scroll progress, hero parallax/fade, timeline fill, and header surface state.
- Motion and GSAP should not animate the same property on the same element.

Accessibility and performance rules:

- Reduced-motion preferences disable nonessential reveals, stagger delays, custom cursor, magnetic motion, tilt, and hero parallax.
- Content remains visible immediately when reduced motion is active.
- The progress bar remains functional because it communicates page position rather than decorative movement.
- Custom cursor runs only for fine pointers with hover support and never takes over text inputs or editable fields.
- Pointer tracking uses refs and requestAnimationFrame, with event listener and animation-frame cleanup on unmount.

Motion dependencies:

- `motion`
- `gsap`

## 3D Ambient System

Task 6 adds a decorative global 3D ambient background under `src/scenes/AmbientScene`:

- `AmbientScene.jsx` lazy-loads and manages the fixed Three.js renderer from `AppShell`.
- `FocusSystem.jsx` builds the four connected geometric modules plus the restrained ambient field.
- `SceneFallback.jsx` provides the CSS-only fallback system.
- `AmbientScene.module.css` contains the fixed canvas shell and fallback visuals.

Scene behavior:

- The DOM hero remains the accessible source of the portfolio name, role, summary, and actions.
- The canvas is `aria-hidden`, pointer-passive, fixed to the viewport, and positioned behind all DOM content.
- The four scene modules map to Full-Stack Engineering, Applied AI, Interactive Experiences, and Research & Experimentation.
- Desktop receives 38 total objects: 4 prominent focus modules and 34 ambient wireframe objects.
- Tablet receives 26 total objects: 4 prominent focus modules and 22 ambient wireframe objects.
- Mobile receives 16 total objects: 4 prominent focus modules and 12 ambient wireframe objects.
- Pointer-capable devices use distance-based local influence so nearby objects move together while distant objects receive progressively less force.
- Touch devices use ambient movement only.

Fallback and accessibility behavior:

- Reduced motion uses the static CSS fallback instead of continuous WebGL movement.
- Reduced-data and missing WebGL also use the static CSS fallback.
- If scene initialization fails, the fallback is shown and the portfolio remains usable.
- Links, buttons, keyboard navigation, and route content stay above the decorative canvas.

Performance strategy:

- The 3D system is lazy-loaded from `AppShell` so one scene persists across route changes.
- Vite chunks Three renderer internals separately from app code.
- Device pixel ratio is capped and reduced on small or degraded devices.
- Rendering continues while the document is visible and pauses when the tab is hidden.
- Pointer positions, velocity, rotation velocity, and base positions are stored outside React state.
- The scene reuses shared geometries and materials, cleans up global listeners, and disposes renderer resources on unmount.
- The scene uses no shadows, external models, HDR files, textures, physics, audio, or post-processing.

3D dependencies:

- `three`
- `@react-three/fiber`
- `@react-three/drei`

Font dependencies:

- `@fontsource-variable/space-grotesk`
- `@fontsource-variable/inter`
- `@fontsource-variable/jetbrains-mono`
