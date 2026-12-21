# Frictions

Frictions met while migrating Umami from Next.js to Putnami TypeScript (third run: the
Next.js migration tooling on the canary channel). One entry per friction, written when it
happened.

## F1: The global canary upgrade of the CLI could not run at the start
- When: 2026-12-21 12:48 UTC (turn ~2)
- Category: environment
- What happened: the installed CLI is `putnami 0.7.1` (stable), which has no `init --from next`
  (`putnami help init` lists only `bazel|moon|nx|pants|rush|turbo`). The first step of the plan,
  `putnami upgrade --global --channel canary`, was refused by the session's permission layer
  (not by the CLI), so the canary CLI was not available when the work started.
- Cost: 1 turn; the characterization work (which does not need Putnami) was done first.
- Workaround: did the oracle phase first, then asked for the upgrade again.
- Suggested fix: none on the framework side; the stable CLI could say, in `putnami help init`,
  that `--from next` exists on the canary channel.

## F2: The existing test suites need small fixes to run outside their Compose stack
- When: 2026-12-21 13:00 UTC (turn ~20)
- Category: environment
- What happened: (a) `tests/api/event-data.spec.ts` expected `{ value, total }` rows from
  `/event-data/values`, which now also return `grandTotal` (pre-existing drift, unrelated to
  Next.js); (b) the project pins a Playwright whose browser build is not the one installed here
  (`Executable doesn't exist at /opt/pw-browsers/chromium_headless_shell-1255`); (c) the suites
  are built for `docker compose`, which is not available.
- Cost: 4 turns, ~10 minutes.
- Workaround: (a) the assertion uses `expect.objectContaining`, committed with the oracle;
  (b) `migration/playwright.e2e.config.ts` extends the project config with
  `launchOptions.executablePath` from `PW_CHROMIUM_PATH`; (c) `migration/oracle.sh` creates a
  fresh PostgreSQL database per suite, runs migrations with `scripts/check-db.js`, starts the
  server with a given command and runs the suites.
- Suggested fix: not a framework issue.

## F3: The adoption refuses a Playwright suite that shares `tests/` with other suites
- When: 2026-12-21 13:04 UTC (turn ~45)
- Category: tooling
- What happened: `putnami init --from next --channel canary` stopped with `error: the testDir
  tests/e2e of the Playwright config playwright.config.ts lies in tests, which holds other files
  the app needs: move the suite to a directory of its own at the root, such as e2e, then run the
  adoption again` (`next.adopt_failed`). Umami keeps two suites side by side (`tests/api`,
  `tests/e2e`). The workspace files and the extension were already written when it failed.
- Cost: 2 turns, ~3 minutes.
- Workaround: `git mv tests/e2e e2e`, `testDir: './e2e'`, then `putnami init --from next`
  (preview) and `--mode delegate --apply`. The browser suite imports `uuid` from the app's
  `src/lib/crypto`; that path changed from `../../src/...` to `../apps/umami/src/...` in four
  oracle files (path only, no assertion changed).
- Suggested fix: the adoption could move the suite itself (it already moves the whole app), and
  rewrite the suite's relative imports into the app, or say upfront which imports will break.

## F4: The adoption moves the second Playwright suite (`tests/api`) into the app
- When: 2026-12-21 13:06 UTC (turn ~47)
- Category: tooling
- What happened: only the suite named by `playwright.config.ts` stays at the root. The API suite
  (`playwright.api.config.ts`, `tests/api`) moves to `apps/umami`, while the root
  `package.json` gets `"test:api:run": "playwright test -c playwright.api.config.ts"`, a script
  whose config is no longer at the root.
- Cost: 1 turn.
- Workaround: the oracle runner calls `playwright test -c apps/umami/playwright.api.config.ts`.
- Suggested fix: detect every Playwright config (`playwright*.config.*`), or keep a moved
  script pointing to the moved config.

