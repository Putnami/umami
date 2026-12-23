# Frictions

One entry per friction, written when it happened.

## F1: The pinned pnpm version is not the one installed
- When: 2026-12-23T11:32Z (turn ~8)
- Category: environment
- What happened: `pnpm install` failed with `ERR_PNPM_UNSUPPORTED_ENGINE` (expected pnpm 12.3.4, got 10.28.0): the app pins `engines.pnpm`.
- Cost: 1 turn, 1 minute.
- Workaround: `npm i -g pnpm@12.3.4`.
- Suggested fix: none for Putnami (characterization phase, before the CLI runs).

## F2: The pinned Playwright finds no browser of its revision
- When: 2026-12-23T11:36Z (turn ~14)
- Category: environment
- What happened: the E2E suite failed with `browserType.launch: Executable doesn't exist at /opt/pw-browsers/chromium_headless_shell-1255/...`: the app pins `@playwright/test` 1.65, the machine has revision 1243.
- Cost: 2 turns, 2 minutes.
- Workaround: `playwright.config.ts` reads `PLAYWRIGHT_CHROMIUM_PATH` as `launchOptions.executablePath` (before the oracle commit).
- Suggested fix: none for Putnami.

## F3: `init --from next` resolves the `latest` channel although the CLI came from canary
- When: 2026-12-23T11:49Z (turn ~37)
- Category: tooling
- What happened: after `putnami upgrade --global --channel canary`, `putnami init --from next` failed: `✗ @putnami/next: download @putnami/next at latest for linux/amd64: HTTP 404 from https://put.putnami.dev/putnami/next/download?arch=amd64&channel=latest&os=linux`. The help says the default channel is "PUTNAMI_CHANNEL, then the channel the CLI was installed from, then latest"; the CLI was upgraded from canary but init used latest. It rolled back cleanly.
- Cost: 1 turn, 1 minute.
- Workaround: `putnami init --from next --channel canary`.
- Suggested fix: remember the channel of `upgrade --global --channel`, as the help promises; or, when an extension is missing on the resolved channel and present on another, name the `--channel` to pass.

## F4: The adoption rewrites the oracle's imports of app code
- When: 2026-12-23T11:50Z (turn ~37)
- Category: convention
- What happened: `init --from next` rewrote `../../src/lib/crypto` to `../../apps/umami/src/lib/crypto` in seven suite files, four of them oracle files written just before. The change is right and announced in the report, but it edits the oracle after its commit.
- Cost: none (accepted as a path-only change, committed with the move).
- Workaround: none needed.
- Suggested fix: none; the skill's oracle reference already says not to import app code from the oracle. The existing suite did (`tests/e2e/helpers.ts` imports `uuid`), and the new tests followed it.

## F5: The moved Biome config breaks a build script that formats files outside the app
- When: 2026-12-23T11:54Z (turn ~45)
- Category: tooling
- What happened: `putnami build` (which runs the app's `pnpm run build`) failed in `generate:api:client`: the script runs `biome format --write` from `apps/umami` on `../../packages/api-client/src/generated/*.ts`, and Biome panicked with `Message: path is expected to be under the root` (its VCS ignore handling). The adoption report said `scripts/generate-api-client.ts` names a package folder ("edit by hand") and that `biome.json` moved with the app, but not that this script would fail.
- Cost: 3 turns, 4 minutes.
- Workaround: the script passes `--vcs-enabled=false` to Biome.
- Suggested fix: when a script of the app runs a tool whose config moved with the app on files that stayed at the root, say so in the report; or leave a root config for the packages that stay at the root.

