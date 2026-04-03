# Schedule Life Frontend

React + Vite frontend scaffold with clean architecture boundaries for Cursor-driven development.

## Stack
- React 19 + TypeScript + Vite
- TanStack Router + TanStack Query
- Zustand (UI state)
- Zod (validation)
- Vitest + Testing Library + Playwright
- Tailwind CSS

## Architecture
Dependency direction:

`pages -> features -> entities -> shared`

Key folders:
- `src/app`: app shell, providers, router
- `src/pages`: route-level composition
- `src/features`: feature modules (auth, schedule)
- `src/entities`: domain entities
- `src/shared`: cross-feature primitives (config/http/ui)
- `src/test`: unit + e2e smoke tests

## Scripts
- `npm run dev` — start dev server
- `npm run build` — build production bundle
- `npm run lint` — run ESLint
- `npm run typecheck` — run TypeScript checks
- `npm run test -- --run` — run unit tests once
- `npm run test:e2e` — run Playwright tests
- `npm run ci` — lint + typecheck + unit + e2e

## Getting Started
```bash
npm install
npm run dev
```

## Smoke Tests
```bash
npm run test -- --run
npm run test:e2e
```