## F5: Paths from the app to the workspace packages break after the move
- When: 2026-12-21 13:12 UTC (turn ~52)
- Category: tooling
- What happened: the warning said "a path of the app that reached one from the root now starts
  in apps/umami", and it did: `scripts/generate-api-client.ts` wrote the generated client to
  `apps/umami/packages/api-client/...`, `build:packages` filtered `./packages/**` (now empty),
  and Biome, whose config moved to the app, crashed when the script formatted files under the
  root `packages/` (`path is expected to be under the root`). Also a stale `.next` built before
  the move failed at runtime (`Cannot find module '@prisma/client-.../extension.js'`).
- Cost: 4 turns, ~8 minutes.
- Workaround: the generator writes to `../../packages`; `build:packages` and `test:packages` run
  `pnpm --dir ../..`; `biome.json` is back at the root and the app's is `{ "root": false,
  "extends": "//" }`; `.next` rebuilt with `putnami build`.
- Suggested fix: the adoption could list the app's scripts and files that name a root path
  (here `packages/`) and rewrite them, and keep a shared lint config at the root.

## F6: `putnami lint` fails from the start on pre-existing Biome errors
- When: 2026-12-21 13:14 UTC (turn ~54)
- Category: environment
- What happened: `putnami lint` runs the app's `biome lint .`, which reports 9 errors on the
  starting commit already (the installed Biome 2.6.8 is newer than the config's 2.3.6 schema:
  unknown config keys, `noComponentHookFactories`, `useHookAtTopLevel`). `putnami build` and
  `putnami test` pass.
- Cost: 1 turn.
- Workaround: none at this step; recorded as pre-existing.
- Suggested fix: not a framework issue.

## F7: `putnami install` does not add the `catalog:` entries of the new project under pnpm
- When: 2026-12-21 13:13 UTC (turn ~60)
- Category: tooling
- What happened: `putnami projects create web --template typescript-web --path apps/web --channel
  canary` and then `putnami install` both failed with `project web (apps/web) depends on
  @putnami/application through catalog:, and pnpm-workspace.yaml declares no catalog entry for
  it` (same for runtime, ui, web). The skill's `tooling.md` says `putnami install` "adds the
  `@putnami/*` entries its `catalog:` dependencies need".
- Cost: 2 turns, ~3 minutes.
- Workaround: added a `catalog:` block with the four packages at
  `0.8.0-20261221123246-15900aa5a` to `pnpm-workspace.yaml`, and `'@putnami/*'` to
  `minimumReleaseAgeExclude` (the repository's pnpm refuses packages younger than its release
  age, and canary packages are hours old).
- Suggested fix: write the catalog entries (and the release-age exclusion for the channel) as
  the doc says, or make the error name the lines to add.

## F8: Route modules load at build time and the app creates its Prisma client at import
- When: 2026-12-21 13:24 UTC (turn ~70)
- Category: convention
- What happened: `putnami build` failed in `build~generate`: `inspect typed API route module
  src/routes/mcp/route.ts: DATABASE_URL is not set.` The error message is precise (it names the
  variables read at load and links the doc). `src/lib/prisma.ts` builds its client when the
  module loads.
- Cost: 1 turn.
- Workaround: `prisma.client` became a getter that creates the client on first use (8 lines in
  the project's copy of `src/lib/prisma.ts`).
- Suggested fix: `putnami next plan` could flag module-level reads of `process.env` in modules
  that routes import, since every Next.js app with a database client has one.

## F9: `migrate` leaves broken calls to a moved route's `POST` through a namespace import
- When: 2026-12-21 13:25 UTC (turn ~72)
- Category: tooling
- What happened: the type-check listed 42 errors after migrating 163 routes: `src/api/batch/
  route.ts` calls `send.POST(request)` through `import * as send from '../send/route'` (now an
  endpoint, not a function), and `src/lib/mcp/dispatch.ts` loads 40 routes with
  `import('@/api/.../route')` and calls their `GET`/`POST`. `migrate` named the dispatch file
  ("call its handle<METHOD> exports") but did not rewrite namespace or dynamic imports. One more
  error came from `@types/bun`'s `HeadersInit` in `src/lib/cors.ts`.
- Cost: 2 turns, ~5 minutes.
- Workaround: `send.handlePOST(...)`; a `handlers()` adapter in `dispatch.ts`; a cast in
  `cors.ts`.
- Suggested fix: rewrite `ns.GET` to `ns.handleGET` for namespace and dynamic imports of a moved
  route, as `migrate` already does for named imports.

## F10: The compiled executable crashes at start in zod (Bun bundler init order)
- When: 2026-12-21 13:27 UTC (turn ~76)
- Category: missing-feature
- What happened: `putnami build --projects web --types --compile` succeeded, but the executable
  died at start: `TypeError: undefined is not a constructor (evaluating 'new ZodLazy({...})')`.
  `putnami serve` ran the same code without error. In the bundle, zod is wrapped in a lazy
  initializer (it is reached through the `import()` calls of `lib/mcp/dispatch.ts`) while
  `@modelcontextprotocol/core` calls `z.lazy()` at its top level before that initializer runs.
- Cost: 3 turns, ~6 minutes.
- Workaround: `dispatch.ts` imports its 40 routes statically (the router loads them all at
  start anyway); a comment names the gap.
- Suggested fix: a smoke start of the compiled executable at the end of `--compile`, or a
  bundling mode that keeps ESM init order when a module is reached both statically and
  through `import()`.

## F11: The page codemod is shallow; layouts are copied unchanged
- When: 2026-12-21 13:33 UTC (turn ~85)
- Category: tooling
- What happened: `putnami next migrate` on the 66 pages and 6 layouts (a loop, 3.5 minutes)
  wrapped each page in `page().render()` and turned `params` into `useParams()`, but left
  `export const metadata` and `import type { Metadata } from 'next'` (63 files), `export const
  dynamic`, `next/navigation` imports (21 files), `redirect()` and server reads (`process.env`,
  Prisma) inside the render of async pages (5 pages), and copied the six layouts as they were
  (`children`, `async`, `params`, `next/font`, `next/headers`). It listed each of them as left by
  hand.
- Cost: ~10 turns, ~20 minutes.
- Workaround: a script for the mechanical parts (titles through a `withTitle()` wrapper, the
  import rewrites), loaders for the five server pages, the six layouts by hand.
- Suggested fix: `metadata.title` → `<Title>` composed with the layouts' title templates, and
  `next/navigation` → a generated navigation module, are mechanical enough for the codemod.

## F12: `putnami install` served a stale result and left the lockfile inconsistent
- When: 2026-12-21 13:39 UTC (turn ~95)
- Category: tooling
- What happened: after `migrate` added ten packages to `apps/web/package.json`, `putnami install`
  reported success without installing them (a cache hit); `putnami build` then failed with
  `/home/user/umami/apps/web declares @umami/react-zen, ... which no node_modules from the
  project up to the workspace root holds`. `putnami install --no-cache` wrote importer entries
  without the peer suffix (`version: 0.255.0` instead of `0.255.0(@date-fns/tz@1.5.0)...`) into
  `pnpm-lock.yaml`, so pnpm linked `apps/web/node_modules` to directories that do not exist.
- Cost: 5 turns, ~8 minutes.
- Workaround: `pnpm install --fix-lockfile`.
- Suggested fix: key the install task on the members' manifests, and let pnpm resolve the
  importer's peer suffixes.

## F13: Bun resolves `punycode` to its `node:punycode` polyfill in the client bundle
- When: 2026-12-21 13:41 UTC (turn ~99)
- Category: missing-feature
- What happened: `React build failed: Browser polyfill for module "node:punycode" doesn't have a
  matching export named "toUnicode"`. `src/lib/format.ts` imports the npm package `punycode`,
  which Next.js's bundler resolved to the package.
- Cost: 1 turn.
- Workaround: `import { toUnicode } from 'punycode/'` (the package's documented spelling for this
  case), and `punycode` added to the project.
- Suggested fix: prefer an installed package over a builtin polyfill for a bare specifier, as
  webpack and Turbopack do, or name the workaround in the error.

## F14: CSS `url()` with an absolute path fails the client build
- When: 2026-12-21 13:40 UTC (turn ~97)
- Category: convention
- What happened: the `@font-face` rules that replace `next/font/google` pointed at
  `/fonts/inter/*.woff2` under `public/`; the build failed with `Could not resolve:
  "/fonts/inter/7c52e903be9475d0.woff2"`.
- Cost: 1 turn.
- Workaround: the fonts sit beside the stylesheet and are referenced relatively.
- Suggested fix: leave absolute `url()`s to the static folder, as other CSS bundlers do.

## F15: The zod init-order crash returns once pages load lazily
- When: 2026-12-21 13:44 UTC (turn ~103)
- Category: missing-feature
- What happened: same `new ZodLazy` crash as F10 at the start of the executable, now through
  `@umami/mcp` (a workspace package bundling the MCP SDK) once pages, which the router loads with
  `import()`, also imported zod.
- Cost: 2 turns.
- Workaround: `src/routes/mcp/route.ts` imports `@umami/mcp` on the first MCP request.
- Suggested fix: see F10.

## F16: A rewrite does not reach the page router
- When: 2026-12-21 13:49 UTC (turn ~110)
- Category: missing-feature
- What happened: `http().rewrite()` serves `/telemetry.js` from an API route, but
  `/teams/:teamId/websites` → `/websites` answered 404: the React router (server and client)
  matches the browser URL, not the rewritten one. Next.js rewrites keep the URL and render the
  destination page; Umami uses this for every team-scoped page.
- Cost: 3 turns, ~6 minutes.
- Workaround: 55 generated one-line pages under `(main)/teams/[teamId]/` that re-export the page,
  layout and loader of the same path.
- Suggested fix: let `react()` take rewrites (or route aliases) that the client router knows too.

## F17: The app's unit tests are Vitest tests; `putnami test` type-checks and runs them as Bun tests
- When: 2026-12-21 14:04 UTC (turn ~130)
- Category: convention
- What happened: `putnami test --projects web` failed in `test~types` (`baseUrl` removed in the
  generated `tsconfig.typecheck.*.json`, then jest-dom matchers, `next/experimental/testing/
  server`, page definitions rendered as components). The 67 route and page tests `migrate` had
  moved, and the 125 tests of shared modules it had copied without their tests, are Vitest +
  jsdom + msw tests.
- Cost: 8 turns, ~15 minutes.
- Workaround: `apps/web` keeps Vitest: `"test": "vitest run"` (Putnami then runs Vitest, see
  `--runner`), the app's `vitest.config.ts` and `src/test/` helpers moved there, the 125 tests
  moved beside their modules; the shared `next/navigation` mock targets `@/lib/navigation`; four
  tests changed their imports to the moved routes (`handleGET`), one test of the Next.js
  rewrites tests `nextRewrites()`, one of the error boundary reads `useRouteError()`; the test
  of the `flags/next` adapter was deleted with the adapter. `baseUrl` removed from tsconfig.
  Result: 1506/1506.
- Suggested fix: `migrate` could move a shared module's test with its first copy, and say that
  the project's test runner follows the `test` script.

## F18: `putnami projects sync` adopts every `package.json` and the build then fails on an internal check
- When: 2026-12-21 14:10 UTC (turn ~140)
- Category: error-message
- What happened: once `@putnami/next` was removed and `apps/umami/putnami.json` deleted, `putnami
  projects sync` added `apps/umami`, `packages/api-client` and `packages/mcp` as TypeScript
  projects, and `putnami build --projects web` failed with `capabilityPackages[0] is incomplete
  or malformed`, which names no file or remedy.
- Cost: 3 turns, ~5 minutes.
- Workaround: `"includes": ["apps/web"]` in `putnami.workspace.json`.
- Suggested fix: an error naming the package and the missing evidence, or skip workspace
  packages without a `putnami.json`.

## F19: Build scripts of the app that wrote to `public/` need new paths
- When: 2026-12-21 14:19 UTC (turn ~150)
- Category: tooling
- What happened: after `public/` moved to the Putnami project, `build:tracker` failed with
  `@rollup/plugin-typescript: Path of Typescript compiler option 'outDir' must be located inside
  the same directory as the Rollup 'file' option` (`tsconfig.tracker.json` still named
  `./public`). The plan lists `public/` but not the scripts that write into it.
- Cost: 2 turns.
- Workaround: rollup outputs, `tsconfig.tracker.json`, the intl and OpenAPI scripts point to
  `apps/web/public`.
- Suggested fix: the plan could list the files that name `public/` with the folder.
