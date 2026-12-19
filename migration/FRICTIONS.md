# Frictions

One entry per friction, written when it happened. Turn numbers are approximate
(one turn is one tool round trip).

## F1: the repository requires pnpm 12.3.4, the environment ships pnpm 10
- When: 18:28 UTC (turn ~6)
- Category: environment
- What happened: `pnpm install` stopped with `ERR_PNPM_UNSUPPORTED_ENGINE` (`engines.pnpm` is `12.3.4`).
- Cost: 1 turn, 1 minute.
- Workaround: `npm i -g pnpm@12.3.4`.
- Suggested fix: none for Putnami; it matters later, because the Putnami workspace must keep the lockfile and the package manager version the app pins.

## F2: the pinned Playwright expects a browser build that is not installed
- When: 18:33 UTC (turn ~16)
- Category: environment
- What happened: the browser suite failed with `Executable doesn't exist at /opt/pw-browsers/chromium_headless_shell-1255/...`; the machine has build 1243.
- Cost: 2 turns, 2 minutes.
- Workaround: symbolic links from the 1255 directories to the 1243 ones (outside the repository).
- Suggested fix: none for Putnami.

## F3: the API suite was not green on the starting commit
- When: 18:31 UTC (turn ~12)
- Category: environment
- What happened: `event-data.spec.ts` expected `{ value, total }` rows but the endpoint returns `{ value, total, grandTotal }`; and the suite's coverage gate failed because six saved funnel and goal views (`chart`, `breakdown`, `times`, `summary`) had no spec.
- Cost: 4 turns, 5 minutes.
- Workaround: the assertion uses `expect.objectContaining`; a new spec, `tests/api/saved-report-views.spec.ts`, covers the six views. Both are part of the oracle commit.
- Suggested fix: none for Putnami.

## F4: `putnami init --from next` resolves the extension on `latest`, not on the CLI's canary channel
- When: 18:36 UTC (turn ~40)
- Category: tooling
- What happened: after `putnami upgrade --global --channel canary` (CLI `0.7.2-20261219120029-c50acfb7f`), `putnami init --from next` failed: `@putnami/next: download @putnami/next at latest for linux/amd64: HTTP 404 ... channel=latest`. `putnami help init` says the default channel is "PUTNAMI_CHANNEL, then the channel the CLI was installed from, then latest"; the CLI was upgraded from canary, but the install channel was not taken. It left a half-written workspace (`putnami.workspace.json`, `AGENTS.md`, `.gitattributes`, a `.gitignore` edit).
- Cost: 1 turn, 1 minute.
- Workaround: `putnami init --from next --channel canary --force`.
- Suggested fix: record the channel on `upgrade --global --channel`, so that later commands default to it; or name `--channel canary` in the 404 message, since the extension exists only there.

## F5: adoption refuses a Next.js app at the root of a pnpm workspace
- When: 18:37 UTC (turn ~41)
- Category: missing-feature
- What happened: `putnami init --from next --channel canary --force` installed `@putnami/next` and the skill, then stopped: "the Next.js app at the workspace root is also the root of a pnpm workspace (pnpm-workspace.yaml names packages), so moving it would move its members inside it: move the app under a directory of its own by hand, then run putnami projects sync". Umami's root is both the app and the workspace of `packages/api-client` and `packages/mcp`. The message is clear and names the next step; the move itself is left to the user.
- Cost: see the next entries; the move is about 10 turns.
- Workaround: move the app by hand to `apps/umami-next/`, keep `packages/`, the pnpm workspace files and the lockfile at the root, then `putnami projects sync`.
- Suggested fix: let the adoption move only the app's files (everything but the workspace's member directories and the package manager's workspace files), and write the root `package.json` the workspace then needs.

