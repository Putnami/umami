# Oracle

The oracle is the set of tests the migrated app must pass unchanged. It was made green
against the Next.js app before any migration change, and committed as the milestone
"oracle".

| Suite | Files | Tests | Server |
| --- | --- | --- | --- |
| API integration | `tests/api/*.spec.ts` (`playwright.api.config.ts`) | 279 | port 3100, database `umami` |
| Browser E2E | `tests/e2e/*.spec.ts` (`playwright.config.ts`) | 101 (39 existing + 62 added) | port 3200, database `umami_e2e` |
| Unit | `src/**/*.test.ts(x)` (`vitest`) | 1559 | none |

The E2E suite gets its own database because `admin.setup.ts` replaces the admin password,
which the API suite logs in with.

## Added characterization tests

- `tests/e2e/oracle-http.spec.ts`: the redirects and rewrites of `next.config.ts`
  (status 307 and location), the API CORS headers, the CORS preflight on `/api/send`, the
  content security policy on pages, the tracker and recorder script headers, static files,
  the not-found page (status 404) and an unknown API route.
- `tests/e2e/oracle-pages.spec.ts`: 29 pages render with their document title inside the
  app shell (global, settings, admin and website pages), the `/teams/:teamId/*` rewrite,
  the session modal (parallel and intercepted routes), client navigation, the root
  redirect, logout, and the login gate and form.
- `tests/e2e/oracle-tracker.spec.ts`: the real tracker script, on a page, posts a pageview
  and a custom event to `/api/send`, and the stats and metrics show them.
- `tests/e2e/oracle-share.spec.ts`: public share pages by slug, a shared section by path,
  the single-section redirect and an unknown slug.

## Changes to existing test files, before the oracle commit

- `tests/api/event-data.spec.ts`: the event-data values endpoint returns a `grandTotal`
  field the test did not expect; the assertion now uses `objectContaining`. Unrelated to
  Next.js: it failed on the starting commit.
- `playwright.config.ts`: `PLAYWRIGHT_CHROMIUM_PATH` selects a preinstalled browser of
  another revision (the machine has no browser matching the pinned Playwright).

## Running it

```sh
# PostgreSQL 16 on localhost:5432 with databases umami and umami_e2e (user umami/umami).
# Environment (.env): DATABASE_URL, APP_SECRET, TWO_FACTOR_ENCRYPTION_KEY,
# DISABLE_BOT_CHECK=1, DISABLE_TELEMETRY=1, DISABLE_UPDATES=1, MCP_ENABLED=1, SKIP_BUILD_GEO=1
PLAYWRIGHT_BASE_URL=http://localhost:3100 pnpm exec playwright test -c playwright.api.config.ts
PLAYWRIGHT_CHROMIUM_PATH=/opt/pw-browsers/chromium PLAYWRIGHT_BASE_URL=http://localhost:3200 \
  PLAYWRIGHT_SKIP_WEB_SERVER=1 pnpm exec playwright test --trace off
pnpm exec vitest run
```
