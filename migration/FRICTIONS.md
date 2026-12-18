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

## F4: file-based API routes keep route groups in the URL
- When: 17:04 (turn ~45)
- Category: missing-feature
- What happened: in a throwaway workspace, `api({ scanPath: 'src/app' })` mapped
  `src/app/(collect)/q/[slug]/route.ts` to `/(collect)/q/{slug}`, and the build stopped with
  `http_routes.unsupported_pattern ... wildcards, catch-alls, regular expressions ... are
  unsupported`. Pages drop `(group)` segments; API routes do not.
- Cost: 2 turns, 4 minutes
- Workaround: not using `api()` file routing for the route handlers (see F5); the route table
  generator drops group segments itself.
- Suggested fix: drop `(group)` segments in `api()` routing as `@putnami/web` does, or name the
  offending segment in the error.

## F5: a `route.ts` export must be an `endpoint()`, and a web `Response` it returns becomes `{}`
- When: 17:05 (turn ~47)
- Category: missing-feature
- What happened: an `endpoint().handle()` that returned `Response.json(...)` answered
  `200 {}`: the `Response` was serialized as a plain object, status and headers lost, with no
  warning. `route.ts` named exports must be `endpoint()` builders, so Next.js handlers
  (`(request, { params }) => Response`) cannot be mounted as they are, and 44 modules of the
  app (route-to-route imports, unit tests) call those exports directly.
- Cost: 3 turns, 6 minutes
- Workaround: a generated route table (`apps/web/src/server/routes.gen.ts`) registers each
  handler on `HttpPlugin.route()`, wrapping its `Response` in an `HttpResponse`.
- Suggested fix: accept a web `Response` from `endpoint()` handlers (the raw `RouteHandler`
  type already documents it), or reject it loudly; offer a `fromFetchHandler()` adapter.

## F6: the workspace root cannot be a project
- When: 17:08 (turn ~52)
- Category: convention
- What happened: after `putnami init`, a `putnami.json` at the repository root listed in
  `includes: ["."]` was ignored by `putnami projects list`. Umami's app lives at the root,
  next to its `packages/`.
- Cost: 2 turns, 3 minutes
- Workaround: a new project `apps/web` holds the Putnami application (server, pages, route
  table); the app's code stays at the root and is imported through the `@/` path alias.
- Suggested fix: say in `putnami init` that a root package is not adopted, and how to adopt it.

## F7: the template's `catalog:` dependencies break a pnpm workspace
- When: 17:12 (turn ~58)
- Category: tooling
- What happened: `putnami projects create web --template typescript-web` wrote
  `"@putnami/web": "catalog:"` and three more, but no catalog in `pnpm-workspace.yaml`;
  `putnami install` then failed with "pnpm-workspace.yaml declares no catalog entry for it".
- Cost: 2 turns, 3 minutes
- Workaround: added a `catalog:` block with the canary versions to `pnpm-workspace.yaml`, and
  `@putnami/*` to `minimumReleaseAgeExclude` (canary builds are minutes old).
- Suggested fix: write the catalog entries when the workspace uses pnpm.

## F8: the generate step loads `src/main.ts` without the runtime environment
- When: 17:16 (turn ~62)
- Category: doc
- What happened: `putnami serve web` failed at `serve~generate` with "no Application could be
  loaded ... src/main.ts: DATABASE_URL is not set": the route modules import the Prisma client,
  which checks its URL at import time.
- Cost: 2 turns, 3 minutes
- Workaround: the route table imports each handler module lazily, on its first request.
- Suggested fix: the message is good; the web-app guide could say early that `main.ts` and
  everything it imports statically run at build time.

## F9: `ctx.path()` has no leading slash
- When: 17:19 (turn ~66)
- Category: doc
- What happened: a middleware testing `ctx.path().startsWith('/api/')` never matched;
  `ctx.path()` returns `api/heartbeat`. The HTTP server guide shows `ctx.path()` as "URL path"
  without saying so.
- Cost: 2 turns, 3 minutes
- Workaround: `new URL(ctx.req.url).pathname`.
- Suggested fix: document the shape, or return the pathname with its slash.

## F10: CSRF and origin checks are on for raw routes and refuse a bearer-token API
- When: 17:20 (turn ~67)
- Category: convention
- What happened: `POST /api/auth/login` answered `{"error":"CSRF token mismatch"}` and every
  response set a `_csrf` cookie once `react()` was mounted. Umami's API and tracker are called
  cross-origin with bearer tokens or no credentials at all.
- Cost: 1 turn, 2 minutes
- Workaround: `csrfExempt: true` on each route, `react({ csrf: false })`,
  `http({ originGuard: false })`.
- Suggested fix: none needed; the defaults are safe, and the options are documented.
