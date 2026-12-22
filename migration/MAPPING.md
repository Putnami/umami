# Mapping: Next.js constructs met in Umami, and their Putnami counterparts

One entry per construct. **Tooling** says what `putnami next plan` and `putnami next migrate`
did with it: *handled* (the command did it and the oracle passed with no further change),
*manual fix* (the command did part of it, or listed it, and a hand change finished it), or
*not covered* (the command neither did nor named it, or named it as having no counterpart).
Versions: CLI `0.8.0-20261222125010-ab276918e`, `@putnami/next` `0.7.2-20261222110823-4b1b7f687`,
framework packages `0.8.0-20261222135559-f2e743d7c`.

## M1: Next.js app at the repository root → Putnami workspace with the app under `apps/`
- Files: the whole repository (2208 files)
- Before: `package.json`, `next.config.ts`, `src/`, `tests/` at the root
- After: `putnami.workspace.json` at the root; `putnami init --from next` moved the app to `apps/umami`, kept `tests/` and the Playwright configs at the root; the target project is `apps/web`
- Kind: mechanical
- Tooling: manual fix (root `package.json` lost `"type": "module"`, F5; two path rewrites it announced were not made, F6)
- Cost: 6 turns, 10 minutes
- Notes: the standalone output moved to `.next/standalone/apps/umami/` (F8).

## M2: `app/api/**/route.ts` → `src/api/**/route.ts` with `endpoint()`
- Files: 149 route handlers under `/api`
- Before: `export async function GET(request: Request, { params }) { ... }`
- After: `export async function handleGET(request, { params }) { ... }` and `export const GET = endpoint().handle(ctx => handleGET(ctx.req, { params: Promise.resolve(ctx.params) }))`; `main.ts` mounts `api({ prefix: '/api' })`
- Kind: mechanical
- Tooling: handled (163 moves in one loop, 9 minutes; the API oracle passed at its first run)
- Cost: 2 turns, 10 minutes (mostly waiting)
- Notes: contracts, schemas and tests beside a route moved with it; imports of a moved route's `GET`, the MCP dispatcher's dynamic imports included, became `handleGET`.

## M3: route handlers outside `/api` → `src/routes/` with a second `api({ scanPath })`
- Files: 14 (`/p/[slug]`, `/q/[slug]`, `/mcp`, 11 under `/compat/api/...`)
- Before: `src/app/(collect)/p/[slug]/route.ts`
- After: `src/routes/p/[slug]/route.ts`; `.use(api({ scanPath: resolve(import.meta.dir, 'routes') }))`
- Kind: mechanical
- Tooling: handled (the second `api()` written by hand, as the plan says)
- Cost: in M2

## M4: route segment config (`export const dynamic = 'force-dynamic'`) → dropped
- Files: 4 route handlers, 2 pages
- Kind: mechanical
- Tooling: handled

## M5: `NextResponse.json` / `NextResponse.redirect` → `Response`
- Files: 3 (`/p`, `/q`, a helper)
- Before: `return NextResponse.redirect(link.url);`
- After: `return Response.redirect(link.url, 307)` equivalent written by the codemod
- Kind: mechanical
- Tooling: handled

## M6: route under a hidden directory (`.well-known/vercel/flags`) → middleware in `main.ts`
- Files: 1
- Before: `export const GET = createFlagsDiscoveryEndpoint(async () => getProviderData(flags))` (`flags/next`)
- After: `src/lib/flags-discovery.ts`, a middleware answering `GET /.well-known/vercel/flags` with `verifyAccess` and `version` of `flags`
- Kind: rewrite
- Tooling: not covered (the plan names it under "No counterpart": serve it from `main.ts` by hand)
- Cost: 2 turns, 4 minutes
- Notes: `flags/next` imports `next/headers`; `evaluate()` was replaced by calling each flag (none is declared).

## M7: `next.config` `headers` → `httpConfig` middleware and `useSecurityHeaders()`
- Files: `next.config.ts`, `docker/proxy.ts` (the runtime middleware the Docker image copied in place)
- Before: CORS headers on `/api/:path*`, CSP and `X-DNS-Prefetch-Control` on `/:path*`, tracker headers on `/script.js` and `/recorder.js`
- After: `src/lib/http-config.ts` sets them on the answer of `next()`; `http().useSecurityHeaders({ contentSecurityPolicy, frameOptions: false, strictTransportSecurity: false, permissionsPolicy: false })`
- Kind: guided
- Tooling: manual fix (the plan names the key and its counterpart; the Docker middleware and the different default security headers are not named, F11)
- Cost: 4 turns, 10 minutes

