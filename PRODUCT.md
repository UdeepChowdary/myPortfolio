# Product Notes — Portfolio

Single-page portfolio for Udeep Chowdary Naripeddi. The job of the site is to make an AI/ML hiring manager trust the work in under a minute, then give them a fast way to reach out.

## Routes

| Path | View |
| --- | --- |
| `/` | Home (sections 01–08) |
| `*` | 404 with a return link |

`BrowserRouter` is used; `vercel.json` provides the SPA fallback.

## Home sections

| # | Section | Purpose |
| --- | --- | --- |
| 01 | Hero | Name, role, one-line positioning, work/resume CTAs, Cmd/Ctrl+K hint |
| 01.5 | Awards strip | Compact hairline proof strip under the hero: IEEE Genesis 2026 1st Place and AIFT Summer Challenge 2025 2nd Runner-Up |
| 02 | Selected Work | Six projects in a sticky stacking reel with progress ticks |
| 03 | Approach | How problems are framed and shipped |
| 04 | About | Short bio and focus areas |
| 05 | Capabilities | Skills grouped by discipline, each with a source/proof line |
| 06 | Journey | Reverse-chronological education, experience, awards, open source |
| 07 | GitHub | Contribution heatmap synced to the active theme |
| 08 | Contact | Email, GitHub, LinkedIn, resume |

Footer repeats social links, the theme toggle and the terminal trigger.

## Features

- **Theme** — dark/light, persisted, pre-paint application, synchronised across every toggle.
- **Terminal (Ctrl+` or Cmd/Ctrl+K)** — `help`, `whoami`, `ai`, `skills`, `repo`, `ls`, `cd`, `cat`, `clear`, `exit`, plus `matrix`, `snake`, and a real Python REPL via Pyodide loaded on demand. Simulated `npm run build` / `npm run dev`; Ctrl+C aborts.
- **Hire Me dialog** — Formspree-backed form submitted with `fetch` (no navigation away), honeypot field, inline success/error states, accessible dialog behaviour, resume preview plus download and a direct email fallback.
- **GitHub heatmap** — `react-github-calendar` with a red palette that follows the theme.
- **Preloader** — plays once per browser session, capped under a second, never blocks repeat visits.

## Content rules

- `src/data/profile.js` is the single source of truth for email, social URLs, resume path and CGPA. Do not type contact details into components.
- Verified facts: CGPA **9.07/10**; IEEE Genesis Hackathon 2026 **1st Place (AI/ML Track)** for OpsPilot; AIFT Summer Challenge 2025 **2nd Runner-Up** for Derm.AI; Hack MSC 2.0 **4th Runner-Up**; GSSoC 2026 and OSCI 2026 contributor.
- Project copy lives in `src/data/projects.js`; timeline copy in `src/data/journey.js`; terminal text in `src/data/terminalCommands.js`; the hero strip reads from `src/data/awards.js`.
- Voice: first person, concrete, no adjectives that cannot be backed by a metric.

## Non-goals

- No blog, CMS or server-side rendering.
- No analytics or tracking scripts.
- No third-party AI chat surface: the assistant prototype was removed rather than shipped half-wired.

## Quality gates

`npm run lint`, `npm run test:run` and `npm run build` must pass; CI enforces all three on pushes and pull requests.
