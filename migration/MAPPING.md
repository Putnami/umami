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

## M2: `src/app/**/route.ts` (163 handlers) → endpoints under `src/api/` and `src/routes/`
- Tool: `putnami next migrate <file> --to apps/web --apply`, run once per route in a loop
  (8 minutes for 163 routes). Handled by the tool: the move of each handler with its
  `contract.generated.ts`, `schema.ts` and `route.test.ts`; the `handleGET` + `endpoint()`
  wrapper; `params` as a promise; `NextResponse` → `Response`; dropping `dynamic`; copying
  every shared module the routes import (lib, queries, permissions, generated Prisma client);
  adding 11 packages to `apps/web/package.json`; rewriting named imports of a moved route.
- Manual fixes: lazy Prisma client (F8), namespace and dynamic imports of moved routes (F9),
  static imports for the bundler (F10), a cast in `cors.ts`.
- Not covered: `/.well-known/vercel/flags` (a hidden directory, "No counterpart"; the Vercel
  toolbar's flag endpoint, left on Next.js).
- Oracle (production executable + bridge to `next start` for pages): 290 passed, 47 passed.

## M3: `next.config.ts` `headers`, `redirects`, `rewrites` → `src/lib/next-config.ts`
- Tool: `putnami next plan` names the counterpart of each key; the code is by hand (not
  covered by `migrate`): a header middleware applying the rules on the way out, a redirect
  middleware (307, query kept), and `http().rewrite()` for the internal rewrites
  (`/api/reports/*` → `/compat/...`, `/telemetry.js`, `/teams/:id/*`, `COLLECT_API_ENDPOINT`,
  `API_URL`, `TRACKER_SCRIPT_NAME`). The external rewrites (`TRACKER_SCRIPT_URL`, cloud mode)
  are not ported: they proxy another origin.
- Trap: Putnami's own security headers (`X-Content-Type-Options`, its CSP) are set before the
  middleware runs, so the app's CSP overrides the framework's on the way out.

## M4: The move itself → `src/lib/next-bridge.ts` + `migration/serve-putnami.sh`
- From the skill (`oracle.md#during-the-move`), copied as given; worked unchanged. The runner
  starts `next start` on `$PORT+1000` and the Putnami executable on `$PORT`.
