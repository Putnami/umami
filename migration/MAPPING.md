# Mapping: Next.js constructs met in Umami and their Putnami counterparts

Each entry says whether `putnami next plan` / `putnami next migrate` **handled**
it (no edit after the tool), needed a **manual fix** after the tool, or did
**not cover** it (written by hand). Counts are over the Next.js app as it was
at the oracle commit: 164 route handlers, 62 pages (plus 2 intercepting routes), 6 layouts, 1 `error.tsx`,
1 `not-found.tsx`, 1 parallel route slot with 2 intercepting routes.

## M1: Adoption → a Putnami workspace with the app under `apps/umami`
- Files: the whole repository.
- Before: a Next.js app at the repository root, a pnpm workspace with `packages/api-client` and `packages/mcp`.
- After: `putnami init --from next` moves the app to `apps/umami`, keeps `tests/` and the Playwright configs at the root, adds root scripts that run the app's scripts in `apps/umami`.
- Kind: mechanical.
- Status: handled, with one manual fix: the API client generator formats a root package with Biome from the moved app and crashed Biome (F5).
- Notes: the adoption rewrote five import paths inside the oracle (F4).

## M2: Route handlers under `/api` → `endpoint()` in `src/api/**/route.ts`
- Files: 147 `src/app/api/**/route.ts`.
- Before: `export async function GET(request: Request, { params }) { ... }`
- After: `export async function handleGET(...) { ...unchanged }` and `export const GET = endpoint().handle((ctx) => handleGET(ctx.req, { params: Promise.resolve(ctx.params) } as ...))`; `main.ts` mounts `api({ prefix: '/api' })`.
- Kind: mechanical.
- Status: handled. All 147 moved in one `migrate src/app --apply`; the 190 operations of the API suite pass unchanged.
- Notes: the app's OpenAPI generator scanned the literal `src/app/api` (F13); `main.ts` wiring was listed under "Left by hand" and written by hand (2 lines).

## M3: Route handlers outside `/api` → `src/routes/**/route.ts` served without prefix
- Files: 17: `(collect)/q/[slug]`, `(collect)/p/[slug]` (links and pixels), 13 `(compat)/compat/api/**`, `mcp`, and `.well-known/vercel/flags` (M9).
- Before: `src/app/(collect)/q/[slug]/route.ts` with `export const dynamic = 'force-dynamic'`.
- After: `src/routes/q/[slug]/route.ts`, `dynamic` dropped, served by `api({ scanPath: resolve(import.meta.dir, 'routes') })`.
- Kind: mechanical.
- Status: handled; `main.ts` line by hand.

## M4: Pages → `page().render()`
- Files: 62 `page.tsx` (the 2 intercepting routes are M8).
- Before: `export default function () { return <WebsitesPage /> }` with `export const metadata = { title: 'Websites' }`.
- After: `export default page().render(withTitle('Websites | Umami', function () { ... }))`; params through `useParams()`.
- Kind: mechanical for 54 pages; guided for 8.
- Status: handled for 54. Manual fix for 8: 4 async server pages that read Prisma (links and pixels, view and edit) and 1 that read `ENABLE_TEST_CONSOLE` got a `loader.ts`; 3 pages that called `redirect()`/`notFound()` of `next/navigation` (`boards/[boardId]`, `google-ads`, `search-console`) got a loader that throws a `Response` (307 or 404).
- Notes: a 404 thrown from a loader renders the error boundary with status 404, where `notFound()` rendered the not-found page.

## M5: Layouts → `layout().render()` with `<Outlet />`, server reads in `layout.loader.ts`
- Files: 6 `layout.tsx`.
- Before: root layout rendering `<html>`, `<head>` links, `next/font/google` Inter, `connection()`, `headers()`, `getConfig()` and `getFlagValues()` for `<Providers>`; `(main)/websites/[websiteId]/layout.tsx` reading `getWebsite()` and rendering the `@modal` slot; `share/[slug]/layout.tsx` awaiting `params`.
- After: root layout with `<Lang>`, `<Title>`, `<Meta>`, `<link>`s and `<Providers>` around `<Outlet />`, data from `layout.loader.ts` (config, flags, `DISABLE_UI`); website layout with a `layout.loader.ts` (`exists`); share layout with `useParams()`.
- Kind: mechanical for 3 (`(main)`, `admin`, `settings`), rewrite for 3.
- Status: handled for 3 (with one wrong title, F8); not covered for the root, website and share layouts (listed under "Left by hand").

## M6: `error.tsx` → `error().render()` with `useRouteError()`
- Files: 1 (`(main)/error.tsx`), and its unit test.
- After: the component is exported by name (`RouteError`) for its test; the default export reads `useRouteError()`; `reset()` reloads the page.
- Kind: guided.
- Status: manual fix (listed).

## M7: `not-found.tsx` → `notFound().render()`
- Files: 1.
- Status: handled.

## M8: Parallel route slot `@modal` and intercepting routes → none
- Files: `@modal/default.tsx`, `@modal/(.)sessions/[sessionId]/page.tsx`, `@modal/(.)replays/[sessionId]/page.tsx`.
- After: dropped. A client navigation to `/websites/:id/sessions/:sessionId` renders the full session page instead of the modal over the list; the sessions page still opens its modal from the `session` query parameter, which is what the E2E suite tests.
- Kind: rewrite (none written).
- Status: not covered (the plan lists it under "No counterpart"); recorded with `putnami next plan --ported`.

