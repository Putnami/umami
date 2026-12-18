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

## F11: no way to give the browser build public settings
- When: 17:21 (turn ~85)
- Category: missing-feature
- What happened: Next.js inlined the `env` block of `next.config.ts` (`process.env.cloudMode`,
  `basePath`, `currentVersion`, ... read in 39 client files, some at module scope). The
  Putnami client build defines only `process.env.NODE_ENV`, and `putnami.json` offers no
  `define`; the generate step flags such reads (`web.client-env-read`) and advises loaders,
  which cannot serve a module-scope read.
- Cost: 4 turns, 10 minutes
- Workaround: `src/lib/client-env.ts` reads the values from the server environment on the
  server and, in the browser, from the root layout's loader data in the hydration payload
  (`__staticRouterHydrationData`), which the page embeds before any bundle runs. A codemod
  replaced `process.env.<name>` with `clientEnv.<name>` in the 39 files.
- Suggested fix: a documented way to expose public values to the client, at build time
  (`define` / `PUBLIC_*`) or at run time (a documented global, or a hook usable outside
  components).

## F12: a pnpm-added dependency was linked to a missing directory
- When: 17:23 (turn ~92)
- Category: tooling
- What happened: after `pnpm add -w use-intl@4.14.9` (with Putnami's workspace install in the
  loop), the lockfile importer pointed at `4.14.9` without its peer suffix, and
  `node_modules/use-intl` was a dangling link; the client build failed with
  `Could not resolve: "use-intl"`. `pnpm install --force` did not repair it.
- Cost: 3 turns, 4 minutes
- Workaround: set the importer's version to `4.14.9(@types/react@19.3.0)(react@19.3.1)` in
  `pnpm-lock.yaml` by hand.
- Suggested fix: unclear whether pnpm 12 or `putnami install` wrote it; worth a check.

## F13: pages outside the project resolve `@putnami/web` to its server entry
- When: 17:24 (turn ~95)
- Category: error-message
- What happened: with `scanRoots` pointing at the workspace's `src/app`, the client build
  failed with `Browser build cannot import Node.js builtin: "async_hooks"` inside
  `@putnami/runtime` and `@putnami/application`. The page files import `@putnami/web`, which
  the root package did not depend on; resolution fell back to a path that served the server
  build. The errors named only framework files, not the importing page.
- Cost: 3 turns, 6 minutes
- Workaround: the root package depends on `@putnami/web` and `@putnami/application` too.
- Suggested fix: when a scan root lies outside the project, check that `@putnami/web`
  resolves from it, and say so; name the first application file in the import chain.

## F14: `punycode` resolves to Bun's browser polyfill
- When: 17:25 (turn ~97)
- Category: environment
- What happened: `import { toUnicode } from 'punycode'` failed the client build with
  `Browser polyfill for module "node:punycode" doesn't have a matching export named
  "toUnicode"`; webpack used the npm package of the same name, which the app depends on.
- Cost: 1 turn, 2 minutes
- Workaround: `import { toUnicode } from 'punycode/'`.
- Suggested fix: prefer an installed package over a builtin polyfill of the same name.

## F15: the dev server does not watch scan roots outside the project
- When: 17:25 (turn ~98)
- Category: tooling
- What happened: after editing `src/lib/format.ts` (outside `apps/web`), `putnami serve web`
  kept the failed build; it rebuilt only on a restart.
- Cost: 1 turn, 2 minutes
- Workaround: restart the server after each change outside `apps/web`.
- Suggested fix: watch the scan roots and the files the build reads.

## F16: an optional catch-all page fails the route inventory with an index, not a file
- When: 17:26 (turn ~100)
- Category: error-message
- What happened: `share/[slug]/[[...path]]/page.tsx` failed the build with
  `routes[53].path: wildcards, catch-alls ... are unsupported`. The routing guide lists
  `[[...param]]` as supported; the inventory refuses it unless `.static({ paths })` bounds
  it. The message gave an index into a generated file, not the page.
- Cost: 2 turns, 3 minutes
- Workaround: three pages at `share/[slug]`, `share/[slug]/[section]` and
  `share/[slug]/[section]/[subsection]`, the depths the share page reads.
- Suggested fix: name the page file in the diagnostic, and say in the routing guide that a
  dynamic catch-all page cannot be served.

## F17: the repository's `.gitignore` hides `conf/.env.yaml`
- When: 17:28 (turn ~104)
- Category: convention
- What happened: Umami ignores `.env.*`, so Putnami's committed configuration file
  `apps/web/conf/.env.yaml` (the `scanRoots` setting) was left out of the commit.
- Cost: 1 turn, 1 minute
- Workaround: `!apps/web/conf/.env.yaml` in `.gitignore`.
- Suggested fix: a name that does not collide with the common secrets pattern, or a warning
  from `putnami` when a configuration file it reads is git-ignored.

## F18: the task cache replays results for files outside the project
- When: 17:35 (turn ~150)
- Category: tooling
- What happened: `putnami build --projects web --types --compile` printed the same type
  errors, at the same line numbers, after `src/app/(main)/console/[websiteId]/TestConsolePage.tsx`
  had changed: the cache key does not cover the scan root outside `apps/web`, so the cached
  failure was replayed. `--no-cache` showed the real result.
- Cost: 3 turns, 5 minutes
- Workaround: `--no-cache` for builds after a change outside the project.
- Suggested fix: count the scan roots and the files the build reads as task inputs.

## F19: the library transpile refuses a lazy `require()` inside a dependency's `try`
- When: 17:41 (turn ~165)
- Category: tooling
- What happened: `putnami lint,test,build --projects web` failed at `build~transpile` with
  "Transpile emitted a lazy chunk load: serve-355a1a87.js calls import.meta.require(...)": the
  `debug` package's optional `try { require('supports-color') } catch {}`, bundled because the
  web project does not list `supports-color`. The compiled executable built and ran fine.
  The message advises replacing the `require()` in "the source", which is a dependency's.
- Cost: 2 turns, 4 minutes
- Workaround: `putnami deps add supports-color@10.2.2 --projects web`, so it stays external.
- Suggested fix: say which package the `require()` comes from and suggest adding it as a
  dependency; or skip a `require()` guarded by `try`.

## F20: the type-check of the web project ignores `include` entries outside it
- When: 17:37 (turn ~157)
- Category: tooling
- What happened: `build~types` reported `Property 'umami' does not exist on type 'Window'`
  in a page under `src/app`, although `apps/web/tsconfig.json` included
  `../../src/tracker/index.d.ts`, which declares it (the root `tsc` has no error). A
  triple-slash reference in the page fixed it; it must come before the `'use client'`
  directive, or TypeScript ignores it.
- Cost: 3 turns, 5 minutes
- Workaround: `/// <reference path="../../../../tracker/index.d.ts" />` at the top of the page.
- Suggested fix: document how the types task builds its program from `tsconfig.json`.
