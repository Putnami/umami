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
- When: 14:27 (turn ~45)
- Category: tooling
- What happened: `putnami init --from next` moved the app to `apps/umami` and wrote a root `package.json` for the suites it kept at the root, without the app's `"type": "module"`. The API suite's config then failed to load: `SyntaxError: Cannot use 'import.meta' outside a module` (tests/api/paths.ts). The browser suite still ran.
- Cost: 2 turns, 3 minutes
- Workaround: add `"type": "module"` to the root package.json.
- Suggested fix: carry `type` over to the root manifest when the suite files the adoption keeps at the root are ES modules.

## F6: the adoption reports path rewrites it did not make
- When: 14:29 (turn ~48)
- Category: tooling
- What happened: the adoption said "these files of the app name a folder of a workspace package that stays at the root, which they now reach as ../../: apps/umami/package.json, apps/umami/scripts/generate-api-client.ts", but neither file changed: `build:packages` still filtered `./packages/**` (so it built nothing) and the API client generator wrote a stray `apps/umami/packages/api-client/src/generated/` during `putnami build`. Once pointed at the root, the generator's `biome format` crashed ("Biome encountered an unexpected error"), since `biome.json` moved with the app and Biome ran from the app on files outside it.
- Cost: 4 turns, 6 minutes
- Workaround: `../../packages` in both places, and Biome run from the repository root with `--config-path` of the app's `biome.json`.
- Suggested fix: make the rewrite the message announces, or word the message as a list of files to edit by hand.

## F7: `putnami build,test,lint` fails on the app's own lint
- When: 14:24 (turn ~40)
- Category: convention
- What happened: the skill's step 1 says `putnami build,test,lint` "must pass before anything else moves". It fails on `biome lint .` (9 errors), which fails the same way on the starting commit: a pre-existing state of the app, not caused by the adoption. `putnami test` and `putnami build` pass.
- Cost: 2 turns, 4 minutes
- Workaround: checked the starting commit, went on with build and test green, lint red as before.
- Suggested fix: the skill could say to compare with the starting commit when a step fails, rather than require green.

## F8: the Next.js standalone output moves after the adoption
- When: 14:25 (turn ~42)
- Category: tooling
- What happened: with the workspace root above the app, `next build` traces from the repository root and writes `.next/standalone/apps/umami/server.js` instead of `.next/standalone/server.js`; the `Dockerfile` (moved with the app) copies the old layout. The adoption does not mention it.
- Cost: 1 turn, 2 minutes (local start script adjusted; the Dockerfile is left to the Finish step)
- Workaround: start the server from the new path.
- Suggested fix: list the deployment files that name `.next/standalone` among the files to check after the move.
