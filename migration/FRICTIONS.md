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