## M9: `.well-known/vercel/flags` route → dropped
- Files: 1. The Vercel Flags Explorer discovery endpoint.
- Status: not covered (hidden directory, listed); dropped as a Vercel service and recorded with `--ported`.

## M10: `next/navigation` hooks and `next/link` → `src/lib/navigation.ts`, `src/lib/link.tsx` over `@putnami/web`
- Files: about 25 modules (`useRouter`, `usePathname`, `useSearchParams`, `useParams`, `Link`).
- Status: handled: `migrate` wrote the two shims once and rewrote the imports; nothing was edited after it.

## M11: `next-intl` → `use-intl`
- Files: `Providers.tsx`, `useMessages.ts`, 10 error / Google Ads / Search Console components; `src/i18n/request.ts`.
- After: imports of `use-intl`, `NextIntlClientProvider` → `IntlProvider`; the request config is dropped (the app already loads its messages on the client).
- Status: handled.

## M12: `next/script` → `Script` of `@putnami/web`
- Files: `App.tsx`, `TestConsolePage.tsx`.
- Status: handled (the scripts are same-origin, so the CSP needed no host).

## M13: Client `process.env` (the `env` of next.config) → `putnami.react.public` in `conf/.env.yaml`
- Files: 37 modules read `process.env.cloudMode`, `cloudUrl`, `basePath`, `apiUrl`, `currentVersion`, `defaultCurrency`, `defaultLocale`, `selfTrack`, `selfRecord`.
- After: the nine values declared in `apps/web/conf/.env.yaml` (empty, but `currentVersion: '3.5.1'`), as this deployment had them.
- Status: manual fix (one file, listed per module). Server reads reachable from pages were guarded by `migrate` with `typeof process === "undefined" ? undefined : ...`: handled.
- Notes: the root `.gitignore` ignored the file (F11).

## M14: Module-level runtime reads → read on first use
- Files: `src/lib/prisma.ts` (the plan also lists clickhouse, kafka, redis, detect, ip, cors, constants, store/app).
- After: the Prisma client is created on first use behind a getter. The others only read flags at load, which did not fail the build.
- Status: manual fix (listed in the plan, F9).

## M15: `next.config` `headers()` → an HTTP middleware
- Files: `next.config.ts`.
- After: `src/lib/next-config.ts` `nextConfigMiddleware` sets the CSP and `X-DNS-Prefetch-Control` on every answer, the CORS and `no-cache` headers under `/api` (and the configured collect endpoint and API prefix), the tracker headers on `/script.js` and `/recorder.js` in production and on the configured tracker names, and HSTS with `FORCE_SSL`. `http({ securityHeaders: false })` turns off Putnami's own headers, which the app replaced with its own.
- Status: not covered (named in the plan with its rule); written by hand.

## M16: `next.config` `redirects()` → the same middleware
- After: the six temporary redirects answer 307 with `Location`, as Next.js did.
- Status: not covered; written by hand.

## M17: `next.config` `rewrites()` → `http().rewrite()`
- After: `nextConfigRewrite`: legacy `/api/reports/*` and `/api/websites/:id/reports` to `/compat/...`, `/telemetry.js`, `/teams/:teamId/*` to `/*`, the collect endpoint, the relative API prefix and the alternative tracker names; external rewrites (`TRACKER_SCRIPT_URL`, cloud mode) are fetched by the middleware. Values are read at runtime, where Next.js baked them in at build.
- Status: not covered; written by hand. The app's `compatibility-routing.test.ts`, which tested next.config through `next/experimental/testing/server`, now tests the rewrite function.

## M18: Other `next.config` keys
- `basePath` dropped (unset in this deployment); `output: 'standalone'`, `typescript`, `experimental`, `devIndicators`, `reactStrictMode` dropped; the `next-intl` plugin dropped.
- Status: handled (listed as dropped).

## M19: `next/font/google` (Inter) → CSS
- After: `--font-inter: 'Inter'` in `global.css`: Inter where the system has it, else the sans-serif fallback. Next.js self-hosted the font.
- Status: manual fix (listed); a visible difference in the font on machines without Inter.

## M20: `instrumentation.ts` → `register()` called by `serve.ts`
- After: `serve.ts` calls `register()` before `bootstrapServe`, which checks `APP_SECRET` unless `PUTNAMI_START_CHECK` is set (the build's start check), in place of `NEXT_PHASE`.
- Status: manual fix (listed by `--rest`).

## M21: Steps of the build script before `next build` → a local extension
- Before: `npm-run-all check:env build:db check:db build:tracker build:recorder build:geo build:openapi build:packages build:app`.
- After: `extensions/app-steps` declares `app-generate` (Prisma client, tracker and recorder, OpenAPI document and API client), cached on their inputs; the web project's `build`, `test` and `serve` depend on it. `check:env`, `check:db` (migrations) and `build:geo` stay scripts run before start, as `start:docker` runs them.
- Status: not covered (listed with the pattern of `services.md`); written by hand from that pattern.

## M22: `public/`, scripts, Prisma schema, tool configs → carried by `--rest`
- Status: handled (689 files written); `staticFiles()` in `main.ts` by hand.

## M23: Docker and hosting files
- `vercel.json`, `netlify.toml` dropped (`--rest` did not carry them); `docker/proxy.ts`, a Next.js proxy, deleted; the `Dockerfile` and compose files still describe the Next.js standalone image.
- Status: not covered; the Dockerfile is left (see REPORT.md).

## M24: Production executable
- After: `putnami build --projects web --types --compile` with `compileSplitting` (F14); the executable is started from `apps/web` with `NODE_ENV=production` and `PORT`.
- Status: manual fix (one option).