## M8: CORS preflight of route handlers → explicit `OPTIONS` answer
- Before: Next.js answered `OPTIONS` of a route handler with 204, `Allow` and the configured headers
- After: `httpConfig` answers `OPTIONS` under `/api` with 204 and the CORS headers
- Kind: guided
- Tooling: not covered

## M9: `next.config` `redirects` → middleware
- Files: `next.config.ts` (6 redirects)
- After: a table of patterns in `httpConfig` answering 307 with a path-only `Location`
- Kind: guided
- Tooling: manual fix (named by the plan, written by hand)

## M10: `next.config` `rewrites` → `http().rewrite()`
- Files: `next.config.ts` (legacy reports, `/telemetry.js`, `/teams/:teamId/*`, `COLLECT_API_ENDPOINT`, `API_URL`, `TRACKER_SCRIPT_NAME`)
- After: one `RequestRewrite` in `http-config.ts`; the external ones (`TRACKER_SCRIPT_URL`, the Cloud script) fetch the other origin in the middleware
- Kind: guided
- Tooling: manual fix (named by the plan, written by hand)
- Notes: a rewrite to a page path works on this release (`/teams/:teamId/websites` renders the websites page, data requests included); earlier runs needed alias pages.

## M11: `next.config` `env` → `putnami.react.public` in `conf/.env.yaml`
- Files: 39 modules read `process.env.basePath`, `cloudMode`, `cloudUrl`, `currentVersion`, ...
- After: the nine names declared with literal values (the defaults)
- Kind: guided
- Tooling: manual fix (the plan names every value and module; values must be literals, F16)
- Cost: 1 turn, 2 minutes

## M12: `next.config` `basePath` → dropped
- Tooling: handled as the plan says (dropped); the client still prefixes the URLs it builds with `basePath`, empty by default.

## M13: `instrumentation.ts` → `register()` called by `serve.ts`
- Before: `register()` checks `APP_SECRET` outside `PHASE_PRODUCTION_BUILD`
- After: `register()` in `main.ts`, skipped under `PUTNAMI_START_CHECK` (F23)
- Kind: guided
- Tooling: manual fix (named by the plan under files no route reaches)

## M14: module-level runtime reads → created on first use
- Files: `src/lib/prisma.ts` (and eight modules the plan named, which needed no change since they do not throw)
- Before: `const client = globalThis.prisma || getClient();`
- After: `resolveClient()` on first use; the default export's `client` is a getter
- Kind: guided
- Tooling: manual fix (Prisma not named by the plan, F10)
- Cost: 3 turns, 6 minutes (the first version, a `Proxy`, broke unit test mocks)

## M15: pages that read only params → `page().render()` with `useParams()`
- Files: 52 pages
- Before: `export default async function ({ params }) { const { websiteId } = await params; return <EventsPage websiteId={websiteId} />; }`
- After: `export default page().render(function () { const { websiteId } = useParams<...>(); return <EventsPage websiteId={websiteId} />; });`
- Kind: mechanical
- Tooling: handled

## M16: page `metadata` titles and layout title templates → `<Title>`
- Files: 60 pages, 5 layouts
- Before: `export const metadata: Metadata = { title: 'Events' }` under a layout with `template: '%s | Umami'`
- After: `<Title>Events | Umami</Title>` rendered by the page; the layout renders its default title
- Kind: mechanical (a script did it)
- Tooling: manual fix (left by hand; the reference says the codemod does it, F14)
- Cost: 3 turns, 6 minutes

## M17: async server pages → `loader.ts` + `useLoaderData()`
- Files: 5 pages (link, link edit, pixel, pixel edit, test console)
- Before: `const link = await getLink(linkId); if (!link || link.deletedAt) return null;`
- After: `loader.ts` returns `{ exists }`; the page renders the component when it exists
- Kind: guided
- Tooling: manual fix (listed as left by hand)
- Cost: 1 turn, 3 minutes

## M18: async server layout → `layout.loader.ts` + `useLoaderData()`
- Files: `(main)/websites/[websiteId]/layout.tsx`
- After: the loader checks the website; the layout renders `<WebsiteLayout><Outlet /></WebsiteLayout>`
- Kind: guided
- Tooling: manual fix