## F6: `putnami projects create --template typescript-web` fails until `@putnami/typescript` is installed, and leaves the files behind
- When: 18:42 UTC (turn ~60)
- Category: tooling
- What happened: in the workspace `init --from next` made, which declares only `@putnami/next`, `putnami projects create web --template typescript-web --path apps/web` installed the template (`typescript-web@0.7.1`, from latest, not canary) and wrote the project's files, then stopped: "set up project web: no loaded extension provides project-setup; extension @putnami/typescript is not installed". `putnami upgrade --channel canary` then installed `@putnami/typescript` but failed on "workspace lock has no exact "bun" pin: run `putnami install`".
- Cost: 3 turns, 3 minutes.
- Workaround: `putnami upgrade --channel canary`, `putnami install` (installs Bun 1.4.5), then `putnami projects create ... --force`.
- Suggested fix: a template that names its language extension should install it before writing files, on the workspace's channel; the skill's step 3 could name the extension.

## F7: `putnami install` does not add the pnpm catalog entries the new project needs, contrary to the skill
- When: 18:44 UTC (turn ~63)
- Category: tooling
- What happened: the skill (`references/tooling.md`) says "`putnami install` lists the new project where the package manager reads its members ... and adds the `@putnami/*` entries its `catalog:` dependencies need". It failed instead: "project web (apps/web) depends on @putnami/application through catalog:, and pnpm-workspace.yaml declares no catalog entry for it" (and the same for `runtime`, `ui`, `web`). The framework packages exist on npm only at `0.7.1` (no canary build), while the CLI and extensions are `0.7.2-20261219120029-c50acfb7f`.
- Cost: 2 turns, 3 minutes.
- Workaround: a `catalog:` block in `pnpm-workspace.yaml` pinning the four packages to `0.7.1`.
- Suggested fix: write the catalog entries, as documented, with the version that matches the installed extensions.

## F8: `migrate` leaves a route's tests and contract behind, and misses imports of moved routes
- When: 18:47 UTC (turn ~80)
- Category: tooling
- What happened: after migrating the 147 `/api` routes in a loop (`putnami next migrate <file> --to apps/web --apply`, 4 minutes), the Next.js app still held 37 `route.test.ts` (Vitest unit tests that import `./route`), 147 `contract.ts`/`contract.generated.ts` (OpenAPI contracts the build reads) and the schema modules beside them. Three kinds of import were not rewritten: `api/batch/route.ts` imported the moved send route through a relative path into the Next.js app (`../../../../umami-next/src/app/api/send/route`, a file `migrate` had just moved away); `/p/[slug]` and `/q/[slug]` kept `import { POST } from '@/app/api/send/route'`; `lib/mcp/dispatch.ts`, copied, kept 40 dynamic `import('@/app/api/.../route')`. Callers of another route's handler also need the function, not the endpoint object `migrate` exports under the old name.
- Cost: 4 turns, 6 minutes.
- Workaround: every handler function is exported (`export async function handleGET`), the callers import `handlePOST` from `@/api/send/route`, and the MCP dispatcher calls `handle<METHOD>` of `@/api/...`. The tests and contracts stay in the Next.js app for now.
- Suggested fix: move a route's co-located files with it (or list them as left by hand), and rewrite imports of a moved route module, static and dynamic, to its new path and its `handle<METHOD>` export.

## F9: the build imports every route module, so a module-level database client fails it
- When: 18:50 UTC (turn ~85)
- Category: missing-feature
- What happened: `putnami build --projects web` failed in `build~generate`: "inspect typed API route module src/routes/mcp/route.ts: DATABASE_URL is not set." Umami's `lib/prisma.ts` creates the Prisma client at import. Setting `DATABASE_URL` in the shell did not help: the hook does not see it.
- Cost: 3 turns, 4 minutes.
- Workaround: the client in `lib/prisma.ts` is created on first use, behind a `Proxy` (a comment names the gap).
- Suggested fix: read route types without executing the modules (from the TypeScript program), or document that route modules must be free of import-time I/O and name the variable the hook can read.

