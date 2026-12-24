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

## F4: the adoption rewrote import paths inside the oracle
- When: 18:12 (turn ~40)
- Category: convention
- What happened: `putnami init --from next` moved the app to `apps/umami` and rewrote `../../src/lib/...` imports in five oracle files (`tests/api/report-migration.spec.ts`, `tests/e2e/helpers.ts`, `tests/e2e/pages.spec.ts`, `tests/e2e/api-website.spec.ts`, `tests/e2e/session-modal-dismiss.spec.ts`) to `../../apps/umami/src/lib/...`. The oracle was committed before as unchangeable; these edits are path-only and the report lists them.
- Cost: 1 turn, 2 minutes (reviewing the diff).
- Workaround: kept the rewrite: it only follows the move. Logged here; the tests' assertions are unchanged.
- Suggested fix: none needed for the tool; the skill's oracle guidance ("no import of app code") is the real fix, and an existing suite cannot always follow it.

## F5: the adopted app's code generator panics Biome after the move
- When: 18:16 (turn ~45)
- Category: tooling
- What happened: `putnami build --projects umami` ran the app's `build` script, whose `generate:api:client` formats `../../packages/api-client/src/generated/*` with Biome from `apps/umami`. Biome panicked: `Message: path is expected to be under the root` (gitignore support, `vcs.useIgnoreFile`). The adoption report did say `apps/umami/scripts/generate-api-client.ts` "still names a folder of a workspace package ... edit by hand", but not that the moved `biome.json` would break it. Setting `"vcs": { "root": "../.." }` in the app's `biome.json`, as the skill suggests for a project config, did not help.
- Cost: 3 turns, 6 minutes.
- Workaround: a copy of `biome.json` at the workspace root, and the script runs Biome from the root (`cwd: ../..`).
- Suggested fix: when the moved app formats or lints files of a root workspace package, the adoption should keep (or copy) a root `biome.json` for those packages, and say that the script's `cwd` must follow.

## F6: AGENTS.md documents a lint flag that does not exist
- When: 18:22 (turn ~50)
- Category: doc
- What happened: AGENTS.md says "to only check ... pass `--fix=false`"; the skill says `putnami lint --no-fix`. Both answer `putnami: flag --fix is not declared by lint` / `flag --no-fix is not declared by lint` (the app is still a Next.js project run by `@putnami/next`, whose lint declares no fix flag).
- Cost: 2 turns, 2 minutes.
- Workaround: ran `putnami lint` (which only runs the app's `biome lint`, a check).
- Suggested fix: declare the flag on every lint job, or say in AGENTS.md that it applies to TypeScript projects only.

## F7: `putnami lint` fails on the adopted app, as it did before the adoption
- When: 18:24 (turn ~52)
- Category: environment
- What happened: `putnami lint --projects umami` runs `biome lint .`, which reports 9 errors (and a schema version mismatch in `biome.json`). The same command fails on the commit before the adoption: pre-existing, as the skill asks to check.
- Cost: 2 turns, 3 minutes.
- Workaround: noted and went on.
- Suggested fix: none.
