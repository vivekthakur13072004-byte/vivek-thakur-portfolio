# Vivek Rajendra Thakur — Portfolio

A clean, professional, recruiter-focused portfolio built with React, Vite, Tailwind CSS, and Framer Motion. Styled as a light, corporate-friendly site (a dark mode toggle is available) rather than a flashy dark/neon theme — muted navy-and-blue accents, solid cards, restrained motion.

## Tech stack

- **React 18** + **Vite** — app shell and dev server
- **Tailwind CSS** — utility styling, with a custom light/dark design token system
- **Framer Motion** — scroll reveals, hover/tap micro-interactions, animated counters
- **react-type-animation** — the rotating role headline in the hero
- **yet-another-react-lightbox** — gallery preview
- **react-icons** — iconography
- **react-router-dom** — routing shell (single page today, ready to extend)

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview   # sanity-check the production build locally
```

## Project structure

```
src/
  components/       All UI building blocks (Navbar, Hero, Skills, Projects, ...)
  data/             portfolioData.js — single source of truth for all site copy
  hooks/            useTheme.js — dark/light mode persistence
  pages/            Home.jsx — composes the sections into the page
  utils/            scrollTo.js — smooth-scroll helper for nav links
  App.jsx           Loading screen, routing, layout shell
  main.jsx          React entry point
  index.css         Tailwind directives + design tokens (glass, gradients, cursor)
public/
  Vivek_Thakur_Resume.pdf   Served by the navbar/hero "Download Resume" buttons
  favicon.svg
```

## Editing content

Everything text-based — name, roles, bio, projects, skills, certifications,
achievement numbers, contact details — lives in `src/data/portfolioData.js`.
Update that file and every section re-renders automatically; you shouldn't
need to touch component code for routine content edits.

To replace the resume file, drop a new PDF into `public/` and update
`profile.resumeUrl` in `portfolioData.js`.

## Notes on the visuals

- The hero shows your actual photo (`public/profile.jpg`) in a framed card with
  quick stats — no animated canvas graphics.
- Project cards and the gallery use generated "app window" mockup graphics
  (`ProjectVisual.jsx`) — dashboard chrome, KPI cards, charts — as stand-ins
  for real product screenshots. Swap these for actual screenshots by
  replacing `<ProjectVisual ... />` with an `<img src="..." />` once you have
  them — the surrounding card layout, hover states, and lightbox already
  expect a fixed 16:9 box.
- The contact form has no backend wired up: submitting it opens the
  visitor's email client with the message pre-filled. Swap the `handleSubmit`
  in `Contact.jsx` for a real endpoint (Formspree, EmailJS, your own API)
  when you're ready.
- Respects `prefers-reduced-motion` throughout.

## Deployment

This is a static Vite build — deploy the `dist/` folder to Vercel, Netlify,
GitHub Pages, or any static host. For Vercel/Netlify, the defaults
(`npm run build`, output directory `dist`) work with no extra config.
