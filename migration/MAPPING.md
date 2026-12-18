# Mapping: Next.js constructs and their Putnami counterparts

## M1: route handlers (`src/app/**/route.ts`) → a generated route table on `HttpPlugin.route()`
- Files: 164 `route.ts` modules (131 GET, 64 POST, 17 DELETE, 1 PATCH, 3 OPTIONS exports)
- Before: the file path is the URL; `export async function GET(request: Request, { params })`.
- After: the handlers are unchanged. `apps/web/scripts/generate-routes.ts` writes
  `apps/web/src/server/routes.gen.ts` (`{ path: '/api/websites/[websiteId]', load: () =>
  import('@/app/api/websites/[websiteId]/route'), methods: ['GET', 'POST', 'DELETE'] }`), and
  `routeTable()` registers each method with
  `http.route(method, path, ctx => handler(ctx.req, { params: Promise.resolve(ctx.params) }))`,
  converting the returned `Response` to an `HttpResponse`.
- Kind: mechanical
- Cost: 6 turns, 15 minutes (with F4, F5, F8)
- Notes: route groups are dropped from the path. Modules load lazily (F8). `csrfExempt` per
  route (F10). `api()` file routing would need each export rewritten as an `endpoint()`, which
  breaks the 44 modules that call handlers directly (F5).

## M2: `NextResponse` (`next/server`) → web `Response`
- Files: 2 (`/q/[slug]`, `/p/[slug]`)
- Before: `return NextResponse.redirect(link.url);` / `new NextResponse(image, {...})`
- After: `return Response.redirect(link.url, 307);` / `new Response(image, {...})`
- Kind: mechanical
- Cost: 1 turn, 1 minute
- Notes: `NextResponse.redirect` defaults to 307; `Response.redirect` to 302.

## M3: `next.config.ts` `headers()` → an HTTP middleware and `securityHeaders`
- Files: `next.config.ts`
- Before: `{ source: '/api/:path*', headers: apiHeaders }`, `{ source: '/:path*', headers:
  defaultHeaders }` (CSP, `X-DNS-Prefetch-Control`), tracker cache headers in production.
- After: `http({ securityHeaders: { contentSecurityPolicy, frameOptions: false } })` and
  `react({ securityHeaders })` for the CSP; `headersMiddleware` (`apps/web/src/server/umami-config.ts`)
  sets the CORS headers on API paths, the tracker headers and `X-DNS-Prefetch-Control`.
- Kind: guided
- Cost: 3 turns, 6 minutes (with F9)
- Notes: Putnami adds its own security headers (`X-Content-Type-Options`, `Referrer-Policy`,
  `Permissions-Policy`); `X-Frame-Options: DENY` is turned off because Umami's CSP allows
  framing by `ALLOWED_FRAME_URLS`.

## M4: `next.config.ts` `redirects()` → an HTTP middleware
- Files: `next.config.ts` (6 redirects)
- Before: `{ source: '/teams/:id', destination: '/teams/:id/websites', permanent: false }`
- After: `redirectMiddleware`: a list of `[RegExp, target]`, answered with
  `HttpResponse.redirect(target + search, 307)`.
- Kind: mechanical
- Cost: 1 turn, 2 minutes
- Notes: test the pathname of `ctx.req.url`, not `ctx.path()` (F9).

## M5: `next.config.ts` `rewrites()` → route aliases
- Files: `next.config.ts`
- Before: `/telemetry.js` → `/api/scripts/telemetry`, `/api/reports/:path*` →
  `/compat/api/reports/:path*`, `COLLECT_API_ENDPOINT` → `/api/send`, `API_URL/:path*` →
  `/api/:path*`.
- After: `routeTable({ aliases })` registers the target's handlers under the alias path too.
- Kind: mechanical
- Cost: 1 turn, 2 minutes
- Notes: `HttpPlugin.rewrite()` exists as well, but a page rewrite would not match on the
  client router after hydration. The `/teams/:teamId/:path*` page rewrite is handled with the
  pages.

## M6: `public/` → `staticFiles()` with `options.generate.assets`
- Files: `public/` (tracker, recorder, icons, OpenAPI document)
- Before: Next.js serves `public/` at the root.
- After: `apps/web/putnami.json`: `"options": { "generate": { "assets": [{ "from": "/public",
  "to": "public" }] } }`, and `.use(staticFiles())`.
- Kind: mechanical
- Cost: 1 turn, 1 minute
- Notes: the files are copied at generate time, so the tracker and recorder builds (rollup)
  run before the Putnami build.

## M7: App Router pages → Putnami pages, in place, through `scanRoots`
- Files: 62 `page.tsx` (the parallel-route slot excluded)
- Before:
  ```tsx
  export default async function ({ params }: { params: Promise<{ websiteId: string }> }) {
    const { websiteId } = await params;
    return <WebsitePage websiteId={websiteId} />;
  }
  export const metadata: Metadata = { title: 'Websites' };
  ```
