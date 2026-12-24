# Frictions

Frictions met while migrating Umami from Next.js to Putnami TypeScript with the
Putnami CLI on the canary channel and its Next.js migration tooling
(`putnami init --from next`, `putnami next plan`, `putnami next migrate`).
Written as they happened. Times are UTC, on 2026-12-24.

## F1: pnpm version pinned by the repository is not the one installed
- When: 17:59 (turn ~8)
- Category: environment
- What happened: `pnpm install` failed with `ERR_PNPM_UNSUPPORTED_ENGINE ... Expected version: 12.3.4, Got: 10.28.0` (`engines.pnpm` in `package.json`).
- Cost: 1 turn, 1 minute.
- Workaround: `npm i -g pnpm@12.3.4`.
- Suggested fix: none for Putnami; noted because the Putnami adoption later has to coexist with this pnpm workspace.

## F2: Playwright version of the app does not match the pre-installed browser
- When: 18:01 (turn ~14)
- Category: environment
- What happened: the E2E suite failed with `Executable doesn't exist at /opt/pw-browsers/chromium_headless_shell-1255/...`; the image ships build 1243.
- Cost: 1 turn, 2 minutes.
- Workaround: symlinked `chromium_headless_shell-1255` and `chromium-1255` to the 1243 builds.
- Suggested fix: none for Putnami.

## F3: one existing API test is out of date with the code
- When: 18:00 (turn ~13)
- Category: environment
- What happened: `tests/api/event-data.spec.ts` expected `{ value, total }` rows from `/event-data/values`; the endpoint also returns `grandTotal`. 278 of 279 tests passed on Next.js.
- Cost: 1 turn, 2 minutes.
- Workaround: the assertion uses `expect.objectContaining`, before the oracle commit.
- Suggested fix: none for Putnami.

## F4: the adoption rewrote import paths inside the oracle
- When: 18:11 (turn ~40)
- Category: convention
- What happened: `putnami init --from next` moved the app to `apps/umami` and rewrote `../../src/lib/...` imports in five oracle files (`tests/api/report-migration.spec.ts`, `tests/e2e/helpers.ts`, `tests/e2e/pages.spec.ts`, `tests/e2e/api-website.spec.ts`, `tests/e2e/session-modal-dismiss.spec.ts`) to `../../apps/umami/src/lib/...`. The oracle was committed before as unchangeable; these edits are path-only and the report lists them.
- Cost: 1 turn, 2 minutes (reviewing the diff).
- Workaround: kept the rewrite: it only follows the move. Logged here; the tests' assertions are unchanged.
- Suggested fix: none needed for the tool; the skill's oracle guidance ("no import of app code") is the real fix, and an existing suite cannot always follow it.

## F5: the adopted app's code generator panics Biome after the move
- When: 18:14 (turn ~45)
- Category: tooling
- What happened: `putnami build --projects umami` ran the app's `build` script, whose `generate:api:client` formats `../../packages/api-client/src/generated/*` with Biome from `apps/umami`. Biome panicked: `Message: path is expected to be under the root` (gitignore support, `vcs.useIgnoreFile`). The adoption report did say `apps/umami/scripts/generate-api-client.ts` "still names a folder of a workspace package ... edit by hand", but not that the moved `biome.json` would break it. Setting `"vcs": { "root": "../.." }` in the app's `biome.json`, as the skill suggests for a project config, did not help.
- Cost: 3 turns, 6 minutes.
- Workaround: a copy of `biome.json` at the workspace root, and the script runs Biome from the root (`cwd: ../..`).
- Suggested fix: when the moved app formats or lints files of a root workspace package, the adoption should keep (or copy) a root `biome.json` for those packages, and say that the script's `cwd` must follow.

