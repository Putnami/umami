# Frictions

Frictions met while migrating Umami from Next.js to Putnami TypeScript with the
Putnami CLI on the canary channel and its Next.js migration tooling
(`putnami init --from next`, `putnami next plan`, `putnami next migrate`).
Written as they happened. Times are UTC, on 2026-12-24.

## F1: pnpm version pinned by the repository is not the one installed
- When: 18:03 (turn ~8)
- Category: environment
- What happened: `pnpm install` failed with `ERR_PNPM_UNSUPPORTED_ENGINE ... Expected version: 12.3.4, Got: 10.28.0` (`engines.pnpm` in `package.json`).
- Cost: 1 turn, 1 minute.
- Workaround: `npm i -g pnpm@12.3.4`.
- Suggested fix: none for Putnami; noted because the Putnami adoption later has to coexist with this pnpm workspace.

## F2: Playwright version of the app does not match the pre-installed browser
- When: 18:10 (turn ~14)
- Category: environment
- What happened: the E2E suite failed with `Executable doesn't exist at /opt/pw-browsers/chromium_headless_shell-1255/...`; the image ships build 1243.
- Cost: 1 turn, 2 minutes.
- Workaround: symlinked `chromium_headless_shell-1255` and `chromium-1255` to the 1243 builds.
- Suggested fix: none for Putnami.

## F3: one existing API test is out of date with the code
- When: 18:09 (turn ~13)
- Category: environment
- What happened: `tests/api/event-data.spec.ts` expected `{ value, total }` rows from `/event-data/values`; the endpoint also returns `grandTotal`. 278 of 279 tests passed on Next.js.
- Cost: 1 turn, 2 minutes.
- Workaround: the assertion uses `expect.objectContaining`, before the oracle commit.
- Suggested fix: none for Putnami.
