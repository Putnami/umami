# Report: Umami from Next.js to Putnami TypeScript, with Putnami's Next.js tooling on the latest canary

Umami 3.5.1, from commit `71b7be5`, migrated from Next.js 16.4.6 (App Router) to Putnami
TypeScript with `putnami init --from next`, the `@putnami/next` extension (`putnami next
plan`, `putnami next migrate`) and the `migrate-from-next` skill it installs, on the canary
channel of 2026-12-21. PostgreSQL only; the ClickHouse and Kafka paths are unchanged and were
not exercised.

**The whole app is migrated.** All 163 route handlers (the 164th, Vercel's
`/.well-known/vercel/flags`, is dropped) and 62 pages with their 6 layouts are served by the
Putnami project `apps/web`. The Next.js app is gone: `next`, `next-intl`, the Flags SDK and
`@netlify/plugin-nextjs` are no longer dependencies, no source file imports them, and the
`@putnami/next` extension is removed. What is left is listed under
[What is not migrated](#what-is-not-migrated).

## Versions

| Tool | Version |
|---|---|
| `putnami` CLI | `0.8.0-20261221082107-f34c32b57`, from `putnami upgrade --global --channel canary` (was `0.7.1`, which had no `--from next`) |
| `@putnami/next` extension (removed at the end) | `0.7.2-20261221082107-f34c32b57` |
| `@putnami/dev` extension | `0.8.0-20261221082107-f34c32b57` |
| `@putnami/typescript` extension | `0.8.0-20261221123246-15900aa5a` |
| `typescript-web` template | `0.8.0-20261220111912-08adec212` |
| `@putnami/application`, `@putnami/web`, `@putnami/runtime`, `@putnami/ui` | `0.8.0-20261221123246-15900aa5a` (the `canary` dist-tag of `npm.putnami.dev`; meets the required floor) |
| Bun (installed by Putnami) | 1.4.5 |
| Node.js / pnpm | 22.23.5 / 12.3.4 |
| PostgreSQL | 16, local server, no Docker |

`putnami init --from next`, `putnami next plan` and `putnami next migrate` exist on this
canary. `putnami upgrade --channel canary` in the workspace found everything up to date.

## Results

Against the final commit, unless stated.

| Suite | Next.js (oracle commit) | Putnami, compiled executable |
|---|---|---|
| API suite (Playwright, request only; `apps/umami/tests/api`) | 290 passed, 0 failed, 0 skipped; coverage 186/192 operations (6 uncovered before the migration too) | 290 passed, 0 failed, 0 skipped; same coverage |
| Browser suite (Playwright, Chromium; `e2e/`) | 47 passed, 0 failed, 0 skipped | 47 passed, 0 failed, 0 skipped |
| of which oracle additions | 11 API tests (`oracle-http.spec.ts`), 8 browser tests (`oracle-pages.spec.ts`) | same, all passed |
| Unit tests (Vitest) | 1559 passed | 1506 passed in `apps/web` (`putnami test`) + 43 in `apps/umami` (tracker, recorder, coverage reporter) |
| `putnami lint,test,build --impacted` | — | passes (12 tasks) |
| `putnami build --projects web --types --compile` | — | succeeds: `.putnami/out/apps/web/~build/compile/serve.bundled-linux-x64` |

- The oracle ran three times in a row against the compiled executable, started from
  `apps/web` with `NODE_ENV=production`, each suite on a fresh database:
  `SERVER_CMD="NO_NEXT_BRIDGE=1 migration/serve-putnami.sh" migration/oracle.sh all`.
- The oracle's assertions are unchanged since the oracle commit (`a3da045`). Its files moved
  with the adoption (`tests/e2e` → `e2e`, F3; `tests/api` and `playwright.api.config.ts` →
  `apps/umami/`, F4), and six lines changed: `testDir` in `playwright.config.ts`, and five
  import paths of helpers the suites take from the app (`src/lib/crypto`,
  `src/lib/analytics-query`), which moved twice. `git diff -M --numstat a3da045..HEAD -- e2e
  apps/umami/tests playwright.config.ts` shows only those lines; `playwright.api.config.ts` is
  byte-identical.
- Unit tests: the Next.js-only test of the Flags SDK adapter is deleted with the adapter; the
  test of the `next.config` rewrites tests the ported rewrites (fewer cases: no base path);
  the error boundary test reads `useRouteError()` instead of the `reset` prop (F17).
- Lint: Biome's `noComponentHookFactories`, which already failed on the starting commit (F6),
  is a warning instead of an error.

## Timeline (UTC, 2026-12-21)

| Event | Time |
|---|---|
| Start | 12:47 |
| Existing suites green on Next.js (after F2) | 12:58 |
| Oracle committed (milestone "oracle") | 13:04 |
| Canary CLI installed (F1), repository adopted (app moved to `apps/umami`) | 13:05 |
| Target project created, plan written | 13:14 |
| 163 route handlers migrated (`migrate` loop, 8 minutes) | 13:24 |
| Oracle green with every route on Putnami, pages bridged to Next.js (compiled executable) | 13:30 |
| 70 pages and layouts migrated (`migrate` loop, 3.5 minutes) | 13:36 |
| First page served by Putnami | 13:45 |
| Oracle fully green on Putnami alone, no bridge (compiled executable) | 13:52 |
| `putnami lint,test,build --impacted` green | 14:12 |
| Next.js app removed; oracle green three times in a row | 14:19 |
| End (report) | 14:35 |

About 108 minutes of wall time and roughly 180 tool calls (turns), well inside the 4-hour
budget. Commits: oracle; adoption; route handlers; pages; removal of the Next.js app; report.

## Reuse

Counted with `git diff -M --name-status a3da045..HEAD` (the oracle commit is the starting
commit plus the oracle tests) and `git diff -M --shortstat`.

| Files of the oracle commit (2210) | Count |
|---|---|
| Unchanged in place (`packages/`, `.github/`, root docs) | 64 |
| Moved unchanged (`R100`, to `apps/umami/` or `apps/web/`) | 1709 |
| Moved and adapted (`R` below 100: imports rewritten by `migrate`, endpoint wrappers, page wrappers, paths) | 295 |
| Modified in place (workspace files: `package.json`, `pnpm-workspace.yaml`, lockfile, `biome.json`, `tsconfig.json`, `.gitignore`, `playwright.config.ts`, `migration/`) | 11 |
| Deleted (the Next.js pages and layouts, whose Putnami counterparts count as new files; `next.config.ts`, `instrumentation.ts`, `start-env.js`, the `@modal` routes, the Vercel flags route, the Flags SDK test, duplicates of copied modules) | 131 |

New files: 175 (pages and layouts, 55 team re-exports, 9 loaders, the Putnami project's
`main.ts`/`serve.ts`/config, `next-config.ts`, `navigation.ts`, `page-title.tsx`, fonts, the
moved generator scripts).

Lines outside `migration/`, the lockfile, the oracle tests and the generated
`apps/web/schema/http-routes.json`: **2252 files, +4422 / −2436**. Most of it is mechanical:
163 endpoint wrappers (one line each plus the `handleGET` rename), the page wrappers and their
titles, long relative imports, the 55 one-line team re-exports, formatting by `putnami lint`.
The framework glue written by hand (`next-config.ts`, `navigation.ts`, `page-title.tsx`,
`Link.tsx`, `main.ts`, `serve.ts`, the root layout and its loader, `conf/.env.yaml`):
**8 files, 419 lines**.

## Layout

- The repository root is the Putnami workspace; it keeps pnpm (`pnpm-workspace.yaml`, the
  lockfile, a `catalog:` for `@putnami/*`) and the browser suite (`e2e/`, `playwright.config.ts`).
- `apps/web` is the application, a Putnami TypeScript project from the `typescript-web`
  template: `src/api/**/route.ts` (served under `/api`), `src/routes/` (`/p/:slug`, `/q/:slug`,
  `/mcp`, `/compat/...`), `src/app/` (pages, layouts, loaders), the shared modules, `public/`,
  the OpenAPI generator, the Vitest suite.
- `apps/umami` is what the adoption moved there minus Next.js: the tracker and recorder
  (rollup), the Prisma schema and migrations, the database, geo and seed scripts, the API suite
  of the oracle, the Docker files. It is a pnpm member, not a Putnami project (F18).

## Learning

| Source | Size, roughly |
|---|---|
| The earlier migration's brief (chatbot, `migration/BRIEF.md`) | 7 KB |
| `putnami --help`, `help init`, `help upgrade`, `help projects create`, `help test`, `next --help`, `next migrate --help` | 10 KB |
| Workspace `AGENTS.md`, `apps/web/AGENTS.md` | 4 KB |
| The `migrate-from-next` skill: `SKILL.md` and its references (oracle, tooling, gaps, mapping, pages, middleware, services) | 35 KB |
| The plan `putnami next plan` wrote (`migration/migration-plan.md`, 1820 lines) | skimmed by section |
| `@putnami/application` `AI.md`, `doc/http-server.md` (route matching), type declarations (`HttpResponse`, `http().rewrite()`, `HttpMiddleware`, `redirect`) | 20 KB |
| `@putnami/web` `AI.md`, `doc/configuration.md` (`public`), type declarations (navigation hooks, `Title`, `HeaderLink`, `Link`, `PageDefinition`) | 20 KB |
| The compiled executable's embedded bundle, grepped (F10, F15) | 2 KB |

No page of putnami.dev was read.

## What `plan` and `migrate` did

- **Did well**: the adoption of a Next.js app at the root of a pnpm workspace with library
  packages (the previous run's F5 is gone), once the browser suite had a folder of its own; the
  inventory (routes, pages, layouts, the parallel and intercepting routes, the hidden route,
  the `next.config` keys and their counterparts, the public `env` names, the files no entry
  reaches); the moves of 163 route handlers in 8 minutes and 70 pages and layouts in 3.5, one
  command each; endpoint wrappers that run on the installed framework the first time (the
  API oracle passed at the first run); dropped segment config; `useParams()`; copying the ~770
  shared modules on first use and rewriting broken imports; named imports of moved routes; the
  skill's bridge snippet, which worked unchanged; the extension's clean removal.
- **Left by hand, as it said**: layouts (6), async server pages (5), metadata (63),
  `next/navigation` (21 files), `next/font`, `next/headers`, `public/`, `instrumentation.ts`,
  the `next.config` keys.
- **Did not say**: namespace and dynamic imports of moved routes (F9); module-level reads of
  the runtime environment (F8); server variables read in a page's render (three pages); the
  build scripts that write into `public/` (F19); the shared modules' tests it left behind (F17);
  that a rewrite cannot reach a page (F16).
- **Said wrongly**: that `putnami install` writes the pnpm catalog (F7).

## What is not migrated

- **Deployment files**: `Dockerfile`, `docker-compose*.yml`, `scripts/start-docker.sh`
  (`exec node server.js`), `podman/`, `netlify.toml`, `vercel.json` and `app.json` still
  describe the Next.js standalone build; there is no Docker here to test a new image. The npm
  scripts `build:app`, `start`, `start:server` and `dev` of `apps/umami` run Putnami.
- **Pre-build steps outside `putnami build`**: `pnpm --dir apps/umami build` (Prisma clients,
  tracker, recorder, geo, OpenAPI, packages) must run before `putnami build`; `apps/umami` is
  not a Putnami project.
- **`BASE_PATH`**: Next.js served the app under a base path; the Putnami app serves at the
  root. The client still prefixes the URLs it builds with `basePath`.
- **External rewrites**: `TRACKER_SCRIPT_URL` (serve `/script.js` from another URL) and the
  Cloud script rewrite proxy another origin; not ported.
- **Intercepting routes**: a session or replay opened by a link from a list renders the full
  page, where Next.js showed a modal over the list; the `?session=` modal is unchanged.
- **Vercel**: the Flags Explorer overrides and its `/.well-known/vercel/flags` route (no flag is
  declared), the `FlagValues` script.
- **Public `env` values** are build-time literals in `apps/web/conf/.env.yaml`, as Next.js
  inlined them at build time; changing one takes a new build.
- **Behaviors no test pins**: Putnami adds `X-Content-Type-Options` and its own security
  headers; `router.refresh()` reruns the loaders instead of refreshing server components;
  `prefetch` maps to `intent`/`none`.
- **Workarounds of framework gaps** (each says so in a comment): the static imports in
  `lib/mcp/dispatch.ts` and the lazy `@umami/mcp` import (F10, F15); the 55 team re-export
  pages (F16); `punycode/` (F13).

## What a migration tool should do first, from this run

1. **Close the build gaps that broke a green build at runtime**: the compiled executable
   crashed twice at start on Bun's zod init order (F10, F15) while `putnami serve` ran; a smoke
   start of the executable in `--compile` would have caught it.
2. **Let rewrites reach pages** (F16), or generate the alias pages itself: Next.js apps use
   rewrites for team, locale and tenant prefixes.
3. **Port metadata titles and `next/navigation`** in the codemod: both were mechanical here
   (a 40-line script, a 70-line module) and touched 84 files.
4. **Carry what moves with a module**: a shared module's tests (F17), the scripts that write
   into `public/` (F19), and namespace or dynamic imports of a moved route (F9).
5. **Keep `putnami install` and `projects sync` honest in a pnpm workspace**: the catalog (F7),
   the cache and lockfile peers (F12), and adopted library packages that fail the build with an
   internal error (F18).

## Compared with earlier runs

The first run (branch `work/adoring-thompson-4y8k45-phase-a`) used Putnami's installed docs
only, on the canary of 2026-12-18; the second (`work/adoring-thompson-4y8k45-phase-b-next-tools`)
used the Next.js tooling on the canary of 2026-12-19, with the framework packages at `0.7.1`
because npm served no canary then. Their `migration/REPORT.md` and `migration/FRICTIONS.md`
were read after this run's migration was done and its oracle passed.

### Side by side

| | First run (docs only) | Second run (tooling, canary 12-19) | This run (tooling, canary 12-21) |
|---|---|---|---|
| CLI / framework | `0.7.2-…a9356ad1d` / `0.7.2-…ea16836d9` | `0.7.2-…c50acfb7f` / `0.7.1` | `0.8.0-…f34c32b57` / `0.8.0-…15900aa5a` |
| Wall time | about 62 min | about 95 min | about 108 min |
| Turns (tool calls) | about 190 | about 300 | about 180 |
| Frictions logged | 20 | 27 | 19 |
| Constructs in `MAPPING.md` | 23 | 24 (2 by the tools, 6 after a fix, 16 not covered) | 24 (5 by the tools, 5 after a fix, 14 not covered) |
| Start → oracle committed | 11 min | 10 min | 17 min (F1: the canary CLI came after the oracle) |
| Start → whole API on Putnami (oracle green, pages bridged) | 23 min | 31 min | 43 min |
| Start → first page on Putnami | 36 min | 44 min | 58 min |
| Start → oracle fully green on Putnami | 37 min (development), 49 min (executable) | 50 min (development), 75 min (executable) | 65 min (executable, directly) |
| Start → Next.js removed, all checks green | 55 min | 72 min | 92 min |
| Coverage of the migration | whole app; Next.js removed | whole app; Next.js app and extension removed | whole app; Next.js app and extension removed |
| Layout | app at the root `src/`, scanned by `apps/web` | everything in `apps/web` | app in `apps/web`; non-Next tooling and the API suite in `apps/umami` |
| Files of the start: unchanged / moved unchanged / adapted / deleted | 2049 / 0 / 145 / 10 | 64 / 1695 / 364 / 87 | 64 / 1709 / 306 / 131 |
| Lines outside tests, `migration/`, lockfile, generated files | +1823 / −988 (181 files) | +4887 / −2786 (607 files) | +4422 / −2436 (2252 files, renames included); hand-written glue 419 lines |
| Oracle, API suite | 299 / 299 | 281 / 281 | 290 / 290 |
| Oracle, browser suite | 48 / 48 | 72 / 72 | 47 / 47 |
| Unit tests | 1543 passed | 1535 passed | 1506 + 43 passed |
| `putnami lint,test,build` | workspace-wide green | `--projects web` green; workspace-wide fails on library packages | `--impacted` green (workspace limited to `apps/web`) |
| Not migrated | Docker files, `BASE_PATH`, external rewrites, intercepting routes, Flags Explorer, Inter font | Docker files, `BASE_PATH`, intercepting routes, Flags Explorer, Inter font, pre-build step | Docker files, `BASE_PATH`, external rewrites, intercepting routes, Flags Explorer, pre-build step |

Each run wrote its own characterization tests on top of the same existing suites, so the
oracle counts are not comparable one to one; each passes in full against a compiled Putnami
executable. Times include environment set-up; this run also lost its first minutes to the
blocked CLI upgrade (F1).

### Frictions

**Gone** (met in an earlier run, not here):
- The codemod targeting a framework release npm does not serve, every route answering `{}`
  (second run F10, first run F5): the canary framework is published on `npm.putnami.dev` and the
  endpoint wrappers worked at the first oracle run.
- Adoption refusing a Next.js app at the root of a pnpm workspace (second run F5): it adopts
  it now, moving the app to `apps/<name>`.
- `init --from next` resolving the extension on `latest` (second run F4), the template failing
  until `@putnami/typescript` is installed (second run F6): the template installed its extension
  on the canary channel.
- No way to bridge the two apps during the move (second run F12): the skill gives a bridge
  middleware, which worked unchanged.
- The skill calling `next.config` rewrites "no counterpart" (second run F11): the plan now maps
  each key to its counterpart.
- No way to give the browser the `env` of next.config (first run F11, second run F17):
  `putnami.react.public` in `conf/.env.yaml` does it, and the plan names the values.
- Static files and a symlinked `public/` (second run F18), a root layout replaced by a group
  layout (second run F16), the optional catch-all page failing the inventory (first run F16,
  second run F15), Vitest unable to import `@putnami/*` on Node (second run F21), lint's skip
  guard (second run F22): not met.
- Everything the first run met by keeping the app at the root (its F6, F13, F15, F17, F18, F20),
  as in the second run.

**Still there**:
- The environment: pnpm 12 (handled before the timer here), the Playwright browser build (F2),
  the stale API assertion (F2), the pre-existing Biome errors (F6).
- `putnami install` not writing the pnpm catalog, although the skill says so (F7 in both
  tool runs).
- A new dependency linked to a missing directory (first run F12, second run F13, here F12:
  the importer written without peer suffixes; `pnpm install --fix-lockfile` repairs it).
- `punycode` resolving to Bun's polyfill (first run F14, second run F14, here F13).
- The build importing every route module, so a module-level database client fails it (second
  run F9, here F8; the error message now names the variables and links the doc).
- `migrate` leaving imports of moved routes and the shared modules' tests behind (second run
  F8, here F9 and F17).
- The compiled executable crashing at start in zod while `putnami serve` runs (second run F24,
  here F10 and F15, twice, with two different import paths).
- The workspace adopting the pnpm library packages, which then fail the build (second run F23,
  here F18, now with an internal-looking error).
- The page rewrite for `/teams/:teamId/*` (first run M17, second run M16, here F16): all three
  runs ended with a second mount or one-line re-exports of the pages.
- Next.js tolerated type errors; Putnami's build does not (second run F20, here part of F9).

**New**:
- The adoption refusing a Playwright suite that shares `tests/` with another suite, after
  writing the workspace files (F3), and leaving the second suite's config behind a root script
  that no longer finds it (F4).
- Paths from the moved app to the workspace packages and the shared Biome config (F5), and
  the build scripts writing into `public/` (F19).
- `putnami install` served from cache after `migrate` added packages (F12).
- CSS `url()` with an absolute path failing the client build (F14).
- The global CLI upgrade blocked by this session's permission layer at first (F1), not a
  Putnami issue.
