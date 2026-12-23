# Report: Umami from Next.js to Putnami TypeScript, with Putnami's Next.js tooling on the canary of 2026-12-23

Umami 3.5.1, from commit `71b7be5`, migrated from Next.js 16.4.6 (App Router) to Putnami
TypeScript with `putnami init --from next`, the `@putnami/next` extension (`putnami next
plan`, `putnami next migrate`) and the `migrate-from-next` skill it installs. PostgreSQL
only; the ClickHouse and Kafka paths are unchanged and were not exercised.

**The whole app is migrated.** The 163 route handlers that `migrate` moves and the 66 pages
with their 6 layouts are served by the Putnami project `apps/web`; the 164th route, Vercel's
`/.well-known/vercel/flags` (Flags Explorer discovery), is dropped with the Flags SDK. The
Next.js app is deleted: `next`, `next-intl`, `flags` and `@netlify/plugin-nextjs` are no
longer dependencies (nor in the lockfile), no source file imports them, and the
`@putnami/next` extension is removed. What is left is listed under
[What is not migrated](#what-is-not-migrated).

## Versions

| Tool | Version |
|---|---|
| `putnami` CLI | `0.8.0-20261223100606-584b16fd7`, from `putnami upgrade --global --channel canary` (was `0.7.1`) |
| `@putnami/next` extension (removed at the end) | `0.7.2-20261223100606-584b16fd7` |
| `@putnami/dev` extension | `0.8.0-20261223083045-8e44a2ade` |
| `@putnami/typescript` extension | `0.8.0-20261223100606-584b16fd7` |
| `typescript-web` template | `0.8.0-20261223100606-584b16fd7` (`projects create` picked canary by itself) |
| `@putnami/application`, `@putnami/web`, `@putnami/runtime`, `@putnami/ui` | `0.8.0-20261223100606-584b16fd7` (the `catalog:` of `pnpm-workspace.yaml`, from `npm.putnami.dev`): exactly the required floor |
| Bun (installed by Putnami) | 1.4.5 |
| Node.js / pnpm | 22.24.0 / 12.3.4 |
| PostgreSQL | 16, local server, no Docker |

The canary ships `putnami init --from next` (it needs `--channel canary`, F3) and the
`@putnami/next` extension with `putnami next plan` and `putnami next migrate`. `putnami
upgrade --channel canary` inside the workspace found everything up to date.

### `putnami install` after `migrate` added packages

- After the 163 routes (40 packages added to `apps/web/package.json`): **it installed them.**
  Output:

  ```
    warning: putnami install rewrote 1 committed file(s): pnpm-lock.yaml — commit or revert them before relying on --impacted
    ✓ Workspace index refreshed
    ✓ Workspace setup completed (@putnami/typescript)
  ```

  `apps/web/node_modules` then held every added package.
- After the pages (`chartjs-adapter-date-fns`, `react-error-boundary`,
  `react-resizable-panels`): **it did not.** The first run printed the same two lines and
  installed nothing; a second run, with `--verbose`, ran the installer
  (`INF Workspace dependencies installed with pnpm (pnpm-lock.yaml)`) but the links it made
  dangled, because the lockfile entries it wrote for `apps/web` lacked the peer suffix
  (`version: 6.1.6` for `6.1.6(@types/react@19.3.0)(react@19.3.1)`). `pnpm install
  --fix-lockfile` repaired them (F10).
- After `migrate --rest` (24 packages): it installed them (`--verbose` showed the installer
  run); `pnpm install --fix-lockfile` was run after it anyway, as a precaution.

## Results

| Suite | Next.js (oracle commit, production build) | Putnami (compiled executable, final commit) |
|---|---|---|
| API suite (`tests/api`, Playwright, request only) | 279 passed, 0 failed, 0 skipped; coverage 186/192 operations (6 uncovered, as on Next.js) | 279 passed, 0 failed, 0 skipped; same coverage |
| Browser suite (`tests/e2e`, Playwright, Chromium) | 101 passed, 0 failed, 0 skipped | 101 passed, 0 failed, 0 skipped |
| of which oracle additions | 62 browser and HTTP tests (`oracle-http`, `oracle-pages`, `oracle-tracker`, `oracle-share`) | same, all passed |
| Unit tests (Vitest) | 1559 passed | 1557 passed (`putnami test --projects web`) |
| `putnami build --projects web --types --compile` | — | succeeds: `.putnami/out/apps/web/~build/compile/serve.bundled-linux-x64` |
| `putnami lint,test,build` (workspace) | `lint` fails on 9 Biome errors of the starting commit | `build` and `test` pass; `lint` fails on 8 Biome errors, all present on the starting commit (components defined inside functions, unknown SVG properties), and on nothing else |

- The oracle ran green three times in a row against the compiled executable, started from
  `apps/web` with `pnpm run start` (`check-db.js`, then the executable with
  `NODE_ENV=production`), each suite on its own database (the browser suite replaces the
  admin password the API suite logs in with), then once more after the last commit. Commands:
  `PLAYWRIGHT_BASE_URL=http://localhost:3100 pnpm exec playwright test -c playwright.api.config.ts`
  and `PLAYWRIGHT_CHROMIUM_PATH=/opt/pw-browsers/chromium PLAYWRIGHT_BASE_URL=http://localhost:3200 PLAYWRIGHT_SKIP_WEB_SERVER=1 pnpm exec playwright test --trace off`
  (see `migration/ORACLE.md`).
- Two earlier runs failed in the browser suite (10 and 49 tests) because `putnami test` ran
  at the same time and rewrote the client bundles under the running executable (F16); the
  leftovers of those runs then broke two tests on the next run until the database was
  recreated. No failure came from the migrated code.
- The oracle's assertions are unchanged since the oracle commit (`f7f72c8`). `git diff
  f7f72c8..HEAD -- tests` shows seven changed lines, all import paths of two helpers the suites
  take from the app (`src/lib/crypto`, `src/lib/analytics-query`): rewritten by the adoption
  (F4), then by hand when the Next.js app was deleted (F17).
- Before the oracle commit, the existing suites needed two changes to run green on Next.js:
  one API assertion did not allow the `grandTotal` field the endpoint returns, and
  `playwright.config.ts` reads `PLAYWRIGHT_CHROMIUM_PATH` for the preinstalled browser (F2).
- Unit tests: two fewer. The test of the `next.config` rewrites through
  `next/experimental/testing/server` now tests the Putnami rewrite (without the base path
  case); the Flags SDK evaluation tests became one test of the defaults; a page and the error
  boundary are exported by name for their tests.

## Timeline (UTC, 2026-12-23)

| Event | Time |
|---|---|
| Start | 11:30 |
| Existing suites green on Next.js (after F1, F2) | 11:37 |
| Oracle committed (milestone "oracle") | 11:45 |
| Workspace adopted (`init --from next`, app moved to `apps/umami`), move committed | 11:46 |
| Target project created, plan written | 11:51 |
| 163 route handlers migrated (`migrate` loop, 13 minutes, in the background) | 12:06 |
| API suite green with every route on Putnami, pages bridged to Next.js (`putnami serve`) | 12:11 |
| 72 pages and layouts migrated (`migrate` loop, 7 minutes) | 12:19 |
| First page served by Putnami; whole oracle green, static files still bridged | 12:24 |
| `migrate --rest`, build steps, bridge and Next.js app removed | 12:31 |
| Oracle fully green on the compiled executable | 12:35 |
| Oracle green three times in a row on the final build | 13:00 |
| `putnami lint,test,build` (build and test green), last oracle run, finish committed | 13:08 |
| End (report) | 13:15 |

About 105 minutes of wall time, and roughly 210 tool calls (turns), well inside the 4-hour
budget. Commits: oracle; adoption; route handlers; pages; finish (rest carried, Next.js
removed); report.

## What is migrated

Everything the Next.js app served. In `apps/web`:

- `src/api/**`: the 150 route handlers under `/api`, each a Fetch handler wrapped in an
  `endpoint()`, mounted with `api({ prefix: '/api' })`.
- `src/routes/**`: the 13 others (`/p/[slug]`, `/q/[slug]`, `/mcp`, the legacy
  `/compat/api/reports/**`), mounted with a second `api()`.
- `src/app/**`: the 66 pages (all but 8 converted by `migrate`), the 6 layouts, `not-found`,
  the route group error boundary, with 13 loaders written by hand.
- `src/lib/next-config.ts`: the headers, redirects and rewrites of `next.config.ts`, and the
  runtime rules of the Docker image's Next.js middleware, as an `http()` middleware and
  rewrite.
- `conf/.env.yaml`: the public values `next.config.ts` inlined.
- `extensions/app-steps`: the steps the Next.js build script ran before `next build`.

Mapping, construct by construct: [MAPPING.md](MAPPING.md). Frictions: [FRICTIONS.md](FRICTIONS.md)
(17 entries).

## What is not migrated

- **Intercepting routes** (`@modal/(.)sessions/[sessionId]`, `@modal/(.)replays/[sessionId]`):
  no counterpart. A client navigation to a session or replay URL renders the full page instead
  of a modal over the list. The list's session modal opened by `?session=` is unaffected (the
  oracle checks it).
- **Vercel Flags SDK and Explorer** (`flags/next`, `flags/react`, `/.well-known/vercel/flags`):
  dropped; no flag is declared, so every flag is its default.
- **`next/font/google`** (Inter, self-hosted by Next.js): dropped; the font stack falls back to
  `sans-serif` where Inter is not installed.
- **Build-time public values**: `apiUrl`, `basePath`, `cloudMode`, `cloudUrl`,
  `defaultCurrency`, `defaultLocale`, `selfTrack`, `selfRecord` and `currentVersion` are
  literals in `conf/.env.yaml` (empty, and `3.5.1`); Next.js read them from the build's
  environment. A deployment that sets them must edit the file before `putnami build`.
- **Base path** (`BASE_PATH`): dropped with `basePath`.
- **Cloud-mode rewrite** of `/script.js` to `cloud.umami.is`: not ported (Cloud only).
- **Docker, compose files, Netlify, Vercel**: the `Dockerfile` and compose files were carried
  into `apps/web` unchanged and still describe the Next.js image (no Docker here to test a
  new one); `netlify.toml` and `vercel.json` are dropped.
- **The second `theme-color` meta** (the light one): `<Meta>` keeps one tag per name.
- **Lint**: 8 Biome errors of the starting commit remain.

## Reuse

Counted with `git diff -M --name-status 71b7be5..HEAD -- . ':!migration'` and `git diff -M
--shortstat`:

| Files of the starting commit | Count |
|---|---|
| Moved unchanged (`R100`, mostly to `apps/web/`) | 1690 |
| Moved and adapted (`R` below 100%: route handlers, codemod output, scripts) | 299 |
| Changed in place (root configs, `tests/` import paths, lockfile) | 13 |
| Deleted (rewritten pages and layouts show as delete plus add; `next.config.ts`, `netlify.toml`, `vercel.json`, `postcss.config.js`, `docker/proxy.ts`, `instrumentation.ts`, `start-env.js`, the `@modal` files) | 84 |
| Added (Putnami configs, rewritten pages and layouts, 13 loaders, `next-config.ts`, local extension, workspace files) | 104 |

Lines, outside `tests/`, `migration/`, `pnpm-lock.yaml` and the generated
`apps/web/schema/`: **4413 added, 2532 removed**. Most of the additions are the endpoint
wrappers `migrate` writes under each route handler, formatted by `putnami lint` over several
lines; the hand-written code is about 600 lines (`next-config.ts`, the root and website
layouts, the loaders, `serve.ts`, the flags module, the local extension, the error boundary).

## Learning

- The workspace's `AGENTS.md` (10 lines) and the `migrate-from-next` skill: `SKILL.md`
  (120 lines) and its references (`tooling`, `oracle`, `gaps`, `mapping`, `pages`,
  `middleware`, `services`: about 700 lines).
- The plan, `migration/migration-plan.md` (1800 lines; read: "No counterpart", `next.config`,
  security headers, build steps, guided steps).
- `@putnami/application`'s `AI.md` (250 lines), `doc/static-files.md` (60), part of
  `doc/build.md` (50) and the type declarations of `http()` (`server.config.d.ts`,
  `http.plugin.d.ts`, `http-response.d.ts`: about 300 lines).
- `@putnami/web`'s `AI.md` (200 of 313 lines), parts of `doc/document-management.md`,
  `doc/data-loading.md` and `doc/configuration.md` (about 150 lines).
- The error messages of `putnami build` (the zod start-check hint was enough on its own).

## What a migration tool should do first, from this run

1. Accept a batch (`migrate --routes`, `--pages`, a folder or `--all`) and load the module
   graph once: the two loops took 20 minutes (F6).
2. Write correct lockfile entries, or let pnpm resolve, and fail an install that leaves a
   declared dependency without its folder (F10).
3. Finish the page codemod for the common async shapes (await `params`, one read, `return
   null` when missing) and every `error.tsx`, and never move what the plan lists under "No
   counterpart" (F12, F13).
4. Carry the app's relaxed TypeScript flags and name the origin guard and the body limit in the
   plan (F8, F9).
5. Keep the oracle's imports of app code pointing at the live copy through the Finish step,
   and stage a compiled executable's assets apart from `.gen/` (F16, F17).

## Compared with earlier runs

Earlier runs, read with `git show origin/<branch>:migration/REPORT.md` and `FRICTIONS.md`
after this migration and its tests were done: run 1, `phase-a` (installed docs only, canary of
2026-12-18); run 2, `phase-b-next-tools` (2026-12-19); run 3, `phase-b-next-tools-2`
(2026-12-21); run 4, `phase-b-next-tools-3` (2026-12-22); run 5, this one (2026-12-23).

### Side by side

| | Run 1 (docs only) | Run 2 (tooling) | Run 3 (tooling) | Run 4 (tooling) | Run 5 (tooling, this run) |
|---|---|---|---|---|---|
| CLI | `0.7.2-20261218…` | `0.7.2-20261219…` | `0.8.0-20261221…` | `0.8.0-20261222…` | `0.8.0-20261223…` |
| Framework packages | `0.7.2` canary | `0.7.1` (no canary on npm) | `0.8.0` canary | `0.8.0` canary | `0.8.0` canary |
| Wall time | 62 min | 95 min | 108 min | 93 min | about 105 min |
| Turns (tool calls) | ~190 | ~300 | ~180 | ~215 | ~210 |
| Frictions logged | 20 | 27 | 19 | 26 | 17 |
| Routes migrated | 164/164 | 164/164 | 163 + 1 dropped | 164 (1 by hand) | 163 + 1 dropped |
| Pages migrated | all 66 | 66 | 62 + 6 layouts | 64 + 6 layouts | 66 + 6 layouts |
| Intercepting routes | dropped | dropped | dropped | dropped | dropped |
| `migrate` loop, routes / pages | — | 4 / 2 min | 8 / 3.5 min | — | 13 / 7 min |
| API suite on Putnami | 299/299 | 281/281 | 290/290 | 281/281 | 279/279 |
| Browser suite on Putnami | 48/48 | 72/72 | 47/47 | 117/117 | 101/101 |
| Oracle additions | 30 | 36 | 19 | 81 | 62 |
| Unit tests on Putnami | 1543 | 1535 | 1506 + 43 | 1551 | 1557 |
| Oracle edits after its commit | none | none (files moved) | 6 lines (paths) | 6 lines (paths) | 7 lines (paths) |
| `putnami lint` | passes (own files) | passes with exclusions | passes (rule downgraded) | fails on pre-existing errors only | fails on pre-existing errors only |
| Next.js removed, extension removed | yes | yes | yes | yes | yes |

The test counts differ between runs because each run wrote its own oracle; the API suite also
differs by the tests each run added there (this run added none to it).

### Frictions gone since run 4

- Framework packages not on the public registry (run 4 F3, run 2 F7/F10): the workspace now
  declares `npm.putnami.dev` and a `catalog:`; nothing to do.
- `projects create` resolving the template on the stable channel (run 4 F4, run 2 F6): it chose
  canary by itself ("canary when the lock pins an extension at a canary build").
- The adoption dropping `"type": "module"` and reporting rewrites it did not make (run 4 F5,
  F6): not seen.
- `@/` not mapped in the project's tsconfig (run 4 F9): `migrate` mapped it with the first move.
- Page titles not converted (run 4 F14): converted, through `withTitle()` (a new bug on layout
  defaults, F11).
- The template's not-found page blocking the app's (run 4 F15): the app's replaced it.
- `next-intl` missing from the plan (run 4 F17): planned and converted to `use-intl`.
- `punycode` resolved to Bun's polyfill (runs 2–4): not seen.
- Ambient declarations not copied (run 4 F19): copied with the first move.
- Files no entry reaches needing moves of their own (run 4 F21): `migrate --rest` carried 683
  files at once, with their scripts and packages.
- The compile start check failing twice (run 4 F23): once, with a hint that named the fix.
- `extensions remove @putnami/next` leaving the deleted app in the workspace (run 4 F24, run 2
  F25): it removed the app from `includes` and its agent content.
- Unit tests moved but not adapted (run 4 F25): mocks of `next/navigation` and imports of moved
  routes were rewritten; two tests that render a builder were listed, and fixed by hand.

### Frictions still there

- The pinned pnpm and Playwright browser (environment; every run).
- `init --from next` resolving `latest` despite a canary CLI (F3; run 2 F4).
- Route modules loaded at build time while Prisma is created at import (plan names it now;
  run 2 F9, run 3 F8, run 4 F10).
- Pre-existing Biome errors failing `putnami lint` (run 3 F6, run 4 F7).
- Public values must be literals in `conf/.env.yaml` (run 4 F16).
- The zod init-order crash of the compiled executable (F15; runs 2–4), now with a hint.
- Lockfile entries that make pnpm link missing folders (F10; run 2 F13, run 3 F12, run 1 F12).
- Next.js ignored type errors; the workspace flags are stricter (F8; run 2 F20).
- The oracle's imports of app code rewritten twice (F4, F17; runs 3 and 4).
- No built-in place for the steps before `putnami build` (run 2 F26, run 4 F22): the skill now
  gives the local extension's shape, which worked as written; it is still written by hand.
- Parallel and intercepting routes have no counterpart (run 4 F26), and now get moved (F13).

### Frictions new in this run

- `migrate` takes one entry per call and has become slower: 13 minutes for the routes where run
  2 took 4 and run 3 took 8 (F6).
- A missing aliased module reported as a missing package (F7).
- The origin guard, on by default, missing from the plan (F9; caught before a test failed).
- Layout default titles composed with the root template twice (F11).
- Async pages left unwrapped and `error.tsx` not converted, without a line in the run (F12).
- A rebuild rewriting the assets of a running compiled executable (F16).

### In short

This canary closed most of run 4's frictions about the adoption, the plan's coverage
(`next-intl`, titles, ambient declarations, files no entry reaches) and the Finish step, and it
needed no workaround for the framework packages or the template channel. The run took about the
same wall time and turns as runs 2–4: the time saved on frictions went into the slower `migrate`
loops (20 minutes, in the background) and into lost oracle runs (F16). The two remaining classes
of hand work are the same as before: server reads of pages and layouts (loaders), and the
`next.config` headers, redirects and rewrites, which the plan lists but does not write.
