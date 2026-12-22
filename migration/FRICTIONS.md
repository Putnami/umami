# Frictions

One entry per friction, written when it happened. Times are UTC, on 2026-12-22.

## F1: the repository's pinned pnpm is not the one installed
- When: 14:08 (turn ~12)
- Category: environment
- What happened: `pnpm install` failed with `ERR_PNPM_UNSUPPORTED_ENGINE` (expected pnpm 12.3.4 from `engines.pnpm`, got 10.28.0).
- Cost: 1 turn, 1 minute
- Workaround: `npm i -g pnpm@12.3.4`.
- Suggested fix: none for Putnami; noted because Putnami's own install later runs pnpm too.

## F2: the project's Playwright wants a browser build that is not installed
- When: 14:11 (turn ~16)
- Category: environment
- What happened: `@playwright/test` 1.65.1 looked for `chromium_headless_shell-1255`; the machine has build 1243.
- Cost: 1 turn, 2 minutes
- Workaround: a symbolic link from `chromium_headless_shell-1255` to the installed build.
- Suggested fix: none for Putnami.

## F3: the canary framework packages are not on the public npm registry
- When: 14:06 (turn ~6)
- Category: doc
- What happened: `npm view @putnami/web dist-tags` shows `latest: 0.7.1` and no canary; `@putnami/next` is a 404 on npmjs.org. The canary builds live on `https://npm.putnami.dev` (the `registries` entry `putnami init` writes), where `dist-tags.canary` is `0.8.0-20261222135559-f2e743d7c` for `@putnami/web` and `@putnami/application`; `@putnami/next` is not an npm package at all but an extension the CLI installs.
- Cost: 2 turns, 2 minutes
- Workaround: `npm view @putnami/web dist-tags.canary --registry https://npm.putnami.dev`.
- Suggested fix: `putnami upgrade --channel canary` (or `putnami --version --verbose`) could print the framework package versions the channel resolves to.

## F4: `putnami projects create` resolves the template on the stable channel when the CLI is a canary build
- When: 14:07 (turn ~9), in a throwaway copy of the repository
- Category: tooling
- What happened: after `putnami init --from next --channel canary`, `putnami projects create web --template typescript-web --path apps/web` installed `typescript-web@0.7.1` and `@putnami/typescript@0.7.1`, the stable versions, although its help says the default channel is "the channel the CLI was installed from" (canary). It then failed to synchronize: `workspace lock has no exact "bun" pin: run putnami install`.
- Cost: 1 turn, 2 minutes (seen in the probe; the real run passes `--channel canary`)
- Workaround: pass `--channel canary` explicitly, then `putnami install`.
- Suggested fix: honor the workspace's channel (recorded by `init --channel`) in `projects create`, and run the install the sync needs instead of asking for it.

## F5: the adoption drops `"type": "module"` from the root package.json
- When: 14:24 (turn ~45)
- Category: tooling
- What happened: `putnami init --from next` moved the app to `apps/umami` and wrote a root `package.json` for the suites it kept at the root, without the app's `"type": "module"`. The API suite's config then failed to load: `SyntaxError: Cannot use 'import.meta' outside a module` (tests/api/paths.ts). The browser suite still ran.
- Cost: 2 turns, 3 minutes
- Workaround: add `"type": "module"` to the root package.json.
- Suggested fix: carry `type` over to the root manifest when the suite files the adoption keeps at the root are ES modules.

## F6: the adoption reports path rewrites it did not make
- When: 14:25 (turn ~48)
- Category: tooling
- What happened: the adoption said "these files of the app name a folder of a workspace package that stays at the root, which they now reach as ../../: apps/umami/package.json, apps/umami/scripts/generate-api-client.ts", but neither file changed: `build:packages` still filtered `./packages/**` (so it built nothing) and the API client generator wrote a stray `apps/umami/packages/api-client/src/generated/` during `putnami build`. Once pointed at the root, the generator's `biome format` crashed ("Biome encountered an unexpected error"), since `biome.json` moved with the app and Biome ran from the app on files outside it.
- Cost: 4 turns, 6 minutes
- Workaround: `../../packages` in both places, and Biome run from the repository root with `--config-path` of the app's `biome.json`.
- Suggested fix: make the rewrite the message announces, or word the message as a list of files to edit by hand.

## F7: `putnami build,test,lint` fails on the app's own lint
- When: 14:21 (turn ~40)
- Category: convention
- What happened: the skill's step 1 says `putnami build,test,lint` "must pass before anything else moves". It fails on `biome lint .` (9 errors), which fails the same way on the starting commit: a pre-existing state of the app, not caused by the adoption. `putnami test` and `putnami build` pass.
- Cost: 2 turns, 4 minutes
- Workaround: checked the starting commit, went on with build and test green, lint red as before.
- Suggested fix: the skill could say to compare with the starting commit when a step fails, rather than require green.

