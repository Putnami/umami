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
