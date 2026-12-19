# Mapping: Next.js constructs to Putnami

One entry per Next.js construct met in Umami, its Putnami counterpart, and how it
was handled: **plan/migrate** (handled by `putnami next plan` / `putnami next migrate`
as is), **manual fix** (the tool did it, a hand edit was needed after), or
**not covered** (done by hand).

## M1: a Next.js app at the root of a pnpm workspace → `apps/umami-next` + a Putnami project `apps/web`
- Files: the whole app (sources, configs, tests, build scripts); `packages/*` and the pnpm workspace files stay at the root.
- Before: `/package.json` (the app), `/pnpm-workspace.yaml` (`packages: ['**']`), `/src/app/...`
- After: `/apps/umami-next/...` (the Next.js app, moved by `git mv`), `/apps/web` (`putnami projects create web --template typescript-web --path apps/web`), a minimal root `package.json`, a `catalog:` for `@putnami/*` in `pnpm-workspace.yaml`.
- Handled: **not covered** (adoption refuses, F5); then `putnami projects sync` adopted the moved app, and the catalog was written by hand (F7).
- Notes: two scripts reached `packages/` from the app root (`build:packages`, `generate-api-client.ts`) and now go two levels up. The lockfile keeps every direct version; the move only re-keys the importer.

## M2: `src/app/api/**/route.ts` (147 handlers) → `src/api/**/route.ts` endpoints under `api({ prefix: '/api' })`
- Files: 147 route handlers.
- Before: `export async function GET(request: Request, { params }: { params: Promise<{ websiteId: string }> }) { ... }`
- After: `export async function handleGET(...) { ...unchanged }` and `export const GET = endpoint().handle(fetchHandler((ctx) => handleGET(ctx.req, { params: Promise.resolve(ctx.params) } as unknown as Parameters<typeof handleGET>[1])));`
- Handled: **manual fix**. `migrate` did the move, the endpoint, the params, the dropped `dynamic` segment config, and copied the 156 shared modules the routes import (the first route copies most of `lib/`, `queries/`, `permissions/`). By hand: `export` on each handler function (callers and the MCP dispatcher need it), the `fetchHandler` adapter for 0.7.1 (F10), and imports of moved routes (F8).
- Notes: the body of each handler is unchanged; `lib/request.ts`, `lib/response.ts` and the queries are copied as they are.

## M3: route handlers outside `/api` (`(collect)/p/[slug]`, `(collect)/q/[slug]`, `mcp`) → a second scan root `src/routes` mounted without prefix
- Files: 3.
- Before: `src/app/(collect)/p/[slug]/route.ts` (`GET /p/:slug`), `src/app/mcp/route.ts`
- After: `src/routes/p/[slug]/route.ts`, `src/routes/mcp/route.ts`; `main.ts`: `.use(api({ scanPath: resolve(import.meta.dir, 'routes') }))`
- Handled: **manual fix**: `migrate` converted them into `src/api/...` (listed under "No counterpart"); moved by hand (F11).

## M4: `(compat)/compat/api/**` + the `rewrites` `/api/reports/:path*` → `/compat/api/reports/:path*` → plain routes under `src/api/reports/**`
- Files: 13 handlers and two rewrites.
- Before: a Next.js rewrite sent legacy `/api/reports/*` requests to `/compat/api/reports/*`.
- After: the handlers live at `src/api/reports/**` and `src/api/websites/[websiteId]/reports/route.ts`, served at the legacy URL directly; no rewrite.
- Handled: **manual fix** (`migrate` converted them, the move and the dropped rewrite are by hand).

## M5: `next.config.ts` `headers`, `redirects`, `rewrites` → an `http()` middleware and `http().rewrite()`
- Files: `next.config.ts` (6 redirects, 2 header groups plus the tracker ones, 5 conditional rewrites).
- Before: `async headers() { return [{ source: '/api/:path*', headers: apiHeaders }, ...] }`, `redirects: [{ source: '/settings', destination: '/settings/preferences', permanent: false }]`
- After: `lib/server/next-config.ts`: `nextConfigMiddleware` (a 307 for each redirect, the API CORS headers and the page CSP set on the way out, a 204 for an API preflight), and `rewritePath` for `http().rewrite()`; the `/teams/:teamId/:path*` page rewrite comes with the pages.
- Handled: **not covered** (the plan lists them under "No counterpart"; F11).
- Notes: the framework's default page CSP (`frame-ancestors 'none'`) is replaced by the app's own policy, which the oracle pins. Header names must be compared case-insensitively, or a proxied or Fetch response gets each header twice.

## M6: the `env` block of `next.config.ts`, read by server code → set on `process.env` at startup
- Files: 2 server reads (`process.env.currentVersion`, `process.env.basePath`).
- After: `lib/server/next-config-env.ts`, imported first by `main.ts`.
- Handled: **not covered** (the plan flags only client reads).

## M7: a module-level Prisma client → created on first use
- Files: `lib/prisma.ts`.
- Handled: **not covered** (F9). A three-line `Proxy`; the rest of the module is unchanged.