## F8: the Next.js standalone output moves after the adoption
- When: 14:22 (turn ~42)
- Category: tooling
- What happened: with the workspace root above the app, `next build` traces from the repository root and writes `.next/standalone/apps/umami/server.js` instead of `.next/standalone/server.js`; the `Dockerfile` (moved with the app) copies the old layout. The adoption does not mention it.
- Cost: 1 turn, 2 minutes (local start script adjusted; the Dockerfile is left to the Finish step)
- Workaround: start the server from the new path.
- Suggested fix: list the deployment files that name `.next/standalone` among the files to check after the move.

## F9: migrated code imports `@/` but the project's tsconfig does not map it
- When: 14:38 (turn ~85)
- Category: tooling
- What happened: after migrating the 163 route handlers, `putnami serve` failed in its generate step: `src/main.ts: Cannot find package '@/lib' imported from /home/user/umami/apps/web/src/main.ts`. The copied modules import through the app's `@/` alias, which tooling.md says the project's `tsconfig.json` maps; the template's `tsconfig.json` has no `paths`, and `migrate` did not add it.
- Cost: 1 turn, 2 minutes
- Workaround: `"paths": { "@/*": ["./src/*"] }` in `apps/web/tsconfig.json`, with the app's own relaxations (`strictNullChecks: false`, `noImplicitAny: false`, `allowJs`) and the four extra strict flags off, as tooling.md suggests.
- Suggested fix: have the first `migrate` write the alias and the app's compiler options into the project's `tsconfig.json`.

## F10: the build loads the route modules, and Prisma's client was created at module load
- When: 14:39 (turn ~87)
- Category: convention
- What happened: `putnami serve` failed: `inspect typed API route module src/routes/mcp/route.ts: DATABASE_URL is not set`. The plan's guided steps named eight modules that read the environment at load (clickhouse, kafka, redis, cors, ...) but not `src/lib/prisma.ts`, which throws when it creates its client at load. The error message itself is clear and names the variables.
- Cost: 2 turns, 3 minutes
- Workaround: the client is created on first use behind a `Proxy`, so the module's default export keeps its shape and no query changes.
- Suggested fix: the plan's "runtime reads at load" scan could follow a module-level call into the function it calls (`getClient()` reads `process.env.DATABASE_URL` and throws).

## F11: Putnami's default security headers differ from what Next.js sent
- When: 14:41 (turn ~92)
- Category: convention
- What happened: Putnami adds `X-Frame-Options: DENY`, a `Permissions-Policy` and its own strict CSP (`frame-ancestors 'none'`) to every answer, its automatic `OPTIONS` answers included. Umami's share pages are meant to be embedded (`frame-ancestors 'self' $ALLOWED_FRAME_URLS`), and Next.js sent no `X-Frame-Options`. The plan lists `headers` of next.config but not this difference of defaults.
- Cost: 1 turn, 3 minutes
- Workaround: `http().useSecurityHeaders({ contentSecurityPolicy: getContentSecurityPolicy(), frameOptions: false, strictTransportSecurity: false, permissionsPolicy: false })`.
- Suggested fix: the plan could say which default headers of Putnami Next.js did not send, next to the `headers` key.

## F12: the `next/link` codemod changes the import but not the props
- When: 14:46 (turn ~100)
- Category: tooling
- What happened: `putnami build --projects web` failed on three type errors: the app's `Link` wrapper now wraps `Link` of `@putnami/web` but still passes `href`, a boolean `prefetch` and `scroll`; mapping.md says `href` becomes `to`.
- Cost: 2 turns, 4 minutes
- Workaround: the wrapper maps `href` to `to`, `prefetch` to `'intent'`/`'none'`, `scroll={false}` to `preventScrollReset`, and renders `<a>` for external URLs. The app's other links go through it.
- Suggested fix: rewrite the props with the import, or flag a wrapper component as a guided step.

## F13: scripts copied by `migrate` are not ES modules for `tsx`
- When: 14:49 (turn ~106)
- Category: tooling
- What happened: `putnami next migrate apps/umami/scripts/generate-openapi.ts` copied it to `apps/web/src/scripts/`, but the project's `package.json` has no `"type": "module"`, so `tsx` (the app's runner for scripts) refused its top-level `await`.
- Cost: 1 turn, 1 minute
- Workaround: run the scripts with `bun`, which the project already uses.
- Suggested fix: say how the project runs the app's scripts once copied (a `package.json` script with `bun`).

