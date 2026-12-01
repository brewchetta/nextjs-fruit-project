# Exotic Fruit Store

An online store for selling exotic fruit. Built with **Next.js 16 (App Router) + React 19 + TypeScript**.

**Current state:** only the front page exists. It lists our fruit from **mock data** — there is no database yet (the choice of database is TBD). The site is deliberately **unstyled** (plain semantic HTML); styling is a later step.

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
- **Semantic HTML** (`header`, `main`, `section`, `article`, `ul/li`, proper heading order) — it's the foundation for the later styling step.
- Use the `@/` import alias (maps to `src/`). Use named exports for components; `page.tsx`/`layout.tsx` use default exports as Next requires.
- Keep the `Fruit` type in `src/types/fruit.ts` as the single source of truth for the data shape.

## Rules for now

- **Do not add styling** (no CSS files, CSS modules, Tailwind, fonts, or UI libraries) until the user asks for the styling step.
- **Do not pick or install a database/ORM** until the user decides. Keep the mock layer easy to swap.
- Keep scope tight: don't build cart, checkout, auth, search, or detail pages unless asked.
- Don't commit unless asked.

## Roadmap (not started)

1. Styling
2. Product images (add an optional `imageUrl` to `Fruit`)
3. Fruit detail pages (`/fruit/[slug]`)
4. Real database behind `src/lib/`
