# `server/` is not the product API

This directory is **preview / PWA host glue** (install page, manifest, Open Graph). Nitro picks it up because `vite.config.ts` sets `serverDir: "./server"`.

Do not put business routes here. The product backend lives in `apps/api`.

| Layer | Path |
| --- | --- |
| Product HTTP API | `apps/api` → `/api/v1/*` |
| Auth | `apps/web/src/routes/api/auth` |
| Web console | `apps/web/src` |

Start a new backend feature in `apps/api/src/app.ts`. Run it in-process on the web origin, or standalone with `npm run dev:api`.
