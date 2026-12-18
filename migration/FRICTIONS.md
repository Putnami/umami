# Frictions

Frictions met while migrating Umami from Next.js to Putnami TypeScript, one entry per
friction, written when it happened. Times are UTC, on 2026-12-18.

## F1: the repository pins a pnpm version that is not installed
- When: 16:53 (turn ~8)
- Category: environment
- What happened: `pnpm install` failed with "This project is configured to use 12.3.4 of
  pnpm"; the machine had pnpm 10.28.0 (`engines.pnpm` in `package.json`).
- Cost: 1 turn, 1 minute
- Workaround: `npm i -g pnpm@12.3.4`.
- Suggested fix: none for Putnami; this is the starting repository's constraint.

## F2: the pinned Playwright expects a browser build that is not installed
- When: 16:58 (turn ~14)
- Category: environment
- What happened: the browser suite failed with "Executable doesn't exist at
  /opt/pw-browsers/chromium_headless_shell-1255/...": the repository pins a newer
  Playwright than the machine's pre-installed browsers (build 1243).
- Cost: 1 turn, 2 minutes
- Workaround: symlinked the 1255 browser directories to the installed 1243 builds
  (machine-level, no repository change).
- Suggested fix: none for Putnami.

## F3: one existing API test was stale on the starting commit
- When: 16:56 (turn ~12)
- Category: environment
- What happened: `tests/api/event-data.spec.ts` expected `{ value, total }` rows from
  `GET /api/websites/{id}/event-data/values`; the app returns `{ value, total, grandTotal }`.
  The suite was red on Next.js before any change.
- Cost: 1 turn, 2 minutes
- Workaround: the assertion now uses `expect.objectContaining`, committed with the oracle,
  before any migration change.
- Suggested fix: none for Putnami.
