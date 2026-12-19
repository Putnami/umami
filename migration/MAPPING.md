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

## M8: pages (`page.tsx`, 66) → `page().render()` of `@putnami/web`
- Files: 66 pages, most of them a client component that reads `params`.
- Before: `export default async function ({ params }) { const { websiteId } = await params; return <WebsitePage websiteId={websiteId} />; }`
- After: `export default page().render(function () { const { websiteId } = useParams<{ websiteId: string }>(); return <WebsitePage websiteId={websiteId} />; });`
- Handled: **plan/migrate** for 60; **manual fix** for 6: the 5 async server pages that read Prisma (links, pixels, the test console) get a `loader.ts`, and the login pages read `DISABLE_LOGIN` and `CLOUD_MODE` through a loader (the page rendered on the client too, where those names are undefined).
- Notes: `migrate` moved the co-located components to `src/lib/<segment path>/` and rewrote their imports, often as long relative paths.

## M9: `metadata` / `generateMetadata` (63 files) → `<Title>` of `@putnami/web` in each page
- Before: `export const metadata: Metadata = { title: 'Login' };` beside the page; the layouts set the template `%s | Umami` (`%s | Admin | Umami`, `%s | Settings | Umami`).
- After: `export default page().render(() => (<><Title>{'Login | Umami'}</Title><PageContent /></>));`, the template applied at the time of the change.
- Handled: **not covered** (`migrate` lists each one). Done in the Finish step by a script over the two page shapes the codemod writes; the root layout's `<Title>Umami</Title>` is the default.

## M10: the root layout → `layout().render()` with `layout.loader.ts`
- Before: an async server component: `await connection(); const config = getConfig(); const flags = await getFlagValues();`, `<html>`, `<head>` links, `next/font/google` Inter, `<FlagValues>` of the Flags SDK.
- After: `layout.loader.ts` returns the config, the default flag values and the client env; the layout renders `<Lang>`, `<Title>`, `<Meta>`, the client env script (M14) and the providers.
- Handled: **not covered** (listed). Dropped: the Inter font (the `--font-inter` variable is unset; the UI falls back to the system sans-serif), the icon `<link>`s other than the default `/favicon.ico`, and the Flags SDK evaluation and toolbar script (`flags/next` needs Next.js request APIs; no flag is declared).

## M11: route group and nested layouts (5) → `layout().render()` with `<Outlet />`
- Files: `(main)/layout.tsx`, `(main)/admin/layout.tsx`, `(main)/settings/layout.tsx`, `(main)/websites/[websiteId]/layout.tsx` (async, reads Prisma), `share/[slug]/layout.tsx` (async, reads `params`).
- Handled: **not covered** (listed; the codemod copies them unchanged). The website layout's read goes to `layout.loader.ts`. `(main)/layout.tsx` is folded into the root layout (F16).

## M12: `error.tsx`, `not-found.tsx`, the root `page.tsx`
- Handled: **plan/migrate** for `not-found.tsx` and `page.tsx`; **manual fix** for `error.tsx` (`error().render()`, `useRouteError()`, and `reset()` becomes a reload).

## M13: `next/navigation` (21 files) and `next/link` (1) → `lib/next/navigation.ts` and `components/common/Link.tsx`
- Before: `import { usePathname, useRouter, useSearchParams } from 'next/navigation';`
- After: `import { ... } from '@/lib/next/navigation';` — `useRouter()` (`push`, `replace`, `back`, `refresh` → `useRevalidator()`), `usePathname()`, `useSearchParams()`, `useParams()`, `notFound()`, `redirect()` over `useNavigate()`, `useLocation()` and `useParams()` of `@putnami/web`. The app's `Link` wrapper maps `href` to `to`.
- Handled: **manual fix**: `migrate` turned `next/link` into the router's `Link` but kept `href`; the navigation module and the import rewrite (one `sed`) are by hand.
- Notes: Umami calls `history.pushState` nowhere itself, so the gap of `references/gaps.md` did not apply.

## M14: client `process.env` reads of the `env` block (40 modules) → an inline script that defines them
- Handled: **manual fix** (F17). `migrate` guarded 9 reads in pages; the shared modules read at load time.

