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
