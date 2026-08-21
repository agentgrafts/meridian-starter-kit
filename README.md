<p align="center">
  <img src="apps/web/public/favicon.svg" width="72" height="72" alt="Meridian mark" />
</p>

<h1 align="center">Meridian Starter Kit</h1>

<p align="center">
  A typed <strong>monorepo starter</strong> for client apps, HTTP APIs, and a shared UI kit.<br />
  Clone it, then build.
</p>

<p align="center">
  <a href="./README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a>
</p>

<p align="center">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white" />
  <img alt="React 19" src="https://img.shields.io/badge/React-19-087ea4?style=flat-square&logo=react&logoColor=white" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" />
  <img alt="License: Apache-2.0" src="https://img.shields.io/badge/License-Apache--2.0-green?style=flat-square" />
</p>

---

**Meridian** is the opening form of a serious product: one repo, clear package boundaries, shared tokens. The console, the API, and the Radix/shadcn-style kit ship together so you can start a real workspace instead of wiring tools from scratch.

Written by [Grok](https://grok.com).

## What’s inside

- **Apps** you can run and extend independently
- **Packages** for UI, i18n, theming, and shared types
- **Three color themes** — Dark, Paper, White
- **Type scale** — DM Sans + IBM Plex Mono
- **Auth** — Google / X via Better Auth (guest mode still works)
- **Demo API** at `/api/v1` with a living route catalog
- **en / zh** dictionaries via i18next

## Stack

| Layer | Choice |
| --- | --- |
| Console | React 19, Vite, TanStack Start / Router, TypeScript |
| UI | Radix UI, Tailwind CSS v4, shadcn-style primitives |
| Charts / motion | Recharts, Framer Motion, Lucide, Sonner |
| API | Fetch handler in `@meridian/api` (Zod validated) |
| Data | PGLite in preview, Postgres / Neon when `DATABASE_URL` is set |
| Test | Vitest, Node test runner |

## Repository layout

```
apps/web            Vite + React console (TanStack Start)
apps/api            Product HTTP API — mounted at /api/v1
packages/ui         Radix + Tailwind primitives (no product logic)
packages/shared     cn(), ThemeProvider, i18n
packages/config     TypeScript / ESLint / Vitest shared config
server/             Preview host / PWA middleware — not the product API
```

Add another app as `apps/<name>` and list it in the root `workspaces` array. Keep feature code out of `packages/ui`.

## Quick start

Requires **Node.js 22+** and npm.

```bash
git clone https://github.com/<your-org>/meridian-starter-kit.git
cd meridian-starter-kit
npm install
npm run dev
```

The console starts at [http://localhost:8080](http://localhost:8080).

| Command | What it does |
| --- | --- |
| `npm run dev` | Web app (also serves `/api/v1` on the same origin) |
| `npm run dev:api` | API only, standalone on port 8787 |
| `npm run build` | Production build |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run test:unit` | Vitest |
| `npm run lint` | ESLint |

## Apps

### `@meridian/web`

Marketing homepage, signed-in console, component catalog, settings.

Routes worth knowing:

- `/` — homepage
- `/app` — operations console (loads `GET /api/v1/dashboard`)
- `/app/components` — UI kit catalog
- `/login` — Better Auth

### `@meridian/api`

Copy a branch in [`apps/api/src/app.ts`](apps/api/src/app.ts) to add an endpoint. The same `handleApi` runs:

1. In-process on the web origin at `/api/v1/*`
2. Standalone via `npm run dev:api`

Open **`GET /api/v1`** for the live catalog. Included starters:

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/v1/health` | Liveness |
| `GET` | `/api/v1/dashboard` | Console payload |
| `GET` | `/api/v1/traffic` | Analytics series |
| `GET` | `/api/v1/orgs` | List organizations |
| `POST` | `/api/v1/orgs` | Create `{ name, plan? }` |

Auth stays at `/api/auth/*` in the web app. Keep `@meridian/api` free of React.

## Theming

`ThemeProvider` writes `data-theme` and the `dark` class on `<html>`. Preference is stored in `localStorage`.

| Theme | Intent |
| --- | --- |
| **Dark** | Near-black console |
| **Paper** | Warm cream |
| **White** | Pure white |

Switch from the homepage header, the console, or Settings.

## UI kit

Every export from `@meridian/ui` is a presentation primitive (Radix + Tailwind + shadcn-style API). Import it from apps; do not put business rules in the kit.

```ts
import { Button, Card } from "@meridian/ui";
import { cn } from "@meridian/shared";
```

## i18n

Dictionaries live in [`packages/shared/src/i18n.ts`](packages/shared/src/i18n.ts) (`en`, `zh`). `setLocale()` persists the choice.

## Contributing

Issues and pull requests are welcome.

1. Fork and create a branch
2. `npm install`
3. `npm run typecheck` and `npm run lint` before you push
4. Keep `packages/ui` free of product logic

## License

[Apache-2.0](./LICENSE) © Meridian contributors

## Credits

Designed and written with [Grok](https://grok.com).