## F14: page titles are not converted, although the reference says they are
- When: 14:58 (turn ~121)
- Category: tooling
- What happened: after `migrate --apply` on the 6 layouts and 64 pages, 60 pages still exported `metadata` (`import type { Metadata } from 'next'`), with "exports metadata: render <Title> and <Meta> of @putnami/web" left by hand. pages.md says "`migrate` turns a `metadata` export that holds only a title into `withTitle()` of `src/lib/page-title.tsx`"; no such file was written. The title templates of the layouts (`%s | Settings | Umami`) were left too.
- Cost: 3 turns, 6 minutes (a script that composes each page's title with the nearest layout's template, as Next.js does, and renders `<Title>`; it broke one page whose JSX held a `;`, fixed by hand)
- Workaround: the script, kept out of the repository.
- Suggested fix: ship the `withTitle()` codemod the reference describes, or correct the reference.

## F15: the template's not-found page blocks the app's
- When: 14:58 (turn ~121)
- Category: tooling
- What happened: `migrate` of the pages said "apps/web/src/app/not-found.tsx exists already; nothing written", so the project kept the template's "404 / Page not found" page instead of Umami's. The skill's step 3 says to delete the template's example pages and `layout.tsx`, not `not-found.tsx` or `error.tsx`.
- Cost: 1 turn, 2 minutes
- Workaround: Umami's not-found UI, wrapped in `notFound().render()` by hand.
- Suggested fix: list `not-found.tsx` and `error.tsx` among the template files to delete when the app has its own, or let `migrate` replace a file the template wrote.

## F16: public values must be literals in `conf/.env.yaml`
- When: 15:00 (turn ~126)
- Category: missing-feature
- What happened: Next.js inlined `env` of next.config at build time from the build's environment (`API_URL`, `BASE_PATH`, `CLOUD_MODE`, `CLOUD_URL`, `DEFAULT_LOCALE`, ...). `putnami.react.public` takes literal strings only: "a value that reads a variable (`${BASE_PATH}`) fails the build".
- Cost: 1 turn, 2 minutes
- Workaround: the default values (empty, and the app version), with a comment that a deployment setting them edits the file before the build.
- Suggested fix: allow a public value to come from the build's environment, as Next.js did.

## F17: `next-intl` is not in the plan
- When: 15:00 (turn ~127)
- Category: tooling
- What happened: 14 modules import `next-intl` (`useTranslations`, `NextIntlClientProvider`) and the Next.js app has `src/i18n/request.ts` for `next-intl/plugin`. The plan names neither, and `migrate` added `next-intl` to the project's dependencies as a plain package.
- Cost: 1 turn, 2 minutes
- Workaround: `use-intl`, the framework-free core of `next-intl` at the same version, with `IntlProvider` for `NextIntlClientProvider`; the hooks keep their names.
- Suggested fix: map `next-intl` to `use-intl` in the codemods, and its plugin to nothing.

## F18: Bun's client build resolves `punycode` to its Node polyfill
- When: 15:01 (turn ~129)
- Category: tooling
- What happened: `React build failed ... Browser polyfill for module "node:punycode" doesn't have a matching export named "toUnicode"` at `import { toUnicode } from 'punycode'`. The app depends on the npm `punycode` package, which webpack resolved; `migrate` did not add it to the project.
- Cost: 1 turn, 2 minutes
- Workaround: `import { toUnicode } from 'punycode/'`, the form the package documents for this case, and `putnami deps add punycode`.
- Suggested fix: prefer a dependency the project declares over a builtin of the same name in the client build, or flag the import.

## F19: ambient declarations are not copied
- When: 15:02 (turn ~131)
- Category: tooling
- What happened: the type-check failed on `window.umami` (11 errors) and module declarations: `src/declaration.d.ts` and `src/tracker/index.d.ts` declare them, and no import reaches a `.d.ts`, so `migrate` never copied them.
- Cost: 1 turn, 2 minutes
- Workaround: copied both by hand.
- Suggested fix: copy the `.d.ts` files the app's `tsconfig.json` includes with the first move.

## F20: `notFound()` in a page has no one-to-one counterpart
- When: 15:03 (turn ~133)
- Category: convention
- What happened: two Cloud-only pages call `notFound()` outside Cloud mode. Next.js rendered the root not-found UI in place of the website layout, with status 200 and the page's title. In Putnami a loader's 404 renders the not-found page with status 404, and the oracle pins the visible result and status.
- Cost: 2 turns, 4 minutes
- Workaround: the pages render the not-found UI themselves, and the website layout steps aside on their paths outside Cloud mode.
- Suggested fix: none needed in the framework; the mapping could mention that a page-level `notFound()` replaces the layouts up to the boundary's.

