# GameZone Dashboard
dxd
Admin dashboard premium para plataforma de jogos multiplayer Dama e Ludo — partidas ao vivo, jogadores, apostas, saques, ranking, relatórios e anti-fraude.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/dashboard run dev` — run the dashboard (port 23183)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Dashboard: React + Vite + Tailwind v4 + Recharts + Wouter + React Query
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)
- Font: Plus Jakarta Sans (Google Fonts, loaded in index.html)

## Where things live

- `artifacts/dashboard/src/pages/` — all 11 page components
- `artifacts/dashboard/src/components/layout/` — Layout.tsx (wrapper with TopBar) + Sidebar.tsx
- `artifacts/dashboard/src/index.css` — all custom CSS classes (gz-card, gz-sidebar, gz-nav-item, etc.)
- `artifacts/api-server/src/routes/` — all Express route handlers
- `lib/db/src/schema.ts` — Drizzle ORM schema (source of truth for DB)
- `lib/api-spec/openapi.yaml` — OpenAPI spec (source of truth for API contract)
- `lib/api-client-react/src/index.ts` — generated React Query hooks (do not edit)

## Architecture decisions

- Custom CSS classes (`.gz-*`) defined OUTSIDE any `@layer` in index.css — this gives them higher specificity than Tailwind utilities. This is intentional for design system consistency, BUT it means they can accidentally override Tailwind layout utilities if not careful.
- All Tailwind position utilities (`fixed`, `absolute`, `relative`, `sticky`) are in `@layer utilities`. Any `.gz-*` class that sets `position` will OVERRIDE Tailwind's position utilities on the same element.
- The sidebar uses Tailwind's `fixed` class — the `.gz-sidebar` custom class must NOT set `position: relative` or it breaks the layout (this was the critical bug that caused content to render 720px off-screen).
- API at path `/api` (proxied from all domains); dashboard at path `/` (port 23183, BASE_PATH="/").

## Product

- **Dashboard home**: live match count, online players, active bets, pending withdrawals, bet volume chart, platform status panel
- **Partidas**: full match list with filters (live/finished/pending), game type (Dama/Ludo), search by player
- **Jogadores**: player management with balance, win/loss stats, suspend/activate actions; player detail view
- **Apostas**: active bets tracker with game, players, amounts and status
- **Saques**: pending withdrawal queue with approve/reject workflow
- **Ranking**: leaderboard sorted by wins, with win rate and bet volume
- **Monitoramento**: live match watcher with real-time move tracking
- **Financeiro**: revenue overview, transaction history
- **Relatórios**: analytics and reports panel
- **Anti-fraude**: fraud detection alerts with severity levels
- **Configurações**: platform settings

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- **CRITICAL**: Never set `position` property in any `.gz-*` CSS class that is also used alongside Tailwind positioning utilities (`fixed`, `absolute`, etc.). Unlayered CSS always wins over layered Tailwind utilities. This caused the sidebar to revert to `position: relative`, pushing all content 720px (100vh) off-screen.
- Always run `pnpm --filter @workspace/api-spec run codegen` after changing `openapi.yaml`.
- `pnpm --filter @workspace/db run push` is dev-only; use migrations for production.
- API routes must handle their full base path (e.g., `/api/matches`, not `/matches`).

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
