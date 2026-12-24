# Report: Umami from Next.js to Putnami TypeScript, with Putnami's Next.js tooling on the canary of 2026-12-24

Umami 3.5.1, from commit `71b7be5`, migrated from Next.js 16.4.6 (App Router) to Putnami
TypeScript with `putnami init --from next`, the `@putnami/next` extension (`putnami next
plan`, `putnami next migrate`) and the `migrate-from-next` skill it installs. PostgreSQL
only; the ClickHouse and Kafka paths are unchanged and were not exercised.

**The whole app is migrated.** The 163 route handlers that `migrate` moves and the 62 pages
with their 6 layouts are served by the Putnami project `apps/web`; the 164th route, Vercel's
`/.well-known/vercel/flags` (Flags Explorer discovery), is dropped with the Flags SDK's Next.js
adapter, and the `@modal` slot with its two intercepting routes is dropped. The Next.js app is
deleted: `next`, `next-intl`, `flags`, `@netlify/plugin-nextjs` and
`babel-plugin-react-compiler` are no longer dependencies (nor in the lockfile), no source file
imports `next`, and the `@putnami/next` extension is removed. What is left is listed under
[What is not migrated](#what-is-not-migrated).

## Versions

| Tool | Version |
|---|---|
| `putnami` CLI | `0.8.0-20261224152744-b4c3c6b32`, from `putnami upgrade --global --channel canary` (was `0.7.1`) |
| `@putnami/next` extension (removed at the end) | `0.7.2-20261224175006-7f9dfef64` |
| `@putnami/dev` extension | `0.8.0-20261223083045-8e44a2ade` |
| `@putnami/typescript` extension | `0.8.0-20261224152744-b4c3c6b32` |
| `typescript-web` template | `0.8.0-20261223100606-584b16fd7` |
| `@putnami/web`, `@putnami/application`, `@putnami/ui` | `0.8.0-20261224175006-7f9dfef64` (the `catalog:` of `pnpm-workspace.yaml`, from `npm.putnami.dev`): exactly the required floor |
| `@putnami/runtime` | `0.8.0-20261224152744-b4c3c6b32` |
| Bun (installed by Putnami) | 1.4.5 |
| Node.js / pnpm | 22.24.0 / 12.3.4 |
| PostgreSQL | 16, local server, no Docker |

The canary ships `putnami init --from next` and the `@putnami/next` extension with `putnami
next plan` and `putnami next migrate`. `putnami init --from next --channel canary` installed
the canary extension; `putnami upgrade --channel canary` inside the workspace found
everything up to date.

### `putnami install` after `migrate` added packages

- After `putnami next migrate apps/umami/src/app --apply` added 51 packages to
  `apps/web/package.json`: **it installed them.** Output:

  ```
    warning: putnami install rewrote 1 committed file(s): pnpm-lock.yaml — commit or revert them before relying on --impacted
    ✓ Workspace index refreshed
    ✓ Workspace setup completed (@putnami/typescript)
  ```

  `apps/web/node_modules` then held every added package (`@prisma/*`, `@tanstack/react-query`,
  and so on), and the project built and served with them.
- After `putnami next migrate --rest --apply` added its packages (rollup plugins, `esbuild`,
  `dotenv`, ...): **it installed them**, with the same three lines; the tracker and recorder
  builds then ran from `apps/web`.

## Results

| Suite | Next.js (oracle commit, `next start`) | Putnami (compiled executable, final commit) |
|---|---|---|
| API suite (`tests/api`, Playwright, request only) | 313 passed, 0 failed, 0 skipped; coverage 192/192 operations | 313 passed, 0 failed, 0 skipped; coverage 192/192 |
| Browser suite (`tests/e2e`, Playwright, Chromium) | 53 passed, 0 failed, 0 skipped | 53 passed, 0 failed, 0 skipped |
| of which oracle additions | 34 API tests (`http-surface.spec.ts`, `saved-definitions.spec.ts`), 14 browser tests (`pages.spec.ts`) | same, all passed |
| Unit tests (Vitest) | pass (`putnami test --projects umami` on the adopted app) | pass (`putnami test --projects web`) |
| `putnami build --projects web --types --compile` | — | succeeds: `.putnami/out/apps/web/~build/compile/serve.bundled-linux-x64` |
| `putnami lint` | fails on Biome errors of the starting commit (F7) | fails on the same pre-existing errors (components defined inside functions, unknown SVG properties) and nothing else |

- The oracle ran green three times in a row against the compiled executable after the
  Next.js app was deleted, started from `apps/web` with `NODE_ENV=production PORT=3300`,
  with `migration/oracle.sh` (each suite on a freshly migrated database, because the browser
  suite replaces the admin password the API suite logs in with).
- Before that, against `putnami serve web` (development), 311 of 313 API tests and all 53
  browser tests passed on the first run: the two failures were the tracker headers that
  `next.config` (and the port) set only in production, which then passed on the executable.
- The oracle's assertions are unchanged since the oracle commit (`855b2b5`). `git diff
  855b2b5..HEAD -- tests` shows five changed lines, all import paths of two helpers the suites
  take from the app (`src/lib/crypto`, `src/lib/analytics-query`), rewritten by the adoption
  and then by `--rest` (F4, F12). `migration/oracle.sh`, a runner, learned where the Prisma
  schema lives after the move.
- Two changes to the existing suites before the oracle commit: one API assertion did not
  allow the `grandTotal` field the endpoint returns (F3), and six saved goal and funnel
  endpoints had no test, which the suite's coverage gate refuses; `saved-definitions.spec.ts`
  covers them.

## Timeline (UTC, 2026-12-24)

| Step | Time |
|---|---|
| Start | 17:57 |
| Canary checked, Next.js production build serving, API suite 278/279 | 18:05 |
| Oracle green on Next.js and committed (milestone "oracle") | 18:10 |
| `init --from next` committed (app under `apps/umami`) | 18:17 |
| Web project created, plan written | 18:18 |
| `migrate apps/umami/src/app --apply`: every route and page moved in one run | 18:19 |
| First page served by Putnami (`putnami serve web`) | 18:26 |
| Oracle green on `putnami serve` but for two production-only headers; committed | 18:29 |
| Oracle fully green on the compiled executable; committed | 18:33 |
| Next.js removed, oracle green three times in a row on the executable; committed | 18:44 |
| End (report) | 18:55 |

About 58 minutes of wall time and roughly 170 tool calls (turns), well inside the 4-hour
budget. No bridge to the Next.js app was needed: every route and page moved in one
`migrate` run, so the Putnami app served the whole oracle from its first start.

## What is migrated

- **Route handlers**: 147 under `/api` (`src/api/**/route.ts`, `api({ prefix: '/api' })`)
  and 16 outside it (`src/routes/**`: links `/q/:slug`, pixels `/p/:slug`, the 13 legacy
  report routes under `/compat`, `/mcp`), each body unchanged behind `endpoint()`.
- **Pages and layouts**: 62 pages, 6 layouts, the error boundary and the not-found page;
  8 pages and 2 layouts with server reads or `next/navigation` server functions got loaders.
- **`next.config`**: headers, redirects and rewrites (including the environment-dependent
  ones) as `src/lib/next-config.ts`, an HTTP middleware and a rewrite; the client `env` as
  `conf/.env.yaml`.
- **Build**: the steps before `next build` as the local extension `extensions/app-steps`;
  the production executable through `putnami build --types --compile`.
- **Everything else** (`public/`, scripts, Prisma schema and migrations, tracker and recorder
  rollup builds, unit tests, tool configs) carried by `migrate --rest`, unchanged but for
  formatting.

## What is not migrated

- **The `@modal` parallel slot and its two intercepting routes**: a client navigation to a
  session or replay URL renders the full page, where Next.js showed it in a modal over the
  list. The sessions page still opens its modal from the `session` query parameter.
- **The Vercel Flags Explorer** (`/.well-known/vercel/flags` and the `flags/next` overrides):
  dropped; no flag is declared, so every flag value is its default as before.
- **The Inter font**: Next.js self-hosted it; the app now uses Inter where the system has it,
  else the sans-serif fallback.
- **`BASE_PATH`**: dropped with `basePath`; the public `basePath` value is empty.
- **The Docker files**: the `Dockerfile` and compose files still describe the Next.js
  standalone image (`docker/proxy.ts`, a Next.js proxy, is deleted); they need a rewrite
  around the compiled executable, which could not be tried without Docker.
- **`check:env`, `check:db` (migrations) and `build:geo`** stay scripts to run before the
  server starts, as `start:docker` runs them; they are not part of `putnami build`.
- **Not exercised**: ClickHouse, Kafka and Redis paths.

## Reuse

From `git diff -M --name-status 855b2b5..HEAD` outside `tests/`, `migration/` and the lockfile:

| Files | Count |
|---|---|
| Moved unchanged (`R100`) | 1690 |
| Moved and adapted (`R` below 100: route wrappers, imports, guards, formatting) | 301 |
| Modified in place | 5 |
| Added (rewritten pages that git does not pair with the old ones, loaders, `main.ts`, `next-config.ts`, configs, the generated `schema/http-routes.json`) | 102 |
| Deleted (old pages paired with no new file, `next.config.ts`, `vercel.json`, `netlify.toml`, `docker/proxy.ts`, `start-env.js`, the intercepting routes) | 82 |

Lines outside tests (lockfile and the generated `apps/web/schema/http-routes.json` excluded):
**+4152 / −2466**, most of it written by the tools (endpoint wrappers, imports, `withTitle`,
the lint's reformatting of what `migrate` wrote, F15). Written by hand: about 415 lines of
new files (`next-config.ts`, `main.ts`, `serve.ts`, the root layout and its loader, 9 page and
layout loaders, `conf/.env.yaml`, the extension) and about 150 lines of edits in some 25
existing files.

## Learning

- `migration/BRIEF.md` of the reference migration (2.5 KB).
- The workspace's `AGENTS.md` (1 KB) and the `migrate-from-next` skill with its references
  (SKILL.md 9 KB; `tooling.md`, `oracle.md`, `gaps.md`, `services.md`, `pages.md`, parts of
  `mapping.md` and `middleware.md`: about 35 KB).
- `@putnami/web` `AI.md` (12 KB), `@putnami/application` `AI.md` (part, 6 KB), and searches in
  `static-files.md`, `http-server.md`, `security.md`, `data-loading.md`, `configuration.md`,
  `build.md`; a few type declarations (`rewrite()`, `HttpMiddleware`, `HttpResponse`).
- The plan (`migration/plan.md`, 1800 lines, read by its sections) and the two runs of
  `migrate`, read by their "Not carried", "Done" and "Left by hand" summaries.

## What a migration tool should do first, from this run

1. **Write the `next.config` headers, redirects and rewrites.** They are declarative, the plan
   already names them, and they were the largest piece of hand work (176 lines).
2. **Convert async server pages and layouts into loaders**, at least the common shape
   (`await params`, one query, `return null` when absent): 8 files here.
3. **Turn `redirect()` and `notFound()` of `next/navigation` in pages into loader throws.**
4. **Make module-level clients lazy** (`const client = globalThis.x || getClient()`), which
   the plan detects but leaves.
5. **Write in the project's formatter style**, so the lint does not rewrite 337 files.
6. **Generate the steps-before-build extension** from the `build` script: the skill gives the
   shape, and the inputs and outputs could be inferred from the scripts' configs.

## Compared with earlier runs

Earlier runs, read with `git show origin/<branch>:migration/REPORT.md` and `FRICTIONS.md`
after this migration and its tests were done: run 1, `phase-a` (installed docs only, canary
of 2026-12-18); run 2, `phase-b-next-tools` (2026-12-19); run 3, `phase-b-next-tools-2`
(2026-12-21); run 4, `phase-b-next-tools-3` (2026-12-22); run 5, `phase-b-next-tools-4`
(2026-12-23); run 6, this one (2026-12-24).

### Side by side

| | Run 1 (docs only) | Run 2 | Run 3 | Run 4 | Run 5 | Run 6 (this run) |
|---|---|---|---|---|---|---|
| CLI | `0.7.2-20261218…` | `0.7.2-20261219…` | `0.8.0-20261221…` | `0.8.0-20261222…` | `0.8.0-20261223…` | `0.8.0-20261224…` |
| Wall time | 62 min | 95 min | 108 min | 93 min | ~105 min | **~58 min** |
| Turns (tool calls) | ~190 | ~300 | ~180 | ~215 | ~210 | **~170** |
| Frictions logged | 20 | 27 | 19 | 26 | 17 | 16 (3 environment) |
| Start → oracle committed | 11 min | 10 min | 17 min | 12 min | 15 min | 13 min |
| Start → first page on Putnami | 36 min | 44 min | 58 min | 58 min | 54 min | **29 min** |
| Start → oracle green on the executable | 49 min | 75 min | 65 min | 71 min | 65 min | **36 min** |
| Start → Next.js removed, oracle green ×3 | 55 min | 72 min | 92 min | 81 min | 90 min | **47 min** |
| `migrate` runs for routes and pages | — | per entry | per entry | per entry | per entry, 20 min | **one run, 5 s** |
| Bridge to Next.js during the move | — | yes | yes | yes | static files | **none** |
| Routes migrated | 164/164 | 164/164 | 163 + 1 dropped | 164 | 163 + 1 dropped | 163 + 1 dropped |
| Pages migrated | all | 66 | 62 + 6 layouts | 64 + 6 layouts | 66 + 6 layouts | 62 + 6 layouts (+2 intercepting dropped) |
| Intercepting routes | dropped | dropped | dropped | dropped | dropped | dropped |
| API suite on Putnami | 299/299 | 281/281 | 290/290 | 281/281 | 279/279 | 313/313, coverage 192/192 |
| Browser suite on Putnami | 48/48 | 72/72 | 47/47 | 117/117 | 101/101 | 53/53 |
| Oracle additions | 30 | 36 | 19 | 81 | 62 | 48 |
| Oracle edits after its commit | none | none | 6 lines (paths) | 6 lines (paths) | 7 lines (paths) | 5 lines (paths) |
| `putnami lint` | passes (own files) | passes with exclusions | passes (rule downgraded) | pre-existing errors only | pre-existing errors only | pre-existing errors only |
| Next.js and extension removed | yes | yes | yes | yes | yes | yes |

Test counts differ because each run wrote its own oracle; this run put most of its additions
in the API suite (HTTP surface: redirects, headers, scripts, links and pixels, page routes)
and fewer in the browser suite. Page counts differ by how runs count the intercepting
routes and `default.tsx`.

### Frictions gone since run 5

- **`migrate` one entry per call, 20 minutes of loops** (run 5 F6): `migrate <app dir>` moved
  every route and page in one run of 5 seconds, as the skill now says ("Never loop over the
  entries of the plan"). This is the main reason the run took half the time.
- **`init --from next` resolving `latest`** (run 5 F3, run 2 F4): with `--channel canary` it
  installed the canary extension.
- **Async pages left unwrapped and `error.tsx` not converted without a line** (run 5 F12):
  each is listed under "Left by hand" with its rule.
- **Intercepting routes moved as folders** (run 5 F13): listed under "Not carried" and left in
  place.
- **Lockfile entries without the peer suffix** (run 5 F10, runs 1–3): both `putnami install`
  runs installed what `migrate` added; no `--fix-lockfile`.
- **The production executable needing `DATABASE_URL` at build and the `.env` behind** (run 5
  F14): only the lazy Prisma client was needed (F9).
- **A build rewriting the assets of a running executable** (run 5 F16): not hit (the oracle
  was not run during builds).
- **A missing aliased module read as a missing package** (run 5 F7): not seen (one missing
  module, `@/lib/csp` imported by my own file, was reported as a missing file).
- **The origin guard missing from the plan** (run 5 F9): the plan has a "Requests Putnami
  refuses" section that names it, and the 1 MiB body limit.

### Frictions still there

- The pinned pnpm and Playwright browser (F1, F2; environment, every run).
- The adoption and `--rest` rewriting the oracle's imports of app code (F4, F12; runs 3–5).
- The moved Biome config breaking the API client generator (F5; run 5 F5); the skill's
  `vcs.root` advice did not fix it.
- Layout default titles composed with the template (F8; run 5 F11).
- Route modules loaded at build while Prisma is created at import (F9; runs 2–5); the plan
  names it.
- Pre-existing Biome errors failing `putnami lint` (F7, F15; runs 4–5).
- The zod init-order crash of the compiled executable (F14; runs 2–5), with a hint that names
  the fix.
- No built-in place for the steps before `putnami build`: the skill's extension shape worked
  as written, by hand (M21; runs 2–5).
- `next.config` headers, redirects and rewrites listed but not written (M15–M17; every run).
- Parallel and intercepting routes have no counterpart (M8; every run).

### Frictions new in this run

- `AGENTS.md` and the skill name lint flags (`--fix=false`, `--no-fix`) the CLI refuses (F6).
- `plan --md` with an absolute path writes under the workspace (F10).
- The root `.gitignore` hiding `conf/.env.yaml` (F11; app-specific).
- The app's OpenAPI generator scanning the literal `src/app/api` (F13; app-specific, not seen
  in earlier runs, which wrote their own route layout or kept the paths).
- `putnami lint` reformatting the 337 files `migrate` wrote in another quote style (F15).
- `flags` keeping `next` in the lockfile as an optional peer (F16; earlier runs removed
  `flags` too, without logging it as a friction).

### In short

This canary's one-run `migrate` of the whole app directory removed the slowest part of runs
2–5 (per-entry loops, and the bridge to Next.js while routes moved): the first page was served
29 minutes after the start, against 44 to 58 minutes before, and the whole run took about 58
minutes, slightly faster than the docs-only run 1 (62 minutes) and about half of runs 2–5.
The hand work left is the same two classes as before (server reads of pages and layouts, and
the `next.config` headers, redirects and rewrites), plus the steps before the build, now with a
documented shape. The oracle passed unchanged on the first full run against the executable.