## F21: the files no entry reaches need a move of their own
- When: 15:10 (turn ~165)
- Category: tooling
- What happened: once every route and page had moved, 89 files of the app's `src/` were still only in the Next.js app: unit tests of modules that moved (`lib/session.test.ts`, `store/*.test.ts`, ...), the tracker and recorder sources the rollup builds read, the SVG sources of `build:icons`, the test setup, an ambient `types/react-zen.d.ts`. The plan lists such files by kind, but `migrate` carries each only when named, one at a time, and the build tooling around them (Prisma schema, `db/`, `public/`, rollup configs, `scripts/`, Dockerfile) has no entry at all.
- Cost: 4 turns, 8 minutes
- Workaround: `git mv` of those files and folders into `apps/web`, by a short script.
- Suggested fix: a `putnami next migrate --rest` (or the Finish step) that moves every file the app still holds that the project lacks, with the build files beside `package.json`.

## F22: no hook runs the app's own build steps before the Putnami build
- When: 15:12 (turn ~170)
- Category: missing-feature
- What happened: the Next.js `build` script ran `prisma generate`, the tracker and recorder rollup builds, the GeoIP download and the OpenAPI generation before `next build`. `putnami build` runs its own pipeline (generate, transpile, types, compile) and pre-build hooks only from extensions; a project has no place to declare a step of its own before it.
- Cost: 2 turns, 5 minutes (reading the build documentation)
- Workaround: `build:assets` in the project's `package.json` runs the same steps, and `build` runs `check:env build:assets check:db build:app`, where `build:app` is `putnami-build`.
- Suggested fix: a project-level pre-build step in `putnami.json`, cached on declared inputs and outputs.

## F23: the compiled executable's start check fails twice
- When: 15:14 (turn ~176)
- Category: error-message
- What happened: `putnami build --compile` failed its start check first on `TypeError: undefined is not a constructor (evaluating 'new ZodLazy(...)')`, a module evaluated out of order in Bun's bundle; the message names the fix (`compileSplitting`). Then on `APP_SECRET must be set`: the start check runs the serve entry without the runtime environment, and the app checks its secret at start, as Next.js did outside its build phase.
- Cost: 2 turns, 3 minutes
- Workaround: `"compileSplitting": true` in `apps/web/putnami.json`; the secret check skipped when `PUTNAMI_START_CHECK` is set.
- Suggested fix: both messages are good. The skill could mention `PUTNAMI_START_CHECK` beside the "runtime reads at load" rule.

## F24: `extensions remove @putnami/next` leaves the deleted app in the workspace
- When: 15:16 (turn ~180)
- Category: tooling
- What happened: after deleting `apps/umami`, `putnami extensions remove @putnami/next` removed the extension and its agent content but left `"includes": ["apps/umami", "apps/web"]` in `putnami.workspace.json`.
- Cost: 1 turn, 1 minute
- Workaround: removed the entry by hand.
- Suggested fix: drop the includes whose directory no longer exists, or say so.

## F25: the app's unit tests are moved but not adapted
- When: 15:18 (turn ~186)
- Category: tooling
- What happened: `putnami test` failed: tests still import `@/app/api/.../route` and call `GET` (the codemod renamed it `handleGET` in the route, and rewrote such imports in app code, but not in tests no entry moved); tests still `vi.mock('next/navigation')` while the code imports `@/lib/navigation`; a test of `next.config` used `next/experimental/testing/server`; the test of `/q/[slug]` stayed in `src/app/(collect)/` with a stale mock path; tests of a page and an error boundary rendered the default export, now a `page()`/`error()` builder.
- Cost: 4 turns, 8 minutes
- Workaround: imports and mocks rewritten, the `next.config` test turned into a test of the Putnami rewrite, the components exported by name for the tests.
- Suggested fix: apply the import and mock rewrites to the app's test files too, and move a route's test with its route.

## F26: parallel and intercepting routes have no counterpart
- When: 15:06 (turn ~150)
- Category: missing-feature
- What happened: the plan lists the `@modal` slot of the website layout, with `(.)sessions/[sessionId]` and `(.)replays/[sessionId]`, under "No counterpart": a client navigation from the sessions list opened the session in a modal over the list, and a full load opened the page.
- Cost: 1 turn, 2 minutes (decision)
- Workaround: accepted as a gap: a client navigation to a session or a replay renders its page. The session modal the app opens from the `session` query parameter is unchanged (and pinned by the oracle).
- Suggested fix: a documented pattern for a modal route (location state, or a layout that renders the target route's component over its outlet).
