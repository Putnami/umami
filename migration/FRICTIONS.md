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
