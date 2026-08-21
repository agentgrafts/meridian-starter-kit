export const handbook = `# Meridian Starter Kit

A **starter monorepo** for a serious product: apps for web and API, packages for UI and shared code.

## Layout

\`\`\`
apps/web          @meridian/web — console source is at repo-root src/
src/              Vite + React 19 console (TanStack Start)
apps/api          Product HTTP API — /api/v1/* (copy a route to extend)
packages/ui       Radix primitives, Tailwind, shadcn-style API
packages/shared   cn(), ThemeProvider, i18next
packages/config   TypeScript / ESLint / Vitest
server/           Preview/PWA platform glue — not the product API
\`\`\`

Add another app later as \`apps/<name>\` and register it in the root \`workspaces\` array. Keep feature code out of \`packages/ui\`.

## Style contract

- Tailwind utilities own layout and local spacing
- CSS variables own color semantics
- \`ThemeProvider\` sets \`data-theme\` and the \`dark\` class on \`<html>\`
- Three themes: **dark**, **paper** (warm), **white** — preference persists in localStorage
- Type scale: DM Sans (display/body) + IBM Plex Mono (code)
- \`cn()\` merges class names
- Responsive work starts at \`md\`, then \`lg\`, \`xl\`

## UI kit

Every primitive in \`packages/ui\` is a presentation component. No product logic. Import from \`@meridian/ui\`.

## API

\`apps/api\` is the starter backend. Same handler is mounted on the web origin at \`/api/v1\` and can run standalone on \`:8787\` via \`npm run dev:api\`. Open \`GET /api/v1\` for a live route catalog.

## Auth

Sign-in is real. Google and X go through Better Auth at \`/api/auth/*\`. The console stays usable as a guest.
`;
