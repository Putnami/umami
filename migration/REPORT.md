# Report: Umami from Next.js to Putnami TypeScript, with Putnami's Next.js tooling

Umami 3.5.1, from commit `71b7be5`, migrated from Next.js 16.4.6 (App Router) to Putnami
TypeScript with `putnami init --from next`, the `@putnami/next` extension (`putnami next
plan`, `putnami next migrate`) and the `migrate-from-next` skill it installs. PostgreSQL only;
the ClickHouse and Kafka paths are unchanged and were not exercised.

**The whole app is migrated.** All 164 route handlers and 66 pages are served by the Putnami
project `apps/web`; the Next.js app is deleted, `next`, `next-intl` and the Flags SDK are no
longer dependencies (nor in the lockfile), no source file imports `next`, and the
`@putnami/next` extension is removed. What is left is listed under
[What is not migrated](#what-is-not-migrated).

## Versions

| Tool | Version |
|---|---|
| `putnami` CLI | `0.7.2-20261219120029-c50acfb7f`, from `putnami upgrade --global --channel canary` (was `0.7.1`) |
| `@putnami/next` extension (removed at the end) | `0.7.2-20261219120029-c50acfb7f` |
| `@putnami/typescript`, `@putnami/dev` extensions | `0.7.2-20261219120029-c50acfb7f` |
| `typescript-web` template | `0.7.1` (resolved on latest, F6) |
| `@putnami/application`, `@putnami/web`, `@putnami/runtime`, `@putnami/ui` | `0.7.1`, the only release npm serves (dist-tags `latest`, `stable`, `putnami-mirror`; no canary tag) (F7, F10) |
| Bun (installed by Putnami) | 1.4.5 |
| Node.js / pnpm | 22.23.5 / 12.3.4 |
| PostgreSQL | 16, local server, no Docker |

`putnami init --from next` exists and installed `@putnami/next`; `putnami next plan` and
`putnami next migrate` exist. `putnami upgrade --channel canary` in the workspace found the
extensions up to date and then failed on a missing Bun pin until `putnami install` (F6).

## Results

All runs against the final commit, unless stated.

| Suite | Next.js (oracle commit) | Putnami, compiled executable |
|---|---|---|
| `tests/api` (Playwright, API) | 281 passed, 0 failed, 0 skipped; coverage 192/192 operations | 281 passed, 0 failed, 0 skipped; coverage 192/192 operations |
| `tests/e2e` (Playwright, Chromium) | 72 passed, 0 failed, 0 skipped | 72 passed, 0 failed, 0 skipped |
| of which oracle additions | 2 API tests (`saved-report-views.spec.ts`), 34 browser tests (`oracle-http.spec.ts`, `oracle-pages.spec.ts`) | same, all passed |
| Unit tests (Vitest) | 195 files, 1538 tests passed (under Node, before the move) | 193 files, 1535 tests passed (`putnami test --projects web`) |
| `putnami lint,test,build --projects web` | — | passes (15 tasks) |
| `putnami build --projects web --types --compile` | — | succeeded: `.putnami/out/apps/web/~build/compile/serve.bundled-linux-x64` |

- The oracle runs against two servers that share no database, because the browser suite
  replaces the admin password the API suite logs in with:
  `API_URL=http://localhost:3100 E2E_URL=http://localhost:3200 migration/run-oracle.sh`. It
  was green at each slice against `putnami serve` (development), and at the end against the
  compiled executable started from `apps/web`, with the Next.js app gone.
- The oracle files are unchanged since the oracle commit (`2a3cb51`, tag `oracle`): every file
  under `tests/` and both Playwright configs compare byte for byte with their moved copies in
  `apps/web/`. They moved twice (to `apps/umami-next/`, then to `apps/web/`); no content changed.
- Unit tests: 3 fewer (`page.test.tsx` and `error.test.tsx` rendered Next.js page components
  and the `reset` prop; `compatibility-routing.test.ts` tested `next.config.ts` rewrites
  through `next/experimental/testing/server`); the 37 route tests import `handleGET` and
  friends; `flags.test.ts` no longer mocks `flags/next`; the setup stubs the Bun-only Putnami
  entry points (F21).
- A workspace-wide `putnami lint,test,build` fails in the two pnpm library packages
  (`packages/api-client`, `packages/mcp`) that `putnami projects sync` adopted (F23); they are
  built by their own `tsup` scripts, as before.
- `putnami lint` passes with two Biome exclusions: the five SVG assets the repository's Biome
  already rejected on the starting commit, and the oracle file I wrote unformatted (so that it
  stays unchanged); the skip guard is off because it misreads a conditional `test.skip` (F22).

## Timeline (UTC, 2026-12-19)

| Event | Time |
|---|---|
| Start | 18:26 |
| Existing suites green on Next.js (after F1 to F3) | 18:33 |
| Oracle committed (milestone "oracle") | 18:36 |
| Workspace adopted (`init --from next`, app moved to `apps/umami-next`) | 18:40 |
| Target project created, plan written | 18:43 |
| 163 route handlers migrated (`migrate` loop, 4 minutes) | 18:47 |
| Oracle green with every route on Putnami, pages bridged to Next.js | 18:57 |
| 72 pages and layouts migrated (`migrate` loop, 2 minutes) | 19:01 |
| First page served by Putnami | 19:10 |
| Oracle fully green on Putnami alone, Next.js stopped (development server) | 19:16 |
| Next.js app deleted, extension removed | 19:26 |
| `putnami lint,test,build --projects web` green | 19:38 |
| Oracle fully green on the compiled executable | 19:41 |
| Page titles, duplicate cleanup, oracle re-run on the executable | 19:57 |
| End (report) | 20:02 |

About 95 minutes of wall time and roughly 300 tool calls (turns), inside the 4-hour
budget. Commits, in order: oracle; adoption and move; route handlers; pages; frictions and
mapping; removal of the Next.js app; titles; duplicate cleanup; report.

## Reuse

Counted with `git diff -M --name-status oracle..HEAD` (the oracle commit's tree is the
starting commit plus the oracle tests) and `git diff -M --numstat oracle..HEAD`.

| Files of the oracle commit (2210) | Count |
|---|---|
| Unchanged in place (`packages/`, `.github/`, root docs and configs) | 64 |
| Moved unchanged (`R100`, to `apps/web/`) | 1695 |
| Moved and adapted (`R` below 100: imports rewritten by `migrate`, route endpoints, codemod page wrappers) | 355 |
| Modified in place | 9: `README.md`, `.gitignore`, `biome.json`, `pnpm-workspace.yaml`, `pnpm-lock.yaml`, `migration/FRICTIONS.md`, `migration/MAPPING.md`, and the root `package.json` and `tsconfig.json`, which now belong to the workspace (the app's moved to `apps/web`) |
| Deleted | 87: the 66 Next.js pages (their Putnami counterparts count as new files), 6 layouts, `next.config.ts`, `postcss.config.js`, `netlify.toml`, `vercel.json`, `instrumentation.ts`, `i18n/request.ts`, `start-env.js`, the `@modal` routes, the Vercel flags route, `docker/proxy.ts`, 3 Next.js-specific tests |

Lines outside `migration/`, `pnpm-lock.yaml`, the oracle tests and the generated
`apps/web/schema/http-routes.json`: **607 files, +4887 / −2786**. The bulk is mechanical: the
163 endpoint wrappers (`export const GET = endpoint().handle(fetchHandler(...))`, 2 to 4 lines
each), the 66 page wrappers and their titles, the long relative imports `migrate` writes into
moved components, and 51 one-line team re-exports (M16). The framework glue written by hand is
small: `lib/server/` (headers, redirects, rewrites, the `Response` adapter, the config env),
`lib/next/navigation.ts`, `lib/client-env.ts`, `main.ts`, `serve.ts`: **295 lines**.

## Layout

- The repository root is the Putnami workspace and keeps pnpm (`pnpm-workspace.yaml`, the
  lockfile, a minimal root `package.json`, a `catalog:` for `@putnami/*`).
- `apps/web` is the whole application, a Putnami TypeScript project from the `typescript-web`
  template: `src/api/**/route.ts` (served under `/api`), `src/routes/` (`/p/:slug`,
  `/q/:slug`, `/mcp`, a second scan root), `src/app/` (pages, layouts, loaders),
  `src/lib/main/...` (the components that lived beside the pages), `public/`, `prisma/`, the
  scripts, the rollup builds, the tests.
- The Next.js app lived in `apps/umami-next` during the migration (F5); routes and pages left
  it one `migrate` at a time; the rest moved in the Finish step (M19).

## Learning

| Source | Size, roughly |
|---|---|
| The earlier run's brief (chatbot, `migration/BRIEF.md`) | 7 KB |
| `putnami --help`, `putnami help init`, `help serve`, `help test`, `help lint`, `next --help` | 8 KB |
| Workspace `AGENTS.md` | 1 KB |
| The `migrate-from-next` skill: `SKILL.md` and `references/` (mapping, tooling, gaps, pages, middleware, services, auth) | 25 KB (559 lines) |
| The plan `putnami next plan` wrote (`migration/migration-plan.md`) | 1229 lines, skimmed by section |
| `@putnami/application` `AI.md`, `doc/file-based-routing.md` (scan roots, prefixes), `doc/http-server.md` (route matching, middleware), `doc/static-files.md` | 20 KB |
| `@putnami/application` type declarations: `HttpResponse`, `http().rewrite()` | 3 KB |
| `@putnami/web` `AI.md`, `doc/file-based-routing.md` (catch-alls) | 10 KB |
| The canary `@putnami/application` extension archive's `AI.md` (to compare with 0.7.1) | 1 KB |
| The generated `.gen/src/app/.react-application.gen.tsx` (layout registration, F16) | 1 KB |

No page of putnami.dev was read.

## What `plan` and `migrate` did

- **Did well**: the inventory (all 164 route handlers, 66 pages, 6 layouts, the parallel and
  intercepting routes and the `next.config` keys it cannot map, in a port order); the moves of
  route handlers and pages; the endpoint wrapper with typed `params`; the dropped segment
  config; the page wrappers with `useParams()`; `next/link` to the router's `Link`;
  `next/script` to `Script`; guarding client `process.env` reads in pages; copying, on first
  use, the 156 shared modules a route imports and rewriting broken imports. 163 routes moved in
  4 minutes and 72 pages and layouts in 2, one command each.
- **Left by hand, as it said**: layouts (6), async server pages (5), `error.tsx`, metadata
  (63), `next/navigation` (21 files), `next/font`, `next/headers`.
- **Did not say**: that its endpoint output needs a framework release npm does not serve
  (F10); the co-located tests and contracts left behind and the imports of moved route modules
  (F8); the module-level `process.env` reads of shared modules (F17); the hidden Flags route and
  the Docker middleware (F19); duplicates its copies create (F27); and the Finish step's real
  size: everything the build needs that no ported file imports (M19).
- **Said wrongly**: that `rewrites` and routes outside `/api` have no counterpart (F11); that
  `putnami install` writes the pnpm catalog (F7); that a route group layout nests in the root
  layout (F16).

`MAPPING.md` tallies 24 constructs: 2 handled by `plan`/`migrate` as is (most pages,
`not-found.tsx`/`page.tsx`), 6 needing a manual fix after it, 16 not covered.

## What is not migrated

- **Deployment files**: `Dockerfile`, `docker-compose*.yml`, `scripts/start-docker.sh`
  (`exec node server.js`) and `podman/` still describe the Next.js standalone build; there is
  no Docker here to test a new image. The README's source install describes the Putnami build.
  `app.json` (Heroku) is kept as is.
- **Pre-build steps**: `pnpm run build:assets` (Prisma client, tracker, recorder, OpenAPI,
  packages) must run before `putnami build`, and `pnpm run start:checks` (database check,
  tracker script name) before starting the executable (F26).
- **`BASE_PATH`**: Next.js served the app under a base path; the Putnami app serves at the
  root. The client still prefixes the URLs it builds with `basePath`.
- **Intercepting routes**: a session or replay opened by a link from a list renders the full
  page, where Next.js showed a modal over the list (M17); the `?session=` modal is unchanged.
- **Vercel Flags Explorer and the Flags SDK**: no flag is declared; overrides are not read.
- **Fonts and icons**: the Inter font (`next/font/google`) is not loaded, so the UI uses the
  system sans-serif; the root layout renders no icon links (browsers still fetch
  `/favicon.ico`).
- **`DISABLE_LOGIN`**: `/login` now answers 403 everywhere, as the Docker image's middleware
  did; a non-Docker Next.js server rendered an empty page.
- **Behaviors no test pins**: Putnami adds `X-Content-Type-Options`, `Referrer-Policy` and
  `Permissions-Policy` headers; `router.push(url, { scroll: false })` ignores `scroll`;
  `router.refresh()` reruns the loaders instead of a server-component refresh.
- **Workspace-wide `putnami lint,test,build`** fails in the pnpm library packages (F23).

## What a migration tool should do first, from this run

1. **Emit code for the framework that will be installed.** The codemod's endpoints answered
   `{}` on the only published framework release, and the build passed (F10); a version check
   or a smoke request in `migrate --apply` would have caught it in one turn.
2. **Bridge the two apps during the move** (F12) and **own the Finish step** (M19): move what
   no ported file imports, reconcile its own copies (F27), carry co-located tests and contracts
   (F8), and remove itself cleanly (F25).
3. **Cover `next.config.ts`** (headers, redirects, rewrites with `http().rewrite()`, the `env`
   block) and the module-level `process.env` reads it implies (F11, F17, M5, M6, M14).
4. **Adopt a Next.js app at the root of a pnpm workspace** instead of refusing (F5).
5. **Port metadata to `<Title>`** with the layout templates: a script did it here in one turn
   for 63 pages (M9).

## Compared with the first run

The first run (branch `work/adoring-thompson-4y8k45-phase-a`, `migration/REPORT.md` and
`migration/FRICTIONS.md` there, read after this run's oracle passed) migrated the same commit
with Putnami's installed docs only, one day earlier, with canary framework packages
(`0.7.2-20261218165805-ea16836d9`, then on a `canary` npm dist-tag that npm no longer serves).

### Side by side

| | First run (docs only) | This run (`init --from next`, `plan`, `migrate`, skill) |
|---|---|---|
| Wall time | about 62 minutes | about 95 minutes |
| Turns (tool calls) | about 190 | about 300 |
| Frictions logged | 20 | 27 |
| Constructs in `MAPPING.md` | 23 | 24 (2 handled by the tools as is, 6 after a manual fix, 16 not covered) |
| Start → oracle committed | 11 min | 10 min |
| Start → whole API on Putnami | 23 min | 31 min (oracle green with pages bridged to Next.js) |
| Start → first page on Putnami | 36 min | 44 min |
| Start → oracle green on Putnami | 37 min (development) | 50 min (development) |
| Start → oracle green on the compiled executable | 49 min | 75 min |
| Coverage of the migration | whole app; Next.js removed | whole app; Next.js app and extension removed |
| Layout | app code kept at the root `src/`, scanned by `apps/web` (`scanRoots`); a generated route table | everything moved into `apps/web` (`src/api`, `src/app`, `src/lib/main/...`) |
| Files of the start: unchanged / moved unchanged / adapted / deleted | 2049 / 0 / 145 / 10 | 64 / 1695 / 355 + 9 / 87 |
| Lines outside tests, `migration/`, lockfile, generated files | 181 files, +1823 / −988 | 607 files, +4887 / −2786 |
| Oracle, API suite | 299 passed / 299, coverage 192/192 (its own additions) | 281 passed / 281, coverage 192/192 (this run's additions) |
| Oracle, browser suite | 48 passed / 48 | 72 passed / 72 |
| Unit tests | 1543 passed | 1535 passed |
| `putnami lint,test,build` | workspace-wide green | `--projects web` green; workspace-wide fails in the pnpm library packages (F23) |
| Not migrated | Docker files, `BASE_PATH`, `TRACKER_SCRIPT_URL` and the Cloud script rewrite, intercepting routes, Flags Explorer, the Inter font | Docker files, `BASE_PATH`, intercepting routes, Flags Explorer, the Inter font, a pre-build step outside `putnami build` |

The two oracles differ (each run wrote its own characterization tests on top of the same
existing suites), so the counts are not comparable one to one; both pass in full against a
compiled Putnami executable, unchanged since their oracle commit.

### Frictions

**Gone** (met in the first run, not here):
- API route groups kept in the URL (first run F4): `migrate` drops route groups.
- The workspace root cannot be a project (F6), pages outside the project resolving
  `@putnami/web` to its server entry (F13), the dev watcher, the task cache and the type-check
  ignoring files outside the project (F15, F18, F20), and the git-ignored `conf/.env.yaml`
  (F17): all came from keeping the app at the root; the tooling's layout (the app inside
  `apps/web`) avoids them.
- CSRF and origin checks refusing the bearer-token API (F10) and `ctx.path()` without a
  leading slash (F9): `migrate` mounts handlers through `api()`, which skips both.
- The library transpile refusing a lazy `require()` (F19): not met.

**Still there**:
- The environment ones: pnpm 12 (F1 here and there), the Playwright browser build (F2), the
  stale API test (F3).
- A returned Fetch `Response` serialized as `{}` (first run F5, here F10). The first run met it
  with the canary framework of the day before; here the codemod relies on the canary behavior
  documented in the canary `AI.md`, but the only framework on npm is `0.7.1`. Both runs wrote
  the same kind of adapter.
- The template's `catalog:` dependencies breaking the pnpm workspace (F7 there and here); the
  skill now says `putnami install` fixes it, and it did not.
- No way to give the browser build the `env` values of `next.config.ts` (F11 there, F17 here);
  `migrate`'s guard covers reads in pages, not module-level reads in shared modules. Both runs
  ended with an inline definition of `process.env` in the root layout.
- pnpm linking a new dependency to a missing directory (F12 there, F13 here: the same
  `use-intl`), `punycode` resolving to Bun's polyfill (F14 there and here), the optional
  catch-all page failing the route inventory (F16 there, F15 here).
- The build loading modules without the runtime environment (F8 there: `main.ts`; F9 here:
  each route module and its Prisma client).

**New** (from the tooling and its layout): the channel `init --from next` resolves (F4), the
refusal to adopt an app at the root of a pnpm workspace (F5), `projects create` before
`@putnami/typescript` is installed (F6), co-located tests, contracts and imports of moved routes
left behind (F8), skill pages that call `rewrites` and routes outside `/api` "no counterpart"
(F11), no bridge between the two apps during the move (F12), a route group layout replacing the
root layout (F16), `staticFiles()` not named anywhere (F18), constructs the plan misses (F19),
type errors Next.js ignored (F20), Vitest on Node and the Bun-only entry points (F21), the
skip guard's false positive (F22), the adopted library packages (F23), the compiled executable
crashing in zod (F24), the extension removal (F25), pre-build steps (F26), duplicate copies
(F27). F20 and F24 are not specific to the tooling: the first run fixed type errors along the
way and loaded route modules lazily from the start, which avoided F24.

### Reading

The tooling made the bulk of the port cheap and uniform: 163 route handlers and 72 pages
moved in 6 minutes of command time, with a plan that listed every construct it could not map.
It did not make the migration cheaper overall: this run took about 50% more time and 60% more turns
than the docs-only run. The costs went to three places the first run did not have:

1. **The layout the tooling imposes**: moving the app out of the root by hand (F5), running two
   apps side by side behind a bridge (F12), and a Finish step that moved 491 files, rewired the
   OpenAPI generator and 193 unit test files, reconciled copies and removed the extension
   (M19 to M23, F21, F23, F25, F27): about 35 minutes. The first run kept `src/` in place and
   changed 145 files of it.
2. **Codemods ahead of the published framework** (F10), which cost the same as the first run's
   F5 but with a less obvious cause, since the generated code matched the skill.
3. **Framework gaps the skill states as working** (F7, F11, F16).

What the tooling removed was the first run's learning and spikes (the route-table generator,
scan roots, CSRF exemptions): in the first run they took about 15 minutes of the API slice.
