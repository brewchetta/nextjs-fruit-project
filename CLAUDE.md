# Exotic Fruit Store

An online store for selling exotic fruit. Built with **Next.js 16 (App Router) + React 19 + TypeScript**.

**Current state:** only the front page exists. It lists our fruit from **mock data** — there is no database yet (the choice of database is TBD). It is styled with **Tailwind CSS v4** in a deliberate **post-Soviet brutalist** aesthetic (see "Design system" below).

@AGENTS.md

> This Next.js version has breaking changes from older releases. Before using an unfamiliar Next.js API, read the relevant guide in `node_modules/next/dist/docs/` (e.g. `01-app/01-getting-started/`).

## Commands

Dev machine is Windows; use PowerShell-compatible syntax.

```powershell
npm run dev          # dev server at http://localhost:3000
npm run build        # production build (also type-checks)
npm run start        # serve the production build
npm run lint         # ESLint
npx tsc --noEmit     # type-check only
```

There is no test runner configured yet.

## Project structure

```
src/
  app/            Routes (App Router). layout.tsx = root layout, page.tsx = front page
  components/     Reusable React components (FruitCard, FruitList)
  lib/            Data access + helpers. The ONLY place that reads data sources
    fruits.ts       getFruits(): Promise<Fruit[]>  <- swap mock for DB here
    format.ts       formatPrice(cents)
  data/           Mock data only (fruits.ts). Goes away when a DB is added
  types/          Shared TypeScript types (Fruit)
```

## Conventions

- **Server Components by default.** Add `"use client"` only when a component needs state, effects, or browser APIs.
- **Data access goes through `src/lib/`.** Pages and components must never import from `src/data/` directly. `getFruits()` is async on purpose so replacing mock data with a DB query changes one function body, not its callers.
- **Prices are integer cents** (`priceCents: 899` = $8.99). Format only at display time with `formatPrice`.
- **Semantic HTML** (`header`, `main`, `section`, `article`, `ul/li`, `dl`, proper heading order) — styling is layered on top of it, not a substitute for it.
- Use the `@/` import alias (maps to `src/`). Use named exports for components; `page.tsx`/`layout.tsx` use default exports as Next requires.
- Keep the `Fruit` type in `src/types/fruit.ts` as the single source of truth for the data shape.

## Design system (post-Soviet brutalism)

The mood is bleak and oppressive: heavy type, hard edges, a concrete world with all the joy drained out. Stay consistent with it.

- **Tailwind CSS v4** via `@tailwindcss/postcss` (`postcss.config.mjs`). There is no `tailwind.config.js`; theme tokens live in `@theme inline` in `src/app/globals.css`. Style with utility classes; keep custom CSS in `globals.css` to the concrete background and the `.hazard-tape` utility.
- **Fonts** (loaded with `next/font/google` in `layout.tsx`, both with Cyrillic subsets): `font-display` = Russo One for headings/prices, `font-mono` (default body) = IBM Plex Mono.
- **Palette** (Tailwind color tokens): `concrete` / `concrete-light` / `concrete-dark`, `soot` (near-black, main text), `ash` (dirty off-white), `brick` (tired red, for "out of stock" and stamps), `hazard` (dull mustard, only for warning tape). No bright or saturated colors, no gradients beyond the concrete texture.
- **Shape:** no rounded corners, no soft shadows. Thick 2–4px solid `soot` borders, uppercase text, wide tracking. Layout is ruled panels (like a Soviet housing block), not floating cards.
- **Voice:** terse, bureaucratic, allocated-not-sold. Sprinkle short Russian phrases (Cyrillic) as decoration alongside English. Don't add cheerful copy, emoji, or playful animation.
- **Accessibility still applies:** keep text contrast at WCAG AA (don't put `concrete-dark` text on the concrete background), keep semantic HTML, and mark purely decorative elements `aria-hidden`.

## Rules for now

- **Do not add other styling systems or UI libraries** (no CSS modules, component kits, etc.) without asking.
- **Do not pick or install a database/ORM** until the user decides. Keep the mock layer easy to swap.
- Keep scope tight: don't build cart, checkout, auth, search, or detail pages unless asked.
- Don't commit unless asked.

## Roadmap (not started)

1. ~~Styling~~ (done: Tailwind, brutalist front page)
2. Product images (add an optional `imageUrl` to `Fruit`)
3. Fruit detail pages (`/fruit/[slug]`)
4. Real database behind `src/lib/`