## M19: root layout (`<html>`, `next/font/google`, `next/headers`, `connection()`, `generateMetadata`) → `layout().render()` with a loader
- Files: `src/app/layout.tsx`
- After: `layout.loader.ts` reads `getConfig()` and the flags per request; the layout renders `<Lang>`, `<Title>`, `<Favicon>`, `<Meta>`, and adds the icon links with `documentHelper()`
- Kind: rewrite
- Tooling: manual fix (listed, with its rules)
- Cost: 2 turns, 5 minutes
- Notes: `metadataBase` dropped (no Open Graph images).

## M20: `next/font/google` (Inter) → `@font-face` on a self-hosted file
- After: the latin subset the Next.js build had downloaded, in `public/fonts/`, with `--font-inter`
- Kind: guided
- Tooling: manual fix

## M21: layouts that read only `children` → `layout().render()` with `<Outlet />`
- Files: 4 (`(main)`, `admin`, `settings`, `share/[slug]` after its params moved to `useParams()`)
- Kind: mechanical
- Tooling: handled (three), manual fix (`share/[slug]`, async)

## M22: `error.tsx` and `not-found.tsx` → `error().render()` with `useRouteError()`, `notFound().render()`
- Files: 2
- Kind: guided
- Tooling: manual fix (`error.tsx` listed; `not-found.tsx` skipped because the template's existed, F15)

## M23: `notFound()` and `redirect()` of `next/navigation` in a page
- Files: 3 pages (`boards/[boardId]` redirect, `google-ads` and `search-console` not found)
- After: the redirect thrown from the page's loader; the not-found UI rendered in place, the website layout stepping aside on those paths (F20)
- Kind: guided
- Tooling: manual fix (listed)

## M24: `next/navigation` hooks → `src/lib/navigation.ts` over `@putnami/web`
- Files: 21 modules
- Tooling: handled (the codemod wrote the module and rewrote the imports); unit test mocks not rewritten (F25)

## M25: `next/link` → `Link` of `@putnami/web`
- Files: 1 wrapper (`components/common/Link.tsx`) that every link uses
- Tooling: manual fix (import changed, props not, F12)

## M26: `next/script` → `Script` of `@putnami/web`
- Files: 2
- Tooling: handled (the page CSP already allowed the app's own script)

## M27: parallel route slot `@modal` with intercepting routes → no counterpart
- Files: 3 (`@modal/default.tsx`, `(.)sessions/[sessionId]`, `(.)replays/[sessionId]`)
- After: a client navigation to a session or a replay renders its page
- Tooling: not covered (named as having no counterpart; accepted gap, F26)

## M28: `next-intl` → `use-intl`
- Files: 14 modules, `src/i18n/request.ts`
- Before: `import { useTranslations } from 'next-intl'`, `<NextIntlClientProvider>`
- After: `import { useTranslations } from 'use-intl'`, `<IntlProvider>`; the plugin and `i18n/request.ts` dropped
- Kind: mechanical
- Tooling: not covered (F17)

## M29: `public/` → the project's `public/` with `staticFiles()`
- During the move: `options.generate.assets` copied the Next.js app's folder into `.gen/public`; at the end the folder moved
- Tooling: manual fix (named by the plan)

## M30: build pipeline (`npm-run-all ... build:app` with `next build`) → `build:assets` then `putnami-build`
- Files: `package.json`, `scripts/`, rollup configs, Prisma, the OpenAPI generator (whose discovery now scans `src/api`)
- Tooling: not covered (F21, F22)

## M31: `next start` / standalone `server.js` → the compiled executable
- Files: `scripts/start-docker.sh`, `scripts/start-env.js` (deleted), `Dockerfile`, `docker-compose.test.yml`
- After: `scripts/start-server.js` starts `dist/serve.bundled-<platform>-<arch>`; the Dockerfile builds it from the workspace root and copies it with `.gen/public` (not verified: no Docker here)
- Tooling: not covered

## M32: Vitest unit tests of Next.js code
- Files: 9 tests (route imports, `next/navigation` mocks, a `next.config` test, two components)
- Tooling: manual fix (F25)

## M33: the characterization oracle
- Files: `tests/api`, `tests/e2e`
- Notes: assertions unchanged since the oracle commit. Six import lines of helpers the suites take from the app (`src/lib/crypto`, `src/lib/analytics-query`) changed path twice: rewritten by the adoption to `apps/umami/src/lib/...`, then by hand to `apps/web/src/lib/...` when the Next.js app was deleted.