- After:
  ```tsx
  function PageContent() {
    const { websiteId } = useParams();
    return <WebsitePage websiteId={websiteId} />;
  }
  export default page().render(function PageContentPage() {
    return (<><Title>Websites | Umami</Title><PageContent /></>);
  });
  ```
- Kind: mechanical (`migration/codemods/pages.py`), 10 pages finished by hand
- Cost: 6 turns, 15 minutes
- Notes: `apps/web/conf/.env.yaml` sets `putnami.react.scanRoots` to `../../src/app`, so the
  files stay where they were and keep their relative imports. The title is resolved at codemod
  time from the page's `metadata` and the nearest layout's `title.template`; the root layout's
  template lives in `generateMetadata`, which the codemod does not read (3 titles fixed by
  hand). One-line `metadata` objects escaped the regex (2 pages).

## M8: `metadata` / `generateMetadata` → `<Title>`, `<Meta>`, `<HeaderLink>`
- Files: 62 pages, 6 layouts, the root layout's `<head>`
- Before: `export const metadata = { title: { template: '%s | Admin | Umami', default: ... } }`
  and `<link rel="icon" ...>` in the root layout's `<head>`.
- After: the full title in each page's `<Title>`; `<HeaderLink rel="icon" href=... />` and
  `<Meta name=... />` in the root layout.
- Kind: mechanical
- Cost: included in M7
- Notes: Putnami has no title templates: the codemod composes the final string.

## M9: server components that query the database → loaders
- Files: 8 (links, pixels and their edit pages, the test console, the website layout, the
  login, logout and two-factor pages, the two Cloud-only pages)
- Before: `const link = await getLink(linkId); if (!link || link.deletedAt) return null;`
  in an `async` page.
- After: `loader.ts` (or `layout.loader.ts`) beside the page:
  `export default loader(async ctx => { const { getLink } = await import('@/queries/prisma');
  ... return { exists } })`, read with `useLoaderData()`. `notFound()` becomes
  `throw new Response(null, { status: 404 })` in the loader.
- Kind: guided
- Cost: 4 turns, 8 minutes
- Notes: import server modules dynamically in loaders (F8). A server-only `process.env`
  read (`DISABLE_LOGIN`, `ENABLE_TEST_CONSOLE`, `CLOUD_MODE`) moves to a loader too.

## M10: layouts with `children` → `layout().render()` with `<Outlet />`
- Files: 6 `layout.tsx`
- Before: `export default function ({ children }) { return <AdminLayout>{children}</AdminLayout>; }`
- After: `export default layout().render(function AdminLayoutRoute() { return <AdminLayout><Outlet /></AdminLayout>; });`
- Kind: mechanical
- Cost: 2 turns, 4 minutes
- Notes: the root layout no longer renders `<html>`/`<head>`/`<body>`. Its server work
  (`getConfig()`, flags, `connection()`) moves to `layout.loader.ts`. `params` come from
  `useParams()`.

## M11: `error.tsx` / `not-found.tsx` → `error().render()` / `notFound().render()`
- Files: 2
- Before: `export default function RouteError({ error, reset })`
- After: `export default error().render(function RouteError() { const routeError = useRouteError(); ... })`
- Kind: mechanical
- Cost: 1 turn, 2 minutes
- Notes: there is no `reset()`; the button reloads the page.

## M12: `next/navigation` → `@/lib/navigation` over the Putnami router
- Files: 21 imports (`useRouter` 16, `usePathname` 4, `useSearchParams` 4, `notFound` 2,
  `redirect` 1), plus the test mock
- Before: `import { useRouter } from 'next/navigation'; router.push(url)`
- After: `import { useRouter } from '@/lib/navigation'`; `useRouter()` returns
  `{ push, replace, back, refresh }` built on `useNavigate()`, `usePathname()` on
  `useLocation()`, `useSearchParams()` on Putnami's.
- Kind: mechanical
- Cost: 2 turns, 4 minutes
- Notes: a wrapper keeps every call site; `vi.mock('next/navigation')` becomes
  `vi.mock('@/lib/navigation')`. `notFound()`/`redirect()` in pages become loader work (M9).

## M13: `next/link` → `Link` of `@putnami/web`
- Files: 1 wrapper (`src/components/common/Link.tsx`), used across the app
- Before: `<NextLink href={href} prefetch={...} />`
- After: `<RouteLink to={href} prefetch={shouldPrefetch ? 'intent' : 'none'} />`
- Kind: mechanical
- Cost: 1 turn, 1 minute
- Notes: `href` becomes `to`; `prefetch` takes `'intent' | 'render' | 'none'`.

