# Mapping

Each Next.js construct met in Umami, its Putnami counterpart, and how it was handled:
**plan/migrate** (handled by `putnami next plan` / `putnami next migrate`), **manual fix**
(the tool handled it, with a fix by hand), or **not covered** (done by hand).

## M0: The oracle
- Suites: `tests/api` (Playwright request-only, 279 tests, plus `oracle-http.spec.ts`, 11 tests)
  and `tests/e2e` (Playwright browser, 39 tests, plus `oracle-pages.spec.ts`, 8 tests).
- Runner: `SERVER_CMD='<serve on $PORT>' migration/oracle.sh all`.
- On Next.js (`next start`): 290 passed, 47 passed.
- Added: `oracle-http.spec.ts` pins the HTTP surface Next.js provides around the route
  handlers (redirects of `next.config.ts`, CORS/cache/CSP headers, tracker and recorder script
  headers, `/telemetry.js` rewrite, static files, page routes answering HTML, 404s, `/p` and
  `/q` collection shortcuts). `oracle-pages.spec.ts` pins page behavior in a browser (root
  redirect, document titles from nested metadata templates, redirects, dynamic segments,
  not-found page, public share page).
- Auth/login, `/api/send`, reports, stats and shares at the API level were already covered by
  `tests/api` (auth, collection, reports, analytics, shares specs).

## M1: The repository root → a Putnami workspace with the app in `apps/umami`
- Tool: `putnami init --from next --mode delegate --apply` (after moving `tests/e2e` to `e2e`).
- Handled by the tool: the move of the app and its configs, the root `package.json` delegating
  scripts, `pnpm-workspace.yaml` (already `**`), the workspace files, the skill.
- Manual fixes: see F3, F4 and F5 (suite location, API suite config, paths to `packages/`,
  shared Biome config). Oracle after the move on `next start`: 290 passed, 47 passed.