## M15: `next-intl` (14 files) → `use-intl`
- Before: `import { NextIntlClientProvider, useTranslations } from 'next-intl';`
- After: `import { IntlProvider, useTranslations } from 'use-intl';` — the framework-free library `next-intl` wraps, same version.
- Handled: **not covered** (the plan does not name `next-intl`). `src/i18n/request.ts` (`next-intl/server`) is not used by the client provider and is dropped.

## M16: the `/teams/:teamId/:path*` → `/:path*` page rewrite → re-exported pages under `(main)/teams/[teamId]`
- Files: 51 pages, layouts and loaders, each one line: `export { default } from '@/app/(main)/websites/page';`
- Handled: **not covered**. `http().rewrite()` would route the server request, but the client router matches the browser URL, so each team URL needs a route of its own.

## M17: parallel and intercepting routes (`@modal`, `(.)sessions/[sessionId]`, `default.tsx`) → dropped
- Handled: **not covered** (listed under "No counterpart"). The session modal the oracle pins opens from the `?session=` query parameter and still works; only the soft-navigation interception is gone.

## M18: `public/` → `apps/web/public` with `staticFiles()`
- Handled: **not covered** (F18). The rollup tracker and recorder builds and the scripts that write `openapi.json` and the intl files now write to `apps/web/public`.

## M19: the rest of the Next.js app (the Finish step) → moved into `apps/web`, then the app deleted
- Files: 491 files moved (`git mv`) into the project: the co-located components `migrate` had not needed (`src/app/(main)/X` → `src/lib/main/X`), the contracts and tests of the API routes (`src/app/api/X` → `src/api/X`), and the modules no page or route imported; then the Prisma schema and migrations, the scripts, the rollup configs, the tests, the Playwright and Vitest configs, the Docker files. 752 files that the project already held as copies were deleted with the app.
- Handled: **manual fix**. The skill's step 7 says to delete the Next.js files; the app also held everything else the build needs, which `migrate` copies only when a ported file imports it.
- Notes: imports through the old paths (`@/app/(main)/...`, `@/app/api/...`) were rewritten by one `sed`; `next.config.ts`, `postcss.config.js`, `netlify.toml`, `vercel.json`, `src/instrumentation.ts`, `src/i18n/request.ts` and `scripts/start-env.js` were deleted.

## M20: `src/instrumentation.ts` `register()` → a call in `src/serve.ts` before `bootstrapServe`
- Handled: **not covered** (the plan does not list it). It checks the app secret at runtime.

## M21: the OpenAPI generator's route discovery (`src/openapi/discover.ts`) → `src/api`, `handle<METHOD>`
- Before: it walked `src/app/api` for `route.ts` and `contract.ts`, and analyzed the exported `GET` function.
- After: it walks `src/api`, skips the legacy report routes (outside the published contract, as when they lived under `(compat)`), and analyzes `handleGET` when present. The generated `openapi.json` is identical to the Next.js one but for the `x-umami-source` paths.
- Handled: **not covered** (app-specific tooling that reads the Next.js layout).

## M22: the Flags SDK (`flags`, `flags/next`, `FlagValues`, `.well-known/vercel/flags`) → default values
- Handled: **not covered**. No flag is declared; `getFlagValues()` returns the defaults and the `flags` package (which pulled `next` as a peer) is removed.

## M23: the app's Vitest unit tests (193 files, 1538 tests) → `putnami test --projects web` (Vitest)
- Before: route tests call `GET(request, { params })`.
- After: they import `handleGET as GET`; `src/test/setup.ts` stubs the Bun-only Putnami entry points (F21); two tests of Next.js-specific component props (the root page component, `error.tsx`'s `reset`) and one of the `next.config` rewrites (`next/experimental/testing/server`) are deleted.
- Handled: **not covered**.

## M24: Docker image, `docker-compose.yml`, `scripts/start-docker.sh` → not migrated
- Handled: **not covered**. The `Dockerfile` still builds the Next.js standalone output and will not build. The compiled executable (`putnami build --types --compile`) is what it should ship, after `build:assets:docker` and with `start:checks` before start.