## M14: `next/script` → a small `Script` component
- Files: 2
- Before: `<Script src="/telemetry.js" />`
- After: `src/components/common/Script.tsx` appends the `<script>` element after mount.
- Kind: mechanical
- Cost: 1 turn, 1 minute
- Notes: Putnami's `<Script>` puts scripts in the head; the app wanted them after load.

## M15: `next-intl` → `use-intl`
- Files: 14 (`useTranslations` 12, `NextIntlClientProvider` 2); `src/i18n/request.ts` removed
- Before: `import { NextIntlClientProvider, useTranslations } from 'next-intl'`
- After: `import { IntlProvider, useTranslations } from 'use-intl'`
- Kind: mechanical
- Cost: 1 turn, 1 minute (and F12)
- Notes: `use-intl` is the framework-neutral core of `next-intl`, same version and API.

## M16: next.config `env` → `clientEnv` from the root layout's loader data
- Files: 39
- Before: `process.env.cloudMode` (inlined at build time)
- After: `clientEnv.cloudMode` (`import { clientEnv } from '@/lib/client-env'`)
- Kind: mechanical
- Cost: see F11
- Notes: values now follow the runtime environment instead of the build's.

## M17: `next.config.ts` `/teams/:teamId/:path*` rewrite → a second scan root
- Files: `next.config.ts`
- Before: `{ source: '/teams/:teamId/:path*', destination: '/:path*' }`
- After: `scanRoots: [{ path: ../../src/app }, { path: '../../src/app/(main)', routePrefix: '/teams/[teamId]' }]`
- Kind: guided
- Cost: 1 turn, 2 minutes
- Notes: a server rewrite would not match on the client router; mounting the pages twice
  gives the client router real routes. The route count doubles (120 pages).

## M18: parallel and intercepting routes (`@modal`, `(.)sessions`) → removed
- Files: 3 (`@modal/default.tsx`, `@modal/(.)sessions/[sessionId]/page.tsx`,
  `@modal/(.)replays/[sessionId]/page.tsx`)
- Before: a link to `/websites/:id/sessions/:sessionId` from a website page opened the
  session in a modal over the current page.
- After: the URL renders the session page itself. The session modal the app opens with
  `?session=` is unchanged.
- Kind: rewrite (dropped)
- Cost: 1 turn, 1 minute
- Notes: Putnami has no parallel routes or route interception.

## M19: optional catch-all page `[[...path]]` → one page per depth
- Files: `share/[slug]/[[...path]]/page.tsx`
- After: `share/[slug]/page.tsx`, `share/[slug]/[section]/page.tsx`,
  `share/[slug]/[section]/[subsection]/page.tsx` (the last two re-export the first).
- Kind: guided
- Cost: see F16

## M20: Vercel flags (`flags/next`, `/.well-known/vercel/flags`) → defaults only
- Files: `src/lib/flags.ts`, `src/app/.well-known/vercel/flags/route.ts`, the root layout
- Before: `evaluate(flags)` with Flags Explorer overrides, and `<FlagValues>` in the layout.
- After: `getFlagValues()` returns the declared defaults; the discovery route and the
  `<FlagValues>` script are removed. No flag is declared today.
- Kind: guided
- Cost: 1 turn, 2 minutes

## M21: `instrumentation.ts` `register()` → `serve.ts`
- Before: `register()` called `getAppSecret()` outside the build phase.
- After: `apps/web/src/serve.ts` calls `getAppSecret()` before `bootstrapServe(app)`.
- Kind: mechanical
- Cost: included in M10

## M22: `TRACKER_SCRIPT_NAME` rewrites → `HttpPlugin.rewrite()` to the static file
- Files: `next.config.ts`
- Before: `{ source: '/stats.js', destination: '/script.js' }` for each name, with the
  tracker's headers.
- After: `routeTable({ rewrites: trackerScriptNames.map(name => [name, '/script.js']) })`,
  registered with `http.rewrite()`; `headersMiddleware` adds the tracker headers by the
  client's path.
- Kind: mechanical
- Cost: 2 turns, 4 minutes
- Notes: a rewrite works here because the target is a static file, not a page, so no client
  route has to match.

## M23: Next.js build and start scripts → `putnami` commands
- Files: `package.json`
- Before: `"dev": "next dev --turbo"`, `"build:app": "next build --turbo"`, `"start": "next start"`
- After: `"dev": "putnami serve web"`, `"build:app": "putnami build --projects web --types --compile"`,
  `"start"`: the compiled executable, started from `apps/web` with `NODE_ENV=production`.
- Kind: mechanical
- Cost: 1 turn, 2 minutes
- Notes: the tracker and recorder builds run before `build:app`, which copies `public/`.
  Umami's Next.js build ignored type errors (`typescript.ignoreBuildErrors`); `--types` does
  not, and three pre-existing errors needed a fix (F20).
