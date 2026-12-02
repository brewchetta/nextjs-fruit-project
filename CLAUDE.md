# Exotic Fruit Store

An online store for selling exotic fruit. Built with **Next.js 16 (App Router) + React 19 + TypeScript**.

**Current state:** a public front page that lists our fruit from a **Supabase (Postgres)** database, plus an admin panel at `/admin` (Supabase Auth login + full CRUD on fruits). It is styled with **Tailwind CSS v4** in a deliberate **post-Soviet brutalist** aesthetic (see "Design system" below).

@AGENTS.md

> This Next.js version has breaking changes from older releases. Before using an unfamiliar Next.js API, read the relevant guide in `node_modules/next/dist/docs/` (e.g. `01-app/01-getting-started/`).

## Commands

Development happens on both Windows (PowerShell) and Linux (bash); the npm commands below work in either. Don't assume one shell's syntax for anything else.

```bash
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
    admin/          Admin panel: login/, page.tsx (list), new/, [id]/edit/, actions.ts (Server Actions)
  components/     Reusable React components (FruitCard, FruitList)
    admin/          Admin UI: LoginForm, FruitForm, DeleteFruitButton, AdminBar, PanelFallback (Suspense fallback), controls (inputs/buttons)
  lib/            Data access + helpers. The ONLY place that reads data sources
    fruits.ts       getFruits(): Promise<Fruit[]>  (cached, tag "fruits"; maps DB rows -> Fruit)
    admin-fruits.ts Admin reads (uncached) + insert/update/remove, run as the logged-in user (RLS applies)
    auth.ts         getAdminStatus() / requireAdmin(): session via getClaims() + is_admin() RPC
    fruit-input.ts  parseFruitForm() validation (dollars -> cents) and slugify()
    format.ts       formatPrice(cents)
    supabase/       Supabase clients: public.ts (cookie-less anon, for cached reads),
                    server.ts (cookie-aware, for auth'd/admin work)
  proxy.ts        Refreshes the Supabase session on /admin/* and bounces sessionless visitors to /admin/login
  types/          Shared TypeScript types (Fruit)
supabase/
  migrations/     SQL schema + RLS policies (run in the Supabase SQL Editor)
  seed.sql        Starter fruit rows
  add_admin.sql   Snippet to promote an existing auth user to admin (not a migration)
```

## Conventions

- **Server Components by default.** Add `"use client"` only when a component needs state, effects, or browser APIs.
- **Data access goes through `src/lib/`.** Pages and components must never query Supabase directly. DB rows are snake_case (`price_cents`); map them to the camelCase `Fruit` type inside `src/lib/`.
- **`cacheComponents` is on.** Public reads use `"use cache"` + `cacheTag`; admin mutations must call `updateTag("fruits")` so the storefront refreshes. `"use cache"` functions can't read `cookies()`, so use `createPublicClient()` there.
- **Admin auth has three layers; RLS is the real one.** `proxy.ts` only refreshes the session and does an optimistic redirect. Every admin page and every admin Server Action must call `requireAdmin()` itself (layouts don't re-run on navigation; Server Actions are public POST endpoints). Anything reading the session or the database must sit under a `<Suspense>` **inside each page** (a layout-level boundary doesn't cover client navigations); see the pages under `src/app/admin/`.
- **Admin accounts are created by hand** (Supabase dashboard → Auth → Users, then `supabase/add_admin.sql`). There is no signup UI; keep "Allow new users to sign up" off in Supabase.
- **Slugs are generated from the name on create and never change on edit**, so future `/fruit/[slug]` URLs stay stable.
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
- **Database is Supabase (Postgres).** Don't add an ORM. Only the publishable key lives in this project (`.env.local`, see `.env.example`) — never the secret/service_role key. Row Level Security is the real write protection: schema changes go in a new numbered file under `supabase/migrations/`.
- Keep scope tight: don't build cart, checkout, customer accounts, search, or detail pages unless asked. (Admin-only auth exists; there is no customer-facing auth.)
- Don't commit unless asked.

## Roadmap

1. ~~Styling~~ (done: Tailwind, brutalist front page)
2. Product images (add an optional `imageUrl` to `Fruit`)
3. Fruit detail pages (`/fruit/[slug]`)
4. ~~Real database behind `src/lib/`~~ (done: Supabase, read path)
5. ~~Admin panel: Supabase Auth login + full CRUD on fruits (gated by the `admins` table / `is_admin()` + RLS)~~ (done: `/admin`)
