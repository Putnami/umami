#!/usr/bin/env bash
# Runs the oracle (tests/api and tests/e2e) against two already-running app servers:
# the API suite on $API_URL (default http://localhost:3100) and the browser suite on
# $E2E_URL (default http://localhost:3200). The two servers must use separate
# databases: the browser suite replaces the admin password the API suite logs in with.
set -uo pipefail
cd "$(dirname "$0")/.."
API_URL=${API_URL:-http://localhost:3100}
E2E_URL=${E2E_URL:-http://localhost:3200}

PLAYWRIGHT_BASE_URL=$API_URL pnpm exec playwright test -c playwright.api.config.ts "$@"
api=$?
PLAYWRIGHT_BASE_URL=$E2E_URL PLAYWRIGHT_SKIP_WEB_SERVER=1 pnpm exec playwright test --trace off --reporter=list "$@"
e2e=$?
echo "oracle: api=$api e2e=$e2e"
exit $((api || e2e))