## F10: the codemods target a framework release that is not published: every route answered `{}`
- When: 18:52 UTC (turn ~90)
- Category: tooling
- What happened: `migrate` turns each handler into `endpoint().handle((ctx) => handleGET(ctx.req))`, which relies on the endpoint sending a returned Fetch `Response` as is. The canary `@putnami/application` does (its `AI.md`: "An `HttpResponse` or `Response`: sent as is"), but the only published framework release on npm is `0.7.1` (no canary build; the `catalog:` of F7 had to name it), whose endpoint serializes the `Response` object as JSON: every route answered `200 {}`. Nothing warned: the build passed.
- Cost: 6 turns, 8 minutes (finding the cause, checking both `AI.md`, writing the adapter).
- Workaround: `lib/server/fetch-handler.ts` converts a `Response` to an `HttpResponse`; a script wrapped the 163 endpoints in `fetchHandler(...)`.
- Suggested fix: publish the framework packages on the channel the extension comes from, or make the extension check the installed framework version and emit code it supports.

## F11: the skill says `next.config` rewrites have no counterpart, but `http().rewrite()` exists; several `api()` roots cover routes outside `/api`
- When: 18:51 UTC (turn ~88)
- Category: doc
- What happened: `references/mapping.md` lists "the `rewrites` ... of next.config" under "No counterpart" and `references/services.md` says to "call the target". `@putnami/application` 0.7.1 has `http().rewrite((req, path) => newPath)`, which Umami's `/telemetry.js`, `COLLECT_API_ENDPOINT`, `API_URL` and tracker-name rewrites map onto directly. Likewise the plan lists `/p/:slug`, `/q/:slug` and `/mcp` as "No counterpart" because `api({ prefix: '/api' })` would serve them under `/api`, while a second `api({ scanPath })` without prefix serves them at their URL (found in `doc/file-based-routing.md`).
- Cost: 2 turns, 3 minutes (reading the framework's `.d.ts` and docs).
- Workaround: `http().rewrite(rewritePath)` and `api({ scanPath: resolve(import.meta.dir, 'routes') })` in `main.ts`.
- Suggested fix: map `rewrites` to `http().rewrite()` in the skill, and let the plan propose a second scan root for routes outside `/api`.

## F12: no way to serve both apps under one origin while routes move
- When: 18:51 UTC (turn ~88)
- Category: missing-feature
- What happened: the skill says the app "keeps working throughout", but a moved route leaves the Next.js app, so neither app alone serves the whole URL space between the first `migrate` and the last; the skill does not say how the oracle should reach a half-migrated app.
- Cost: 2 turns, 4 minutes.
- Workaround: `lib/server/next-bridge.ts`, a temporary middleware of the Putnami app that forwards to the Next.js app (`NEXT_BRIDGE_URL`) any non-API request no Putnami route serves. The oracle runs against the Putnami app throughout.
- Suggested fix: ship that bridge with `@putnami/next` (a dev and test middleware, removed by the Finish step).

## F13: pnpm links a new dependency to a directory it never creates
- When: 19:04 UTC (turn ~150)
- Category: environment
- What happened: after adding `use-intl` (`4.14.9`, already in the lockfile as a dependency of `next-intl`) to `apps/web/package.json`, `putnami install` succeeded but the build failed: "/home/user/umami/apps/web declares use-intl, which no node_modules from the project up to the workspace root holds". pnpm 12 wrote the importer entry without its peer suffix (`version: 4.14.9` instead of `4.14.9(@types/react@19.3.0)(react@19.3.1)`) and linked `apps/web/node_modules/use-intl` to a store directory that does not exist. `pnpm install --force`, `pnpm remove`/`add` and a clean `node_modules` did not change it.
- Cost: 7 turns, 6 minutes.
- Workaround: the importer entry in `pnpm-lock.yaml` edited by hand to the peer-suffixed version, then `pnpm install --frozen-lockfile`.
- Suggested fix: none for Putnami beyond its message, which was accurate and named the package; the cause is pnpm's.

## F14: the client bundle resolves `punycode` to Bun's Node polyfill
- When: 19:06 UTC (turn ~158)
- Category: missing-feature
- What happened: "Browser polyfill for module "node:punycode" doesn't have a matching export named "toUnicode"" at `lib/format.ts`: `import { toUnicode } from 'punycode'` names the npm package (a direct dependency), which Next.js bundled; Bun's browser build takes the builtin polyfill instead.
- Cost: 1 turn, 2 minutes.
- Workaround: `import { toUnicode } from 'punycode/punycode.js'`.
- Suggested fix: prefer an installed package over a builtin polyfill when the project declares it.

## F15: the build rejects an optional catch-all page, which the routing doc describes
- When: 19:07 UTC (turn ~160)
- Category: missing-feature
- What happened: `share/[slug]/[[...path]]/page.tsx` failed the build: "HTTP route inventory validation failed: [http_routes.unsupported_pattern] routes[198].path: wildcards, catch-alls, ... are unsupported". `doc/file-based-routing.md` of `@putnami/web` documents `[[...param]]`, and adds lower down that catch-alls without a finite `paths()` registry "produce an actionable build diagnostic"; the diagnostic names a route index, not the file. `putnami next plan` maps the page without a warning.
- Cost: 2 turns, 3 minutes.
- Workaround: one page per depth the share page reads (`share/[slug]`, `share/[slug]/[section]`, `share/[slug]/[section]/[sub]`).
- Suggested fix: serve dynamic catch-alls (the router supports them), or name the file in the diagnostic and flag the page in the plan.

## F16: a route group layout at the root replaces the root layout instead of nesting in it
- When: 19:10 UTC (turn ~170)
- Category: missing-feature
- What happened: every page answered 500 "No QueryClient set": the generated application registered `.reactLayout('/', root)` and `.reactLayout('/', (main)/layout)`, and every page, `/login` included, rendered under the `(main)` layout alone, without the root layout's providers. The skill says route group layouts "nest in the root layout and wrap only the group's pages, as in Next.js".
- Cost: 4 turns, 6 minutes (reading the generated `.gen/src/app/.react-application.gen.tsx`).
- Workaround: `(main)/layout.tsx` deleted; the root layout wraps the pages of the group in the App shell, by path (a comment names the gap).
- Suggested fix: nest a group layout in the layout above it, and wrap only the group's pages.

## F17: module-level `process.env` reads run before any module of the app can define them
- When: 19:13 UTC (turn ~180)
- Category: missing-feature
- What happened: the browser threw "process is not defined" at hydration. `migrate` guards the reads it finds in pages (`typeof process === "undefined" ? undefined : ...`), but Umami reads the `env` names of `next.config.ts` (`basePath`, `cloudMode`, `currentVersion`, ...) at module level in 40 shared modules, which Next.js inlined. A module imported first by the root layout to define `process.env` ran too late: the bundle hoists the shared modules before it.
- Cost: 3 turns, 5 minutes.
- Workaround: the root layout renders a classic inline script that defines `window.process.env` with those values before the deferred client modules run (the app's own CSP allows inline scripts).
- Suggested fix: a build option to define `process.env.<name>` in the client bundle, as Next.js's `env` and Bun's `define` do; the skill's guard rule does not cover module-level reads in shared modules.

## F18: static files are not served without `staticFiles()`, and a symlinked `public/` is ignored
- When: 19:12 UTC (turn ~175)
- Category: doc
- What happened: with `react()` alone, `/script.js`, `/favicon.ico` and `/openapi.json` answered 404; a `public` symlink to the Next.js app's folder was not staged either. The typescript-web template and the skill do not mention `staticFiles()`.
- Cost: 2 turns, 3 minutes.
- Workaround: `public/` moved to `apps/web` (the tracker and recorder builds now write there) and `staticFiles()` added to `main.ts`.
- Suggested fix: name `staticFiles()` in the skill's step for `public/`, or enable it in `react()` when the project has a `public/` folder.

## F19: the plan misses a route in a hidden directory and the Docker image's middleware
- When: 19:22 UTC (turn ~205)
- Category: tooling
- What happened: moving the rest of the Next.js app showed two Next.js constructs `putnami next plan` never listed: `src/app/.well-known/vercel/flags/route.ts` (the Vercel Flags Explorer endpoint; the scan skips dot directories) and `docker/proxy.ts`, a Next.js middleware the `Dockerfile` copies into `src/` at image build (`COPY docker/proxy.ts ./src`), which applies `COLLECT_API_ENDPOINT`, `TRACKER_SCRIPT_NAME`, `TRACKER_SCRIPT_URL`, `DISABLE_LOGIN` and the CSP at runtime.
- Cost: 2 turns, 4 minutes.
- Workaround: the Flags route is dropped (Vercel-only); the middleware's behaviors not yet in `lib/server/next-config.ts` (the external tracker script and the 403 on `/login` when login is disabled) were added there.
- Suggested fix: scan dot directories under `app/`, and flag a `middleware.ts`/`proxy.ts` anywhere a build script or Dockerfile copies one from.

## F20: Next.js ignored type errors; the Putnami build does not
- When: 19:08 UTC (turn ~162), then 19:30 UTC (turn ~225)
- Category: convention
- What happened: `next.config.ts` set `typescript.ignoreBuildErrors: true`; `putnami build` type-checks. 15 errors surfaced: `window.umami` (declared in `src/tracker/index.d.ts`, which Next's `**/*.ts` include picked up), a `useParams()` result spread into a component with required props, and two inferences in `queries/` once the Prisma client was regenerated in the project.
- Cost: 3 turns, 4 minutes.
- Workaround: the declaration files copied into the project, one cast in a page and two in queries.
- Suggested fix: the skill could tell to read `typescript.ignoreBuildErrors` in the inventory and plan for the errors it hid.

## F21: Vitest on Node cannot import a module that imports `@putnami/application` or `@putnami/web`
- When: 19:31 UTC (turn ~228)
- Category: missing-feature
- What happened: the app's 193 Vitest files moved with the code. 42 failed at import: "Cannot destructure property 'Glob' of 'globalThis.Bun' as it is undefined" (and `'file'` for `@putnami/web`): the route modules import the endpoint builder, the components the router's `Link`. Running Vitest under Bun (`bun --bun x vitest run`) worked, but `putnami test` picks Vitest from the `test` script and runs it on Node.
- Cost: 6 turns, 10 minutes (including the route tests, which now call `handleGET` and friends).
- Workaround: `src/test/setup.ts` stubs `endpoint()` and `HttpResponse` of `@putnami/application` and `Link` and the router hooks of `@putnami/web`.
- Suggested fix: make the package entry points importable outside Bun (fail only when a Bun API is used), or let `putnami test --runner vitest` run Vitest on Bun.

## F22: lint's skip guard flags a conditional skip, and `lint --fix` rewrites test files
- When: 19:36 UTC (turn ~240)
- Category: tooling
- What happened: `putnami lint` failed on `tests/api/sessions.spec.ts:269`: "`test.skip` skips unconditionally", but the line is `test.skip(seed.db === 'clickhouse', 'Session deletion requires relational storage')`, Playwright's conditional form. `putnami lint` (fix by default) also reformatted an oracle file.
- Cost: 3 turns, 4 minutes.
- Workaround: `"options": { "@putnami/typescript:lint": { "skip-guard": false } }` in `apps/web/putnami.json`; the oracle file I wrote unformatted is excluded from Biome so that it stays unchanged; the five SVG assets the repository's Biome already rejected before the migration are excluded too.
- Suggested fix: recognize `test.skip(condition, reason)` as guarded.

## F23: the workspace adopts the pnpm library packages, and a workspace-wide run then fails on them
- When: 19:33 UTC (turn ~233)
- Category: tooling
- What happened: after the Next.js app was deleted, `putnami projects sync` added `packages/api-client` and `packages/mcp` (tsup-built libraries) to `includes`. Without a `putnami.json` they broke the web build ("capabilityPackages[0] is incomplete or malformed"); with a minimal one the web project builds, but a workspace-wide `putnami lint,test,build` fails in their `build~transpile`: "Multiple files share the same output path: dist/index.js from input dist/index.js, from input dist/index.cjs" (the entries come from `package.json` `exports`, which point to tsup's output). `main`/`exports` in `putnami.json` and `compiler: tsc` did not help.
- Cost: 6 turns, 9 minutes.
- Workaround: the packages keep a minimal `putnami.json` and are built by their own scripts (`pnpm run build:packages`); the check is `putnami lint,test,build --projects web`, which passes.
- Suggested fix: let a project delegate its build to its `package.json` script (as `@putnami/next` did for the Next.js app), and never take a build output as an entry.

## F24: the compiled executable crashed at startup in zod; `putnami serve` did not
- When: 19:40 UTC (turn ~250)
- Category: missing-feature
- What happened: `putnami build --projects web --types --compile` succeeded, but the executable exited at startup: "TypeError: undefined is not a constructor (evaluating 'new ZodLazy({ type: "lazy", getter })')", from `@modelcontextprotocol/core` (through `@umami/mcp`), evaluated at import by the `/mcp` route. The bundle initializes zod's modules out of order; the unbundled dev server runs.
- Cost: 3 turns, 5 minutes.
- Workaround: the `/mcp` route imports `@umami/mcp` on its first request.
- Suggested fix: run the compiled executable's startup in the build (a smoke start), so that the build fails rather than the deployment.

## F25: removing the Next.js extension leaves it declared and indexed
- When: 19:26 UTC (turn ~215)
- Category: tooling
- What happened: `putnami extensions remove @putnami/next` printed "Note: update putnami.workspace.json extensions field manually"; every later command warned "1 provider(s) recorded in workspace-index.json did not resolve for this run (@putnami/next)" until `.putnami/workspace-index.json` was deleted and synced again.
- Cost: 2 turns, 2 minutes.
- Workaround: the workspace file edited by hand, the index rebuilt.
- Suggested fix: `extensions remove` should update the workspace file and the index.

## F26: no place for the steps that must run before `putnami build`
- When: 19:28 UTC (turn ~220)
- Category: doc
- What happened: Umami's `build` script ran, before `next build`, the Prisma client generation, the tracker and recorder builds (rollup), the OpenAPI document and the packages; the type-check of `putnami build` needs the generated Prisma client. The skill covers database migrations (a `migrate()` hook or the start command) but not generation steps.
- Cost: 1 turn, 2 minutes.
- Workaround: a `build:assets` script, run before `putnami build`, and `start:checks` (database check, tracker name) before starting the executable.
- Suggested fix: document how a project declares a pre-build command whose outputs the build reads (or a `generate` hook for it).

## F27: `migrate` leaves duplicate copies that the Finish step has to reconcile
- When: 19:53 UTC (turn ~285)
- Category: tooling
- What happened: counting the diff showed three sets of duplicates: the components of the `(reports)` route group were copied to `src/lib/main/websites/[websiteId]/reports/` (the group's parentheses dropped), so moving the rest of the app brought a second copy under `(reports)/`; five JSON files of `public/` were copied to `src/public/`, and the hooks importing them rewritten to that copy, while the real `public/` folder moved to the project; the schema modules beside the routes were copied to `src/lib/api/` while their contracts and tests, moved by hand, imported the originals.
- Cost: 3 turns, 5 minutes.
- Workaround: one copy kept of each (the `reports/` components, the project's `public/`, the schemas beside their routes) and the imports rewritten.
- Suggested fix: keep a moved module's path relative to its route when the route moves, never copy files under `public/`, and say in the Finish step which copies to reconcile.
