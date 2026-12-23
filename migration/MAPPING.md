# Mapping: Next.js constructs met in Umami, and their Putnami counterparts

Coverage column: **plan/migrate** (the tooling did it), **manual fix** (the tooling did
it, then it needed a hand edit), **not covered** (done by hand, or left).

| # | Next.js construct | Putnami counterpart | Files | Coverage |
|---|---|---|---|---|
| M1 | Adopting the app (`next.config.ts`, scripts, layout of the repository) | `putnami init --from next`: app moved to `apps/umami`, suites kept at the root | whole repository | plan/migrate, manual fix (Biome root, F5) |
| M2 | Route handlers `src/app/api/**/route.ts` returning `Response` | `endpoint().handle(ctx => handleX(ctx.req, ...))` in `src/api/**/route.ts`, `api({ prefix: '/api' })` | 150 | plan/migrate |
| M3 | Route handlers outside `/api` (`/p/[slug]`, `/q/[slug]`, `/mcp`, `/compat/api/**`) | `src/routes/**/route.ts`, `api({ scanPath: 'routes' })` | 13 | plan/migrate |
| M4 | Route params as a promise (`{ params }: { params: Promise<...> }`) | `{ params: Promise.resolve(ctx.params) }` passed by the endpoint | ~110 | plan/migrate |
| M5 | Route segment config (`export const dynamic`) | dropped | 4 | plan/migrate |
| M6 | Route handlers importing other route handlers (`/p` and `/q` call `/api/send`'s `POST`; MCP dispatch calls ~40 handlers) | `import { handlePOST as POST }` from the moved file | 3 modules | plan/migrate |
| M7 | Route under a hidden directory (`.well-known/vercel/flags`, the Vercel Flags Explorer) | none: listed under "No counterpart"; dropped with the Flags SDK (M17) | 1 | not covered (dropped) |
| M8 | `next.config.ts` `headers()` (CORS on `/api/*`, CSP and DNS prefetch on every path, tracker script caching) | an `http()` middleware setting them on `next()`'s answer (`src/lib/next-config.ts`); Putnami's own security headers off | 1 | plan lists it; middleware by hand |
| M9 | `next.config.ts` `redirects()` (6 rules, 307) | an `http()` middleware answering `HttpResponse.redirect(..., 307)` | 1 | plan lists it; middleware by hand |
| M10 | `next.config.ts` `rewrites()` (`/teams/:id/*`, `/telemetry.js`, legacy `/api/reports`, env-driven tracker names and collect endpoint) | `http().rewrite((req, path) => target)` | 1 | plan lists it; function by hand |
| M11 | `next.config.ts` `env` (values inlined in the client bundle) | `putnami.react.public` in `conf/.env.yaml`, literals | 9 values, ~20 modules | plan lists it; values by hand (no build-time env) |
| M12 | `next.config.ts` `basePath`, `output: 'standalone'`, `typescript.ignoreBuildErrors`, `experimental` | dropped; the relaxed type flags carried into the project's tsconfig | 1 | plan lists `basePath`; tsconfig by hand (F8) |
| M13 | Server code creating clients at module load (Prisma) | client created on first use (`prisma.client` is a getter in `src/lib/prisma.ts`) | 1 | plan names it; fix by hand |
| M14 | No body limit, no origin check in Next.js route handlers | `http({ maxBodySizeBytes: 0, originGuard: false })` | 1 | not covered (F9) |
| M15 | Root layout rendering `<html>`, `<head>` links and metas, `generateMetadata` title template | `layout().render()` with `<Title>`, `<Meta>`, `<Favicon>`, links added with `documentHelper()`; server reads in `layout.loader.ts` | 1 | migrate copies it and lists the steps; rewritten by hand |
| M16 | `next/font/google` (`Inter`, CSS variable `--font-inter`) | dropped: the stack falls back to `sans-serif` | 1 | plan lists it; dropped |
| M17 | Vercel Flags SDK (`flags/next` `evaluate`, `flags/react` `FlagValues`) | no flag is declared: `getFlagValues()` returns the defaults; the Explorer script and route dropped | 3 | not covered (dropped) |
| M18 | Pages that read only `params` (`await params`, then render a client component) | `page().render(withTitle(title, function () { const { id } = useParams(); ... }))` | 57 | plan/migrate |
| M19 | `metadata` with a title on pages, title templates of layouts | `withTitle()` of `src/lib/page-title.tsx` (renders `<Title>`), composed with the layout templates | 64 pages, 4 layouts | plan/migrate for pages; manual fix for 3 layout defaults (F11) |
| M20 | Layouts that read only `children` (`(main)`, `admin`, `settings`) | `layout().render()` with `<Outlet />` | 3 | plan/migrate |
| M21 | Async layout reading the database (`websites/[websiteId]/layout.tsx`, `getWebsite`) and a parallel `@modal` slot | `layout.loader.ts` returning `{ found }`, `useLoaderData()`; slot dropped | 1 | migrate lists it; rewritten by hand |
| M22 | Async layout reading only `params` (`share/[slug]/layout.tsx`) | `layout().render()` with `useParams()` | 1 | migrate lists it; rewritten by hand |
| M23 | Async pages reading the database or the server environment (`pixels/[pixelId]`, `links/[linkId]`, their `edit` pages, `console/[websiteId]`, `login`, `login/two-factor`, `logout`) | `loader.ts` beside the page returning `{ found }`, `{ enabled }` or `{ hidden }`; the page reads `useLoaderData()` | 8 | not covered for 5 (left unwrapped, F12); guarded `process.env` reads for 3, moved to loaders by hand |
| M24 | `notFound()` of `next/navigation` in a page (Cloud-only Google Ads and Search Console) | the page's loader throws `new Response('Not found', { status: 404 })` | 2 | migrate lists it; by hand |
| M25 | `redirect()` of `next/navigation` in a page (`/boards/create` → `/boards`) | the page's loader calls `redirect()` of `@putnami/application` | 1 | migrate lists it; by hand |
| M26 | Parallel route slot `@modal`, intercepting routes `(.)sessions/[sessionId]`, `(.)replays/[sessionId]`, `default.tsx` | none: the full session and replay pages render | 3 | not covered (moved anyway, deleted by hand, F13) |
| M27 | `error.tsx` of a route group with `{ error, reset }` props | `error().render()` reading `useRouteError()`, `reset` as a reload; the component stays exported for its unit test | 1 | not covered (F12) |
| M28 | `not-found.tsx` | `notFound().render()` | 1 | plan/migrate |
| M29 | `next/navigation` hooks (`useRouter`, `usePathname`, `useSearchParams`, `useParams`) | `src/lib/navigation.ts` over `useNavigate()` / `useLocation()`; `history.pushState` calls through `src/lib/history.ts` | ~20 modules | plan/migrate |
| M30 | `next/link` | `Link` of `@putnami/web`, or `src/lib/link.tsx` for wrappers | ~35 modules | plan/migrate |
| M31 | `next/script` (`App.tsx`, the test console) | `Script` of `@putnami/web`; the app's CSP allows `'self'` and inline, as before | 2 | plan/migrate |
| M32 | `next-intl` (`NextIntlClientProvider`, `useTranslations`) and `i18n/request.ts` | `use-intl` (`IntlProvider`), same version; the request config dropped (the client loads its messages) | 14 modules | plan/migrate |
| M33 | `process.env.X` of server values in modules a page reaches | guarded `typeof process === 'undefined' ? undefined : process.env.X`; values the page needs come from loaders | 10 modules | plan/migrate (guards), loaders by hand |
| M34 | `instrumentation.ts` `register()` (checks `APP_SECRET`, skipped during `next build`) | the check in `src/serve.ts`, skipped when `PUTNAMI_START_CHECK` is set | 1 | migrate lists it; by hand |
| M35 | Docker image middleware `docker/proxy.ts` (runtime CSP, tracker script name and URL, collect endpoint, `DISABLE_LOGIN` 403) | folded into the `http()` middleware of M8–M10, which reads the environment at start | 1 | migrate lists it; by hand |
| M36 | Build script before `next build` (`check:env`, Prisma client, tracker, recorder, geo, OpenAPI, API client, packages) | a local extension `extensions/app-steps` with an `app-generate` command that `build`, `test` and `serve` depend on; `check:db` (migrations) runs in the `start` script | 1 | plan lists it; by hand (services.md gives the shape) |
| M37 | Files no route reaches (`public/`, `prisma/`, `scripts/`, `db/`, unit tests, tool configs) | `putnami next migrate --rest`, `staticFiles()` | 683 files | plan/migrate; the OpenAPI scanner's `src/app/api` path fixed by hand |
| M38 | Unit tests of Next.js constructs (`next/experimental/testing/server` for rewrites, default exports of a page and an error file, `flags/next` mock) | a unit test of `nextRewrite()`; named exports; the flags test without the SDK | 4 | migrate lists 2; by hand |
| M39 | `output: 'standalone'`, `next start`, `server.js` | `putnami build --projects web --types --compile`, the executable started from `apps/web` with `NODE_ENV=production` | 1 | plan/migrate (skill), start script by hand |
| M40 | Dockerfile, compose files, Netlify and Vercel settings | Dockerfile and compose files carried but still describe the Next.js image; `netlify.toml` and `vercel.json` dropped | 4 | not covered (left) |
