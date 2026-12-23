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

## F6: `putnami next migrate` takes one entry per call, and Umami has 229
- When: 2026-12-23T11:52Z (turn ~75)
- Category: tooling
- What happened: `migrate` takes one route or file. The 163 route handlers took a shell loop of 163 calls, 5 to 20 seconds each (the first ones copy hundreds of shared modules): about 25 minutes of wall time for the API alone. There is no way to migrate a folder, a URL prefix or every route of the plan at once.
- Cost: 1 turn to write the loop, 25 minutes of waiting.
- Workaround: a loop over the `route` entries of `.putnami/next/plan.json`, run in the background.
- Suggested fix: accept a directory, a URL prefix, a kind (`--routes`, `--pages`) or `--all`, and load the app's module graph once for the whole batch.

## F7: A missing module reads as a missing package
- When: 2026-12-23T12:03Z (turn ~85)
- Category: error-message
- What happened: `putnami build --projects web` failed in generate: `'@/lib', imported by src/lib/next-config.ts, is not a dependency of web: run putnami deps add @/lib --projects web`. The real cause: `src/lib/csp.ts` did not exist in the project (only `next.config.ts` used it, so no move had copied it); the import `@/lib/csp` went through the `@/*` alias. The suggested command would have added a bogus package.
- Cost: 1 turn, 2 minutes.
- Workaround: copied `src/lib/csp.ts`.
- Suggested fix: when a specifier matches a `paths` alias of the project's tsconfig, say that the aliased file does not exist, and name the path it looked for.

