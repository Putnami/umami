#!/usr/bin/env bash
# Runs the oracle against two running servers that share no database:
#   API_URL  serves the API suite (tests/api), which needs the default admin password;
#   E2E_URL  serves the browser suite (tests/e2e, including the oracle-*.spec.ts files),
#            which replaces the admin password on first run.
# Usage: API_URL=http://localhost:3100 E2E_URL=http://localhost:3200 migration/run-oracle.sh
set -u
API_URL=${API_URL:-http://localhost:3100}
E2E_URL=${E2E_URL:-http://localhost:3200}
status=0
PLAYWRIGHT_BASE_URL=$API_URL pnpm exec playwright test -c playwright.api.config.ts || status=1
PLAYWRIGHT_BASE_URL=$E2E_URL PLAYWRIGHT_SKIP_WEB_SERVER=1 pnpm exec playwright test --trace off --reporter=list || status=1
exit $status