## F6: AGENTS.md documents a lint flag that does not exist
- When: 18:15 (turn ~50)
- Category: doc
- What happened: AGENTS.md says "to only check ... pass `--fix=false`"; the skill says `putnami lint --no-fix`. Both answer `putnami: flag --fix is not declared by lint` / `flag --no-fix is not declared by lint` (the app is still a Next.js project run by `@putnami/next`, whose lint declares no fix flag).
- Cost: 2 turns, 2 minutes.
- Workaround: ran `putnami lint` (which only runs the app's `biome lint`, a check).
- Suggested fix: declare the flag on every lint job, or say in AGENTS.md that it applies to TypeScript projects only.

## F7: `putnami lint` fails on the adopted app, as it did before the adoption
- When: 18:16 (turn ~52)
- Category: environment
- What happened: `putnami lint --projects umami` runs `biome lint .`, which reports 9 errors (and a schema version mismatch in `biome.json`). The same command fails on the commit before the adoption: pre-existing, as the skill asks to check.
- Cost: 2 turns, 3 minutes.
- Workaround: noted and went on.
- Suggested fix: none.

## F8: `migrate` gives the `(main)` layout the title "Umami | Umami"
- When: 18:23 (turn ~95)
- Category: tooling
- What happened: `(main)/layout.tsx` declared `title: { template: '%s | Umami', default: 'Umami' }`. `migrate` wrapped it in `withTitle('Umami | Umami', ...)`: it applied the template to the default, which Next.js never does.
- Cost: 1 turn, 1 minute.
- Workaround: `withTitle('Umami', ...)`.
- Suggested fix: use `title.default` as is; apply the template only to the titles of pages below.

## F9: the build loads every route module, and the app made its Prisma client at load
- When: 18:24 (turn ~100)
- Category: convention
- What happened: `putnami build --projects web` failed with `inspect typed API route module src/api/send/route.ts: DATABASE_URL is not set. (while it loaded, the module read variables the build does not set: CLICKHOUSE_URL, CLOUD_MODE, DATABASE_REPLICA_URL, DATABASE_URL, LOG_QUERY ...)`. The plan had listed `src/lib/prisma.ts` under "reads process.env ... when it loads", and the error names the variables, so the fix was clear.
- Cost: 2 turns, 4 minutes.
- Workaround: `src/lib/prisma.ts` makes the client on first use, behind a getter of its default export.
- Suggested fix: `migrate` could apply the getter rewrite itself for the common `const client = globalThis.x || getClient()` shape, or the build could inspect routes without evaluating side effects.

## F10: `putnami next plan --md` with an absolute path writes under the workspace
- When: 18:26 (turn ~110)
- Category: tooling
- What happened: `putnami next plan --to apps/web --md /tmp/.../plan2.md` printed `Wrote ... tmp/claude-0/.../plan2.md` and wrote the file under `./tmp/` in the workspace: the leading `/` was dropped.
- Cost: 1 turn, 1 minute.
- Workaround: moved the file and deleted `./tmp`.
- Suggested fix: honour absolute paths, or refuse them.

## F11: the root `.gitignore` hides the project's `conf/.env.yaml`
- When: 18:27 (turn ~112)
- Category: convention
- What happened: Umami's `.gitignore` has `*.env.*`, which matches `apps/web/conf/.env.yaml`, where the public values the plan asks for live. Nothing warned that the file would not be committed.
- Cost: 1 turn, 1 minute.
- Workaround: `!apps/web/conf/.env.yaml` in `.gitignore`.
- Suggested fix: `migrate` (or the build) could warn when a `conf/.env.yaml` it relies on is git-ignored.

## F12: `migrate --rest` rewrote the oracle's imports a second time
- When: 18:27 (turn ~113)
- Category: convention
- What happened: after F4, `--rest` rewrote the same five imports from `../../apps/umami/src/lib/...` to `../../apps/web/src/lib/...`. Path-only again, and listed.
- Cost: none beyond review.
- Workaround: kept it.
- Suggested fix: none; noted because the oracle is meant to stay unchanged.

## F13: the app's own OpenAPI generator scans `src/app/api`
- When: 18:28 (turn ~118)
- Category: tooling
- What happened: `pnpm run openapi:generate` in apps/web failed with `ENOENT: scandir '.../apps/web/src/app/api'`: `src/openapi/discover.ts` hard-codes the Next.js layout. `migrate` moved route handlers to `src/api/` without noticing the literal path.
- Cost: 2 turns, 3 minutes.
- Workaround: the two literals point at `src/api`. The generated document is identical to the Next.js one but for its `x-umami-source` paths.
- Suggested fix: `--rest` could list string literals that name `app/api` or `src/app/api`, as it lists configs that name moved paths.

## F14: the compiled executable crashed at start on the evaluation order of zod
- When: 18:31 (turn ~135)
- Category: tooling
- What happened: `putnami build --projects web --types --compile` failed at its start check: `TypeError: undefined is not a constructor (evaluating 'new ZodLazy({...})')`. The error ended with a precise hint: "Bun's bundle may evaluate a package before it is initialized ... Set compileSplitting in the project's putnami.json".
- Cost: 1 turn, 2 minutes (the hint named the fix).
- Workaround: `"compileSplitting": true` under the `@putnami/typescript` options of `apps/web/putnami.json`.
- Suggested fix: the build page could say where the option goes (I guessed the `@putnami/typescript` options block); `migrate` could set it when the app imports zod both through a subpath and its root.

## F15: `putnami lint` rewrites 337 files, and has no check-only flag
- When: 18:37 (turn ~150)
- Category: tooling
- What happened: on the TypeScript project, `putnami lint --projects web` formatted every file `migrate` wrote with double quotes (and a few others) to the app's Biome style: 337 files. The skill says "run `putnami lint --no-fix` first", which the CLI refuses (F6). It then fails on the same Biome errors as before the adoption (F7), plus five `src/assets/*.svg` files Biome now reads.
- Cost: 1 turn, 2 minutes.
- Workaround: kept the formatting; the lint failure is pre-existing.
- Suggested fix: `migrate` could write in the project's formatter style, or run the formatter on what it wrote; provide the check-only flag the docs name.

## F16: the Flags SDK still pulled `next` into the lockfile
- When: 18:36 (turn ~145)
- Category: convention
- What happened: after the Next.js app was deleted, `pnpm-lock.yaml` still held `next@16.4.6`, as an optional peer of `flags` (Vercel's Flags SDK), whose `flags/next` adapter the app used. Neither the plan nor `--rest` names `flags` as a Next.js or Vercel package.
- Cost: 1 turn, 2 minutes.
- Workaround: `src/lib/flags.ts` keeps its flag declarations with a local type and returns the defaults (no flag is declared); the `flags` dependency is removed.
- Suggested fix: list `flags/next` with the Vercel services of `services.md`.