## F8: The workspace's strict TypeScript flags fail the moved code (expected, documented)
- When: 2026-12-23T12:05Z (turn ~88)
- Category: convention
- What happened: `putnami build --projects web` listed 256 type errors (`noPropertyAccessFromIndexSignature` on `process.env.X`, implicit `any`). Next.js built with `typescript.ignoreBuildErrors: true` and a tsconfig with `noImplicitAny: false`, `strictNullChecks: false`. tooling.md says to turn the failing flags off; the plan did not list the app's own relaxed flags to carry over.
- Cost: 2 turns, 3 minutes.
- Workaround: the project's tsconfig repeats the app's relaxed flags and turns off the four workspace flags; one remaining error (a `Headers` spread typed by Bun's `HeadersInit`) fixed with `String(value)` in `src/lib/cors.ts`.
- Suggested fix: when the target project is created for a migration, carry the app's `compilerOptions` that relax `strict` into the project's tsconfig, and say so.

## F9: The plan does not warn that the origin guard refuses the tracker's cross-origin POST
- When: 2026-12-23T11:58Z (turn ~80)
- Category: doc
- What happened: reading `ServerOptions` to write `main.ts`, I saw that `http()` enables an origin guard by default that refuses state-changing requests from another origin. Umami's tracker posts to `/api/send` from every tracked site, and its API uses bearer tokens, not cookies. Neither the plan nor the skill's references mention the guard; the security headers section does. Caught before any test ran, so it cost no failure.
- Cost: 1 turn of reading.
- Workaround: `http({ originGuard: false })`, with the app's own headers (`securityHeaders: false`) and no body limit (`maxBodySizeBytes: 0`), as Next.js had.
- Suggested fix: the plan should list the origin guard and the 1 MiB body limit beside the security headers, since a Next.js app had neither; and flag routes that answer CORS (`Access-Control-Allow-Origin: *` in `next.config` headers) as likely cross-origin POST targets.

## F10: The lockfile entries `putnami install` writes lack the peer suffix, so pnpm links missing folders
- When: 2026-12-23T12:16Z (turn ~125)
- Category: tooling
- What happened: after the page moves added `chartjs-adapter-date-fns`, `react-error-boundary` and `react-resizable-panels` to `apps/web/package.json`, the first `putnami install` printed only `✓ Workspace index refreshed` / `✓ Workspace setup completed (@putnami/typescript)`. `putnami build` then failed: `apps/web declares chartjs-adapter-date-fns, react-error-boundary, react-resizable-panels, which no node_modules from the project up to the workspace root holds ... run putnami install`. A second `putnami install --verbose` ran the workspace installer (`INF Workspace dependencies installed with pnpm (pnpm-lock.yaml)`) and created the links, but they dangled: the `apps/web` importer of `pnpm-lock.yaml` read `version: 6.1.6` where pnpm resolves `6.1.6(@types/react@19.3.0)(react@19.3.1)`, so the links pointed at store folders that do not exist. `pnpm install` said "Already up to date". The earlier install, after the route moves, had worked: those packages have no peer dependencies.
- Cost: 6 turns, 6 minutes.
- Workaround: `pnpm install --fix-lockfile` at the root, which rewrote the entries with their peers.
- Suggested fix: let pnpm resolve the new dependencies (`pnpm install --no-frozen-lockfile` for the importer) instead of writing lockfile entries, or write the peer suffix; and fail `putnami install` when a declared dependency still has no folder after the install.

## F11: Layout default titles get the root template twice
- When: 2026-12-23T12:14Z (turn ~118)
- Category: tooling
- What happened: `migrate` turned the `metadata` of `(main)/layout.tsx` (`default: 'Umami'`, under a root template `%s | Umami`), `(main)/admin/layout.tsx` (`default: 'Admin | Umami'`) and `(main)/settings/layout.tsx` (`default: 'Settings | Umami'`) into `withTitle('Umami | Umami')`, `withTitle('Admin | Umami | Umami')` and `withTitle('Settings | Umami | Umami')`. Next.js does not apply a parent template to a `title.default`. The page titles themselves were right. It also warned of the same for the website layout ("Websites | Umami | Umami").
- Cost: 1 turn, 1 minute.
- Workaround: corrected the three strings.
- Suggested fix: compose a page's title with the templates above it, but take a layout's `title.default` as it is.

## F12: Async pages that read the database are left unwrapped, and `error.tsx` below the root is not converted
- When: 2026-12-23T12:13Z (turn ~115)
- Category: tooling
- What happened: five pages that await a database read or an environment check (`pixels/[pixelId]`, `pixels/[pixelId]/edit`, `links/[linkId]`, `links/[linkId]/edit`, `console/[websiteId]`) were moved as they were, still importing `type { Metadata } from 'next'` and default-exporting an async component, without a line under "Left by hand" in the run (the plan's guided steps name them as async). `(main)/error.tsx` was copied with the layouts but not wrapped in `error().render()`, though mapping.md lists `error.tsx` as mechanical; the build accepted it, so only reading the files found it.
- Cost: 3 turns, 5 minutes.
- Workaround: wrote a `loader.ts` for each page (`{ found }` or `{ enabled }`) and wrapped the page; rewrote `error.tsx` with `useRouteError()` and a reload for `reset()`.
- Suggested fix: write the loader for the common shape (await params, one read, `return null` when missing), or at least list each such page under "Left by hand" in the run that moves it; convert every `error.tsx`, and fail the build on a route file whose default export is not a builder.

## F13: Intercepting routes are moved as folders the router reads as paths
- When: 2026-12-23T12:13Z (turn ~113)
- Category: tooling
- What happened: the plan lists the `@modal` slot and the `(.)sessions` / `(.)replays` intercepting routes under "No counterpart", yet the page loop moved them to `apps/web/src/app/(main)/websites/[websiteId]/@modal/(.)sessions/[sessionId]/page.tsx`, where the Putnami router would serve them at a literal `@modal/(.)sessions` path.
- Cost: 1 turn.
- Workaround: deleted the `@modal` folder; the website layout renders no slot, and those URLs render their full pages on a client navigation too (the list's session modal opened by `?session=` is unaffected).
- Suggested fix: never move an entry the plan files under "No counterpart"; say so when it is asked to.

