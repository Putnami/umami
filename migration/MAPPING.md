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
