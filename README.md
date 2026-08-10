# OTABEK — NFC Cyber Portfolio

A premium, dark, neon-green developer identity site built for an NFC card:
Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion.

## Stack

- **Next.js 14** (App Router, Server Components)
- **TypeScript** (strict mode)
- **Tailwind CSS** — custom cyber design tokens (colors, fonts, shadows)
- **Framer Motion** — hero text reveal, scroll reveals, terminal typing, nav
  transitions, mobile menu, custom cursor
- **lucide-react** — icon set

## Getting started

```bash
npm install
cp .env.example .env.local   # optional — works without a token
npm run dev
```

Open http://localhost:3000.

## Environment variables

| Variable          | Required | Purpose                                                                 |
| ------------------ | -------- | ------------------------------------------------------------------------ |
| `GITHUB_USERNAME`  | No       | Defaults to `zulpiyev`. The GitHub account the Projects section reads.  |
| `GITHUB_TOKEN`     | No       | Raises the GitHub API rate limit from 60/hr to 5000/hr. Server-only — never sent to the browser. |

The site works with **zero configuration** — without a token it just uses
GitHub's unauthenticated rate limit, and if the API is ever unreachable the
Projects section shows a graceful empty state with a link straight to
GitHub instead of breaking.

## How the Projects section works

1. `lib/github.ts` fetches all public, non-fork repositories for the
   configured user (`app/api/github/route.ts` exposes the same data at
   `GET /api/github` if you want to call it from the client too).
2. `lib/project-scoring.ts` filters out forks, archived/disabled repos, and
   structurally empty or throwaway-looking repos, then scores what's left
   on description quality, topics, a live homepage/demo link, repo
   substance, recent activity, stars, and forks — weighted so a starless
   personal project can still rank above a stale one with a few stars.
3. The top 4–8 repositories are shown as project cards.
4. To force specific repositories to the front regardless of score, add
   their exact names to `featuredRepositories` in
   `data/featured-projects.ts`. To hide a repository entirely, add it to
   `excludedRepositories` in the same file.

## Project structure

```
app/
  layout.tsx          Root layout, fonts, metadata, global chrome
  page.tsx             Composes all sections, fetches GitHub data server-side
  globals.css          Design tokens, resets, reduced-motion handling
  api/github/route.ts   GET endpoint returning ranked projects as JSON
components/
  Navbar, Hero, Terminal, Content, Skills, Projects, ProjectCard,
  About, Footer, Background, CustomCursor, LoadingScreen, Reveal,
  SectionLabel
lib/
  github.ts             GitHub fetch + caching
  project-scoring.ts    Filtering, scoring, ranking
  utils.ts              Small formatting helpers
data/
  featured-projects.ts  Manual overrides
types/
  github.ts              Shared TypeScript types
```

## Before you launch

- Replace the placeholder `mailto:hello@example.com` links in
  `components/About.tsx` and `components/Footer.tsx` with a real address.
- Swap `https://otabek.dev` in `app/layout.tsx` (`metadataBase`, Open Graph
  URL) for the real domain once you have one.
- Optionally set `featuredRepositories` in `data/featured-projects.ts` to
  hand-pick the exact project order.

## Scripts

```bash
npm run dev     # start the dev server
npm run build   # production build
npm run start   # run the production build
npm run lint    # ESLint
```

## Accessibility & performance notes

- Respects `prefers-reduced-motion` throughout (background particles,
  loading screen, terminal typing, cursor, smooth scroll).
- Custom cursor is desktop-only (`pointer: fine`) and never touches mobile
  interaction.
- All interactive elements are keyboard-reachable with a visible focus
  ring; a "Skip to content" link is included.
- GitHub data is cached/revalidated hourly server-side so the first NFC
  tap stays fast.
