# Report: Umami from Next.js to Putnami TypeScript (baseline run)

Umami 3.5.1, from commit `71b7be5` (the starting point of this branch), migrated from
Next.js 16.4.6 (App Router) to Putnami TypeScript, using only Putnami's installed docs
and the method of an earlier, smaller migration's brief. PostgreSQL only.

**The whole app is migrated.** Every route handler and every page is served by Putnami.
`next`, `next-intl`, `flags` (Vercel Flags SDK) and `@netlify/plugin-nextjs` are no longer
dependencies, and no source file imports them. What is left is listed under
[What is not migrated](#what-is-not-migrated).

## Versions

| Tool | Version |
|---|---|
| `putnami` CLI (canary) | `0.7.2-20261218162135-a9356ad1d` (upgraded from `0.7.1` with `putnami upgrade --global --channel canary`) |
| `@putnami/typescript` extension | `0.7.2-20261218165153-e553a3082` |
| `@putnami/dev` extension | `0.7.2-20261218162135-a9356ad1d` |
| `@putnami/application`, `@putnami/web`, `@putnami/runtime`, `@putnami/ui` | `0.7.2-20261218165805-ea16836d9` (canary dist-tag) |
| Bun (run by Putnami) | 1.4.4 on the machine; the workspace pins 1.4.5 |
| Node.js / pnpm | 22.23.5 / 12.3.4 |
| PostgreSQL | 16, local server, no Docker |

`putnami upgrade --channel canary` inside the workspace reported nothing to upgrade.

## Results

All runs below are against the final commit.

| Suite | Next.js (oracle commit) | Putnami, production executable |
|---|---|---|
| `tests/api` (Playwright, API) | 299 passed, 0 failed, 0 skipped; coverage 192/192 operations | 299 passed, 0 failed, 0 skipped; coverage 192/192 operations |
| `tests/e2e` (Playwright, Chromium) | 48 passed, 0 failed, 0 skipped | 48 passed, 0 failed, 0 skipped |
| of which oracle additions | 20 (`tests/api/oracle-http.spec.ts`) + 10 (`tests/e2e/oracle.spec.ts`) | same, all passed |
| Unit tests (Vitest) | 1559 passed | 1543 passed (see below) |
| `putnami lint,test,build` (workspace, `--no-cache`) | — | 12 tasks succeeded; `web` tests 2/2, 90.4% coverage |
| `putnami build --projects web --types --compile` | — | succeeded; `serve.bundled-linux-x64`, 166 MB |

- The oracle files (`tests/`) are unchanged since the oracle commit:
  `git diff fc8874f..HEAD -- tests` is empty.
- The oracle runs against two production executables (one per database, because the
  browser suite replaces the admin password the API suite logs in with):
  `API_URL=http://localhost:3300 E2E_URL=http://localhost:3400 migration/run-oracle.sh`.
  It was also green against `putnami serve web` (development).
- Unit tests: 16 fewer because `src/openapi/compatibility-routing.test.ts` tested the
  rewrites of `next.config.ts` through `next/experimental/testing/server`; it was deleted
  with `next.config.ts` (the oracle's `/api/reports` tests cover the same rewrites over HTTP).
  Four other test files changed to follow the app: the navigation mock targets
  `@/lib/navigation` instead of `next/navigation` (2 files), `flags.test.ts` no longer mocks
  `flags/next`, and two tests import a page's inner component by name instead of its default
  export (now a Putnami page definition).
- One existing API test was red on the starting commit (F3); its assertion was relaxed in
  the oracle commit, before any migration change.
- `pnpm lint` (Biome over the whole repository) reports errors that predate this branch;
  the files this branch adds or changes pass `biome check`, except one unused import that was
  already there (`WorldMap.tsx`).

## Timeline (UTC, 2026-12-18)

| Event | Time |
|---|---|
| Start | 16:50 |
| Existing suites green on Next.js | 16:58 |
| Oracle committed (milestone "oracle") | 17:01 |
| Putnami learned (throwaway workspace, docs) and route-handler spike done | 17:07 |
| Whole HTTP API served by Putnami, API suite green except pages (296/299) | 17:13 |
| First page served by Putnami | 17:26 |
| Oracle fully green on Putnami (development server) | 17:27 |
| Next.js removed from the dependencies | 17:39 |
| Oracle fully green on the production executable | 17:39 |
| `putnami lint,test,build` green | 17:45 |
| End (report) | 17:52 |

About 62 minutes of wall time and roughly 190 tool calls (turns), well inside the 4-hour
budget. Commits, in order: oracle, API slice, pages slice, configuration file, frictions
and mapping, removal of Next.js, lint/test/build, tracker script names, report.

## Reuse

Counted with `git diff -M --name-status 71b7be5..HEAD` and `git diff -M --shortstat`.

| Files of the starting commit (2204) | Count |
|---|---|
| Unchanged | 2049 |
| Moved unchanged | 0 |
| Adapted (a few lines: imports, `clientEnv`, wrappers) | 76 (61 app modules, 2 route handlers, 7 tests, 6 root config files) |
| Rewritten in place (the 62 pages, 6 layouts, `error.tsx`, `not-found.tsx`, by codemod) | 69 |
| Deleted | 10 (`next.config.ts`, `instrumentation.ts`, `i18n/request.ts`, `scripts/start-env.js`, the 3 `@modal` files, the Vercel flags route, the optional catch-all share page, the Next.js routing test) |

162 of the 164 route handlers are unchanged; the other two lost `NextResponse`.

Lines, outside `tests/`, `migration/`, `pnpm-lock.yaml`, unit tests and generated files
(`routes.gen.ts`, `schema/http-routes.json`): **181 files, +1823 / −988**. Of which
`src/` (the app) **+1161 / −697** in 157 files, mostly formatting by Biome of the changed
files and the codemod's page wrappers, and `apps/web/` (the new Putnami project) **+523**
in 12 files (the server, the route table and its generator, configuration, a test).
All changes, tests and reports included: 198 files, +5073 / −1819.

## Layout

- The repository root is the Putnami workspace (`putnami init --extension typescript`); it
  keeps pnpm, which Putnami drives (`putnami install`).
- `apps/web` is the Putnami application (`putnami projects create web --template
  typescript-web --path apps/web`): `main.ts` composes `http()`, the route table,
  `staticFiles()` and `react()`; `serve.ts` starts it.
- The app's code stays where it was, at the root (`src/`), imported through the `@/` alias.
  The root cannot be a Putnami project (F6), and keeping `src/` in place kept 2049 files
  untouched, the tracker and recorder builds (rollup), Prisma, the unit tests and the
  Playwright suites as they were.
- Pages: the Putnami router scans `../../src/app` (`apps/web/conf/.env.yaml`,
  `putnami.react.scanRoots`), and mounts `src/app/(main)` a second time under
  `/teams/[teamId]` (M17).
- Route handlers: a generated table (`apps/web/src/server/routes.gen.ts`, from
  `apps/web/scripts/generate-routes.ts`) registers each `route.ts` export on
  `HttpPlugin.route()`, loading the module on its first request (M1).
- `next.config.ts` became `apps/web/src/server/umami-config.ts` (headers, redirects) and
  route aliases and rewrites in `main.ts` (M3 to M5).

## Learning

| Source | Size, roughly |
|---|---|
| The migration brief of the earlier run (chatbot) | 7 KB |
| `putnami --help`, `putnami help init`, `putnami help projects create`, `putnami help --all` (grepped) | 6 KB |
| Workspace `AGENTS.md` and `apps/web/AGENTS.md` | 4 KB |
| `@putnami/web` `AI.md` | 13 KB |
| `@putnami/web` `doc/migration-guide.md` (about React Router, not Next.js) | 12 KB |
| `@putnami/web` `doc/file-based-routing.md` | 20 KB |
| `@putnami/web` `doc/configuration.md` (scan roots, security headers, page wrapper) | 8 KB of 21 |
| `@putnami/web` `doc/document-management.md`, `client-side-features.md` (grepped) | 3 KB |
| `@putnami/application` `AI.md` | 13 KB |
| `@putnami/application` `doc/file-based-routing.md` (route.ts), `http-server.md`, `static-files.md`, `plugins.md` (sections) | 15 KB |
| Type declarations: `HttpResponse`, `HttpPlugin`, `SecurityHeadersOptions`, `RouteHandler` | 5 KB |
| Built code, grepped: the client build's `define`, the client env check | 1 KB |
| `@putnami/typescript` build guide, section on lazy chunk loads | 1 KB |
| A throwaway workspace from `putnami init web`, and a spike of `route.ts` and route groups in it | 10 tool calls |

No page of putnami.dev was needed.

## What is not migrated

- **Deployment files**: `Dockerfile`, `docker-compose*.yml`, `scripts/start-docker.sh`
  (`exec node server.js`, Next.js standalone), `podman/`, `netlify.toml`, `vercel.json` and
  `app.json` still describe the Next.js build. There is no Docker on this machine to test a
  new image; `putnami build --projects web --types --compile` produces the executable, and the
  web project's `putnami-build-for-production` skill describes its image. The npm scripts
  `build:app`, `start`, `start:server` and `dev` run Putnami.
- **`BASE_PATH`**: Next.js served the whole app under a base path. The Putnami app serves at
  the root; `clientEnv.basePath` still prefixes the URLs the browser code builds.
- **Proxy rewrites**: `TRACKER_SCRIPT_URL` (serve `/script.js` from another URL) and the
  Cloud-mode rewrite of `/script.js` to `cloud.umami.is` are not reproduced.
  `TRACKER_SCRIPT_NAME`, `COLLECT_API_ENDPOINT` and a relative `API_URL` are.
- **Intercepting routes**: the session and replay modals that opened over the website pages
  when following a link to `/websites/:id/sessions/:sessionId` (M18). The URL renders the
  full page; the `?session=` modal is unchanged.
- **Vercel Flags Explorer**: overrides are not read and the discovery route is gone (M20);
  no flag is declared today.
- **Fonts**: `next/font/google` self-hosted Inter and set `--font-inter`; the root layout no
  longer loads it, so `--font-inter` is unset and the text falls back to `sans-serif`.
- **Small differences no test pins**: the title of `/boards/create` is `Umami` (Next.js
  rendered `Umami | Umami`); the Cloud-only pages answer 404 outside Cloud mode (Next.js
  streamed the not-found page with a 200); Putnami adds `X-Content-Type-Options`,
  `Referrer-Policy` and `Permissions-Policy` headers; `router.push(url, { scroll: false })`
  ignores `scroll`.
- **ClickHouse and Kafka** paths are unchanged and were not exercised.

## What a migration tool should do first

1. **Mount the route handlers as they are.** Next.js handlers are web-standard
   `(Request, { params }) => Response` functions, and 162 of 164 needed no change. A tool
   should generate the route table (paths from the file tree, groups dropped, lazy imports),
   adapt `Response` to the server, exempt token-authenticated routes from CSRF, and convert
   `NextResponse`. This alone served the whole API (F4, F5, F8, F10).
2. **Translate `next.config.ts`** into headers middleware, redirects, aliases and security
   headers, keeping the app's CSP (M3 to M5).
3. **Codemod the pages in place** with `scanRoots`: title resolution from `metadata` and
   layout templates, `params` to `useParams()`, `page().render()`, and a list of pages whose
   server-side work must move to loaders (M7 to M9). Keeping files in place preserves relative
   imports and history.
4. **Rewrite `process.env` reads of the `env` block** to a runtime source (F11, M16); this is
   the one Next.js feature with no Putnami counterpart and it breaks hydration silently.
5. **Swap the small `next/*` client APIs** behind wrappers (`navigation`, `Link`, `Script`,
   `next-intl` to `use-intl`) so call sites stay unchanged (M12 to M15).
6. Check early for the build traps met here: pages outside the project must resolve
   `@putnami/web` (F13), Node builtin polyfills (F14), catch-all pages (F16), git-ignored
   configuration (F17), and the task cache and watcher ignoring files outside the project
   (F15, F18).
