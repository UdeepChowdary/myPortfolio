# Udeep Chowdary — Portfolio

Personal portfolio for **Udeep Chowdary Naripeddi**, an AI/ML engineer working across computer vision, RAG pipelines and full-stack delivery. The site is a single-page editorial layout with an interactive terminal, a GitHub heatmap and a hiring dialog.

## Stack

| Layer | Choice |
| --- | --- |
| UI | React 19 + Vite 7 |
| Routing | React Router 7 (`BrowserRouter`) |
| Motion | Framer Motion 12 + Lenis smooth scroll |
| Icons | lucide-react |
| Data | Static modules in `src/data/` |
| Extras | `react-github-calendar`, Pyodide (loaded on demand in the terminal) |
| Testing | Vitest + Testing Library (jsdom) |
| Lint | ESLint 9 (flat config) |

## Getting started

Requires Node **20.19+** or **22.12+** (Vite 7 requirement).

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production bundle in dist/
npm run preview    # serve the production build
npm run lint
npm run test       # watch mode
npm run test:run   # single run
```

No environment variables are required. The Python runtime inside the terminal is fetched from a CDN the first time someone types `python`.

## Project structure

```
index.html                 # document shell, fonts, metadata, pre-paint theme script
public/
  projects/                # optimised WebP project art and portraits
  og-preview.jpg           # 1200x630 social card
  UdeepChowdaryNaripeddi_resume.pdf
  favicon.svg
  robots.txt, sitemap.xml
src/
  App.jsx                  # providers, shell, routes, lazy terminal
  main.jsx
  index.css                # design tokens, base styles, utilities
  pages/Home.jsx           # section composition
  components/              # one component + one stylesheet per section/feature
  data/
    profile.js             # single source of truth for contact + facts
    projects.js            # project cards
    journey.js             # timeline entries
    terminalCommands.js    # terminal help text and virtual filesystem
  hooks/
    useTheme.js            # shared, event-synced theme state
    useModalBehavior.js    # Escape, focus trap, scroll lock, focus restore
```

Tests are colocated as `*.test.jsx`. Global test setup lives in `src/setupTests.js`.

## Content updates

Add or edit projects in `src/data/projects.js` and timeline entries in `src/data/journey.js`. Contact details, the resume path and the CGPA live in `src/data/profile.js` — update them there rather than in individual components.

## Deployment

The site targets Vercel. `vercel.json` rewrites unknown paths to `index.html` so client-side routes resolve on direct navigation. Any static host works if it supports the same SPA fallback.

See `DESIGN.md` for the visual system and `PRODUCT.md` for features and content rules.
