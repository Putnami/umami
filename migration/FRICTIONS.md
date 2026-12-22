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
