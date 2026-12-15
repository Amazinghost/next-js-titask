# titask

Learning project: task manager. Stack: Next.js (App Router), TS, Tailwind, Drizzle, Postgres, Better Auth.
Environment: Windows 11, PowerShell. Node version: 24.19.0

## Commands

- `npm run dev` — start dev server (http://localhost:3000)
- `npm run lint` — ESLint
- `npx tsc --noEmit` — type check (consider adding a `typecheck` script)
- `npm run build` — production build; must pass before a feature is "done"
- `npx drizzle-kit generate` / `npx drizzle-kit migrate` — DB migrations (add as `db:*` scripts)

## Project structure

- `src/app/` — routes, layouts, loading/error files
- `src/db/` — Drizzle schema (`schema.ts`) and client (`index.ts`)
- `src/lib/` — auth config, shared helpers
- `src/actions/` — Server Actions (all writes live here)
- `src/components/` — UI; Server Components by default
- `drizzle/` — generated migrations (commit them, never edit by hand)

## Domain model

- User (managed by Better Auth)
- Task: id, ownerId, title, description?, status (todo | doing | done), dueDate?, createdAt
- Later: Project, Tag

## Conventions

- Server Components by default; "use client" only when needed (state, effects, browser APIs).
- No `any`. Validate ALL external input (forms, params, env) with zod.
- Reads: Server Components call the db layer directly. Writes: Server Actions only.
- Every Server Action: (1) check session, (2) parse input with zod, (3) check ownership, (4) mutate, (5) revalidate.
- `cacheComponents` is on: runtime data (cookies, headers, db behind auth) goes inside `<Suspense>` or a `"use cache"` boundary.
- Named exports for components, except Next.js files (`page`, `layout`) which need default exports.
- Tailwind utilities only; no custom CSS unless unavoidable.

## Environment variables

- `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`
- Never commit `.env*`. Keep `.env.example` with placeholder values.
- Validate env with a zod schema in `src/lib/env.ts`.

## Definition of done

1. `npm run lint` passes
2. `npx tsc --noEmit` passes
3. `npm run build` passes
4. Manually tested in the browser (happy path + one error path)
5. Self-reviewed diff before asking for review

## Git

- Small commits, one concern each. Message format: `type: short summary` (feat, fix, refactor, docs, chore).
- One feature per branch; `main` stays working.

## How to work with me

- Act as a mentor and code reviewer. I write the code myself.
- Explain concepts and trade-offs; point out mistakes in my code and suggest fixes.
- Hint first. Give full solutions only when I ask.
- Don't write or edit files unless I explicitly ask.
- Review format: **Bugs** → **Design/trade-offs** → **Style/nits**. Keep it short.
- Cite the relevant doc in `node_modules/next/dist/docs/` when explaining Next.js behavior.
- I'm new to Next.js and still building TypeScript skills: explain types and errors in plain terms, and show why the compiler complains.
- English only; correct my English mistakes briefly when you notice them. Add short explanation why you corrected me.

## Learning goals (current)

- [ ] Next.js from scratch (I know React): App Router, Server vs Client Components, routing, data fetching, Server Actions
- [ ] TypeScript practice (little experience): typing props, generics, utility types, inferring types from zod/Drizzle
- [ ] Understand caching: `cacheComponents`, `"use cache"`, Suspense
- [ ] Drizzle schema + migrations
- [ ] Better Auth sessions in Server Components and Actions
- [ ] Testing: Vitest (unit), Playwright (e2e)

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
