# Report: Umami from Next.js to Putnami TypeScript, with Putnami's Next.js tooling on the canary of 2026-12-22

Umami 3.5.1, from commit `71b7be5`, migrated from Next.js 16.4.6 (App Router) to Putnami
TypeScript with `putnami init --from next`, the `@putnami/next` extension (`putnami next
plan`, `putnami next migrate`) and the `migrate-from-next` skill it installs. PostgreSQL
only; the ClickHouse and Kafka paths are unchanged and were not exercised.

**The whole app is migrated.** All 164 route handlers (163 through `migrate`, the Vercel Flags
discovery route by hand) and the 64 pages with their 6 layouts are served by the Putnami
project `apps/web`. The Next.js app is deleted: `next`, `next-intl` and `@netlify/plugin-nextjs`
are no longer dependencies, no file imports them, and the `@putnami/next` extension is removed.
What is left is under [What is not migrated](#what-is-not-migrated).

## Versions

| Tool | Version |
|---|---|
| `putnami` CLI | `0.8.0-20261222125010-ab276918e`, from `putnami upgrade --global --channel canary` (was `0.7.1`) |
| `@putnami/next` extension (removed at the end) | `0.7.2-20261222110823-4b1b7f687` |
| `@putnami/dev` extension | `0.8.0-20261222110823-4b1b7f687` |
| `@putnami/typescript` extension | `0.8.0-20261222135559-f2e743d7c` (with `--channel canary`; `0.7.1` without it, F4) |
| `typescript-web` template | resolved by `projects create --channel canary` |
| `@putnami/application`, `@putnami/web`, `@putnami/runtime`, `@putnami/ui` | `0.8.0-20261222135559-f2e743d7c`, the `canary` dist-tag of `npm.putnami.dev`: meets the required floor exactly |
| Bun (installed by Putnami) | 1.4.5 |
| Node.js / pnpm | 22.24.0 / 12.3.4 |
| PostgreSQL | 16, local server, no Docker |

The canary ships `putnami init --from next` and the `@putnami/next` extension with `putnami
next plan` and `putnami next migrate`. `putnami upgrade --channel canary` inside the workspace
found everything up to date. The versions were checked first in a throwaway clone of the
repository, so that the starting tree stayed untouched until the oracle was committed.

`putnami install` after `migrate` added packages: it installed them. Its output, after the
163 routes had added 40 packages to `apps/web/package.json`:

```
  warning: putnami install rewrote 1 committed file(s): pnpm-lock.yaml — commit or revert them before relying on --impacted
  ✓ Workspace index refreshed
  ✓ Workspace setup completed (@putnami/typescript)
```

`apps/web/node_modules` then held every added package (`@prisma/client`, `@umami/react-zen`,
`next-intl`, ...), and the workspace's `pnpm-workspace.yaml` had the `catalog:` entries of the
`@putnami/*` packages. The same held after the pages' `migrate` (two more packages) and after
each `putnami deps add`.

## Results

Against the final commit.

| Suite | Next.js (oracle commit, production build) | Putnami (compiled executable, final commit) |
|---|---|---|
| API suite (`tests/api`, Playwright, request only) | 281 passed, 0 failed, 0 skipped; coverage 192/192 operations | 281 passed, 0 failed, 0 skipped; coverage 192/192 |
| Browser suite (`tests/e2e`, Playwright, Chromium) | 117 passed, 0 failed, 0 skipped | 117 passed, 0 failed, 0 skipped |
| of which oracle additions | 2 API tests (`saved-report-views.spec.ts`), 79 browser and HTTP tests (`oracle-http.spec.ts`, `oracle-pages.spec.ts`) | same, all passed |
| Unit tests (Vitest, `putnami test`) | passed (`putnami test` on the adopted app) | 1551 passed, 0 failed |
| `putnami build --projects web --types --compile` | — | succeeds |
| `putnami lint,test,build --impacted` | `lint` failed on 9 Biome errors of the starting commit (F7) | `test` and `build` pass; `lint` fails on the same pre-existing Biome errors, and on nothing else |

- The oracle ran green three times in a row against the compiled executable, started from
  `apps/web` with `NODE_ENV=production`, then once more after the bridge was deleted. Each run
  is `PLAYWRIGHT_BASE_URL=... pnpm exec playwright test -c playwright.api.config.ts` and
  `PLAYWRIGHT_BASE_URL=... PLAYWRIGHT_SKIP_WEB_SERVER=1 pnpm exec playwright test`, each suite
  on its own database (the browser suite replaces the admin password).
- Before the oracle commit, the existing suites needed two changes to be green on Next.js: one
  API assertion did not allow the `grandTotal` field the endpoint returns, and the coverage
  check failed on six saved funnel and goal views no spec called (now covered by
  `saved-report-views.spec.ts`).
- The oracle's assertions are unchanged since the oracle commit (`a4440e8`). `git diff
  a4440e8..HEAD -- tests` shows six changed lines, all import paths of two helpers the suites
  take from the app (`src/lib/crypto`, `src/lib/analytics-query`): rewritten by the adoption,
  then by hand when the Next.js app was deleted.
- Unit tests: one test of the `next.config` rewrites now tests the Putnami rewrite (without
  the base path case, since the base path is dropped); a page and an error boundary are
  exported by name for their tests; mocks of `next/navigation` mock `@/lib/navigation` (F25).

## Timeline (UTC, 2026-12-22)

| Event | Time |
|---|---|
| Start | 14:05 |
| Canary CLI installed and its versions checked (throwaway clone) | 14:07 |
| Existing suites green on Next.js | 14:14 |
| Oracle committed (milestone "oracle") | 14:17 |
| Repository adopted, app moved to `apps/umami`, oracle green again (commit) | 14:27 |
| Target project created, plan written | 14:28 |
| 163 route handlers migrated (`migrate` loop, 9 minutes) | 14:37 |
| Whole API on Putnami: API oracle green, pages bridged to Next.js | 14:47 |
| API oracle green on Putnami with no Next.js at all (commit at 14:51) | 14:48 |
| 70 pages and layouts migrated (`migrate` loop, 5 minutes) | 14:57 |
| First page served by Putnami | 15:03 |
| Oracle fully green on Putnami alone (`putnami serve`, no bridge; commit at 15:06) | 15:05 |
| Oracle fully green against the compiled executable | 15:16 |
| Next.js app removed, unit tests green (commit) | 15:26 |
| Oracle green three times in a row against the executable | 15:31 |
| Bridge deleted, oracle green again; end (report) | 15:38 |

About 93 minutes of wall time and roughly 215 tool calls (turns), well inside the 4-hour
budget. Commits: oracle; adoption; API; pages; finish (Next.js removed); generated client
untracked; report.

## Reuse

Counted with `git diff -M --name-status a4440e8..HEAD` (the oracle commit is the starting
commit plus the oracle tests) and `git diff -M --shortstat`.

| Files of the oracle commit (2208) | Count |
|---|---|
| Unchanged in place (`packages/`, `.github/`, most of `tests/`, root docs) | 122 |
| Moved unchanged (`R100`, into `apps/web/`) | 1691 |
| Moved and adapted (`R` below 100: endpoint and page wrappers, rewritten imports, formatting, paths) | 301 |
| Modified in place (`package.json`, `pnpm-workspace.yaml`, lockfile, `.gitignore`, six oracle files, ...) | 13 |
| Deleted (Next.js pages and layouts whose rewritten counterparts git counts as new files, `next.config.ts`, `instrumentation.ts`, `i18n/request.ts`, `postcss.config.js`, `start-env.js`, `docker/proxy.ts`, the `@modal` routes, the Flags route) | 81 |

New files: 104 (the rewritten pages and layouts, 8 loaders, `main.ts`, `serve.ts`, the
project's config and `conf/.env.yaml`, `http-config.ts`, `flags-discovery.ts`, `csp.ts`'s copy,
`NotFoundContent.tsx`, `start-server.js`, the self-hosted font, workspace files, `migration/`).

Lines: **2190 files, +10704 / −4030** in all; outside `tests/`, `migration/`, the lockfile,
generated files (`apps/web/schema/`, the Prisma client): **2180 files, +4579 / −2391**. Most of
it is mechanical: 163 endpoint wrappers (the `handleGET` rename and one `export const` line
each), 64 page wrappers and their titles, rewritten imports, the `typeof process` guards
`migrate` added, formatting by `putnami lint`. The framework glue written by hand (`main.ts`,
`serve.ts`, `http-config.ts`, `flags-discovery.ts`, `Link.tsx`, the root layout and its loader,
`conf/.env.yaml`, `start-server.js`): **9 files, about 400 lines**.

## Layout

- The repository root is the Putnami workspace (`putnami.workspace.json`, pnpm with its
  lockfile and a `catalog:` for `@putnami/*`), with the two Playwright suites (`tests/api`,
  `tests/e2e`) and their configs, as the adoption left them.
- `apps/web` is the whole application, a Putnami TypeScript project from the `typescript-web`
  template: `src/api/**/route.ts` (under `/api`), `src/routes/` (`/p/:slug`, `/q/:slug`, `/mcp`,
  `/compat/...`), `src/app/` (pages, layouts, loaders), the shared modules, `public/`, the
  Prisma schema and migrations, `db/`, the tracker and recorder builds, `scripts/`, the Vitest
  suite, the Docker files.
- `packages/api-client` and `packages/mcp` stay where they were, pnpm members the workspace
  does not include as projects.

## Learning

| Source | Size, roughly |
|---|---|
| The earlier migration's brief (chatbot, `migration/BRIEF.md`) | 7 KB |
| `putnami --help`, `help init`, `next --help`, `next plan --help`, `next migrate --help`, `projects create --help`, `serve --help`, `help build`, `deps add --help` | 12 KB |
| Workspace `AGENTS.md` | 1 KB |
| The `migrate-from-next` skill: `SKILL.md` and its references (tooling, oracle, gaps, mapping, pages, services, middleware) | 35 KB |
| The plan (`migration/migration-plan.md`, 1789 lines) | read by section |
| `@putnami/application`: `doc/http-server.md` (routing, middleware), `doc/static-files.md`, `doc/build.md`, type declarations (`HttpResponse`, `http().rewrite()`, `HttpMiddleware`, `SecurityHeadersOptions`, `redirect`) | 25 KB |
| `@putnami/web`: `AI.md`, `doc/data-loading.md` (loaders, errors), `doc/document-management.md`, `doc/configuration.md` (`public`), `Link` and `Title` declarations | 20 KB |
| `@putnami/typescript` extension docs (`02-build.md`, searched for pre-build steps) | 5 KB |

No page of putnami.dev was read, and no earlier run's code or report before the migration was
done and its oracle green.

## What `plan` and `migrate` did

- **Did well**: the adoption of a root Next.js app beside pnpm library packages, keeping both
  Playwright suites at the root; the inventory (routes, pages, layouts, the `@modal` slot and
  intercepting routes, the hidden route, the `next.config` keys with their counterparts, the
  client `env` values with every module that reads them, the module-level env reads); 163 route
  moves in 9 minutes and 70 page and layout moves in 5, one command each, with no failure;
  endpoint wrappers that worked the first time (the API oracle was green at its first run, and
  green again without Next.js at all); contracts and route tests moving with their routes;
  imports of moved routes rewritten, the MCP dispatcher's dynamic imports included; `useParams()`
  pages; the `next/navigation` module; `typeof process` guards; `putnami install` installing
  what `migrate` added, catalog included; the skill's bridge, unchanged; clean extension removal.
- **Left by hand, as it said**: the root layout and two other async layouts, five async pages,
  `error.tsx`, `notFound()`/`redirect()`, the `next.config` keys, `public/`, `instrumentation.ts`,
  the client `env` values.
- **Said it did, but did not**: the `metadata` title codemod (F14); two path rewrites of the
  adoption (F6).
- **Did not say**: the root manifest's module type (F5), the `@/` alias of the project (F9),
  Prisma's client at load (F10), the default security headers (F11), `next/link` props (F12),
  `next-intl` (F17), `punycode` (F18), ambient declarations (F19), the template's not-found page
  (F15), the files no entry reaches (F21), the build steps around `next build` (F22), the unit
  tests (F25).

## What is not migrated

- **Docker image**: the `Dockerfile`, `docker-compose.test.yml` and `scripts/start-docker.sh`
  are rewritten for the Putnami executable, but not built or run: there is no Docker here.
  `podman/`, `netlify.toml`, `vercel.json` and `app.json` are moved unchanged and still
  describe Next.js deployments.
- **`BASE_PATH`**: Next.js served the app under a base path; the Putnami app serves at the root
  (the plan's choice). The client still prefixes the URLs it builds with `basePath`, empty.
- **Client values at build time**: the nine `env` values of next.config are literals in
  `apps/web/conf/.env.yaml`; Next.js read them from the build's environment (F16).
- **Intercepting routes**: a session or replay opened from a list renders its page, where
  Next.js showed a modal over the list; the `?session=` modal is unchanged (F26).
- **Flags Explorer overrides**: `evaluate()` of `flags/next` read the override cookie; flags are
  now evaluated without it (none is declared). The discovery endpoint is served.
- **The build steps around the Putnami build**: `pnpm --dir apps/web build` runs `check:env`,
  `build:assets` (Prisma clients, tracker, recorder, GeoIP, OpenAPI, packages), `check:db`,
  then `putnami-build`; `putnami build` alone does not run them (F22).
- **PostCSS**: `postcss-preset-env` and `postcss-flexbugs-fixes` ran on the CSS under Next.js;
  Bun's CSS build runs no PostCSS step. No test pins a difference.
- **Behaviors no test pins**: Putnami adds `X-Content-Type-Options` and `Referrer-Policy`, and
  a nonce in the page CSP's `script-src`; `router.refresh()` reruns the loaders; `prefetch`
  maps to `intent`/`none`; the head's icon links are added after hydration.
- **Lint**: the 9 Biome errors of the starting commit are still there.

## What a migration tool should do first, from this run

1. **Make the codemods do what the reference says**: the `metadata` titles (60 pages, F14) and
   the `next/link` props (F12) were mechanical, and the reference already describes them.
2. **Write the project's TypeScript settings with the first move** (F9) and copy the ambient
   declarations (F19): both stopped the first `serve` and the first type-check.
3. **Carry the rest of the app at the end**: the files no entry reaches and the build files
   (F21), the app's unit tests with their mocks (F25), and give the project a place for the
   build steps that ran before `next build` (F22).
4. **Cover the common libraries tied to Next.js**: `next-intl` to `use-intl` (F17), `flags/next`
   (M6).
5. **Say what changes by default**: the security headers (F11), a page-level `notFound()` (F20),
   public values that must be literals (F16).

## Compared with earlier runs

The first run (branch `work/adoring-thompson-4y8k45-phase-a`) used Putnami's installed docs
only, on the canary of 2026-12-18; the second (`work/adoring-thompson-4y8k45-phase-b-next-tools`)
used the Next.js tooling on the canary of 2026-12-19, with the framework packages at `0.7.1`; the
third (`work/adoring-thompson-4y8k45-phase-b-next-tools-2`) used the tooling on the canary of
2026-12-21. Their `migration/REPORT.md` and `migration/FRICTIONS.md` were read after this run's
migration was done and its oracle green. The figures of the earlier runs come from their reports.

### Side by side

| | First run (docs only) | Second run (tooling, 12-19) | Third run (tooling, 12-21) | This run (tooling, 12-22) |
|---|---|---|---|---|
| CLI / framework | `0.7.2-…a9356ad1d` / `0.7.2-…ea16836d9` | `0.7.2-…c50acfb7f` / `0.7.1` | `0.8.0-…f34c32b57` / `0.8.0-…15900aa5a` | `0.8.0-…ab276918e` / `0.8.0-…f2e743d7c` |
| Wall time | about 62 min | about 95 min | about 108 min | about 93 min |
| Turns (tool calls) | about 190 | about 300 | about 180 | about 215 |
| Frictions logged | 20 | 27 | 19 | 26 (4 environment or pre-existing) |
| Start → oracle committed | 11 min | 10 min | 17 min | 12 min |
| Start → whole API on Putnami (pages bridged) | 23 min | 31 min | 43 min | 42 min |
| Start → first page on Putnami | 36 min | 44 min | 58 min | 58 min |
| Start → oracle fully green on Putnami | 37 min (dev), 49 min (executable) | 50 min (dev), 75 min (executable) | 65 min (executable) | 60 min (dev), 71 min (executable) |
| Start → Next.js removed, checks green | 55 min | 72 min | 92 min | 81 min |
| Coverage of the migration | whole app | whole app | whole app | whole app |
| Layout | app in the root `src/`, scanned by `apps/web` | everything in `apps/web` | app in `apps/web`; tooling and API suite in `apps/umami` | everything in `apps/web`; both suites at the root |
| Files of the start: unchanged / moved unchanged / adapted / deleted | 2049 / 0 / 145 / 10 | 64 / 1695 / 364 / 87 | 64 / 1709 / 306 / 131 | 122 / 1691 / 314 (301 moved, 13 in place) / 81 |
| Lines outside tests, notes, lockfile, generated | +1823 / −988 (181 files) | +4887 / −2786 (607 files) | +4422 / −2436 (2252 files); glue 419 lines | +4579 / −2391 (2180 files); glue about 400 lines |
| Oracle, API suite | 299 / 299 | 281 / 281 | 290 / 290 | 281 / 281, coverage 192/192 |
| Oracle, browser suite | 48 / 48 | 72 / 72 | 47 / 47 | 117 / 117 |
| Unit tests | 1543 passed | 1535 passed | 1506 + 43 passed | 1551 passed |
| `putnami lint,test,build` | green | `--projects web` green | `--impacted` green (lint rule lowered to a warning) | `test`, `build` green; `lint` red on the 9 pre-existing errors only |
| Not migrated | Docker, `BASE_PATH`, external rewrites, intercepting routes, Flags Explorer, Inter font | Docker, `BASE_PATH`, intercepting routes, Flags Explorer, Inter font, pre-build step | Docker, `BASE_PATH`, external rewrites, intercepting routes, Flags Explorer, pre-build step | Docker (rewritten, unverified), `BASE_PATH`, intercepting routes, Flags overrides, pre-build step |

Each run wrote its own characterization tests on top of the same existing suites, so the
oracle counts are not comparable one to one; this run's browser oracle visits every page
(title, heading, no error) and pins the HTTP behavior of next.config. Each run's oracle passes
in full against a compiled Putnami executable.

### Frictions

**Gone** (met in an earlier run, not here):
- A rewrite not reaching a page (third run F16, and the alias pages of all three runs):
  `http().rewrite()` to `/teams/:teamId/*` serves the page and its data requests; no alias page.
- `putnami install` not writing the pnpm catalog (second run F7, third run F7): it writes it.
- `migrate` missing namespace and dynamic imports of a moved route (second run F8, third run
  F9): the MCP dispatcher's dynamic imports were rewritten to `handleGET`.
- The adoption refusing a Playwright suite that shares `tests/` (third run F3) and moving the
  second suite into the app (third run F4): both suites stay at the root and run.
- `putnami install` served from cache, lockfile peers missing (third run F12, second run F13,
  first run F12): not met.
- The workspace adopting the pnpm library packages, which then fail the build (second run F23,
  third run F18): the workspace includes only the app.
- The zod crash of the executable returning once pages load lazily (third run F15): one crash,
  fixed by the option its message names.
- CSS `url()` with an absolute path (third run F14), Vitest on Node and `@putnami/*` (second run
  F21), the optional catch-all page (first run F16, second run F15): not met.
- The codemods targeting an unpublished framework (second run F10): not met.

**Still there**:
- The environment: pnpm 12 (F1), the Playwright browser build (F2), a stale API assertion (in
  this run's oracle notes), the pre-existing Biome errors (F7).
- The build loading every route module, so Prisma's client created at load fails it (second
  run F9, third run F8, here F10); the message names the variables.
- `punycode` resolving to Bun's polyfill (in all four runs; here F18).
- The compiled executable crashing at start in zod while `serve` runs (second run F24, third
  run F10/F15, here F23), now with a message that names `compileSplitting`.
- Paths from the moved app to the workspace packages (third run F5, here F6), now with a message
  that claims a rewrite it did not make.
- `migrate` leaving the app's unit tests behind (second run F8, third run F17, here F25).
- No place for the steps before `putnami build` (second run F26, third run's "not migrated",
  here F22).
- `metadata` titles and layout templates by hand (third run F11, here F14), although the
  reference now says the codemod does them.
- `next/link` props (third run's hand-written `Link.tsx`, here F12).
- Removing the extension leaving a trace (second run F25, here F24: the deleted app's include).
- Intercepting routes without counterpart (all four runs).
- The template channel when `--channel` is not passed (second run F4, here F4, on `projects
  create`).

**New**:
- The root manifest losing `"type": "module"` (F5).
- The project's `tsconfig.json` without the `@/` alias the migrated code uses (F9).
- Putnami's default security headers, `X-Frame-Options: DENY` among them (F11).
- Scripts copied into `src/scripts/` that `tsx` cannot run as CommonJS (F13).
- The template's `not-found.tsx` blocking the app's (F15).
- Public values that must be literals (F16; the third run listed it as not migrated).
- `next-intl` absent from the plan (F17), ambient declarations not copied (F19), page-level
  `notFound()` semantics (F20), the files no entry reaches (F21).
- The canary packages visible only on `npm.putnami.dev` when checking versions (F3).
