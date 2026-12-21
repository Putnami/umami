#!/usr/bin/env bash
# Runs the migration oracle (tests/api and tests/e2e, unchanged) against a production server.
#
# The API suite lives in apps/umami/tests/api, the browser suite in e2e/ at the root.
#
# Usage: [SERVER_DIR=<dir, default apps/umami>] SERVER_CMD='<command that serves the built app on $PORT>' migration/oracle.sh [api|e2e|all]
#
# Each suite gets its own freshly created PostgreSQL database and server, because the e2e
# suite replaces the admin password that the API suite logs in with.
# Requirements: a PostgreSQL server on localhost:5432 with a superuser umami/umami (see
# migration/REPORT.md), the app built, and the variables of .env (APP_SECRET, ...).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
APP="$ROOT/apps/umami"
cd "$ROOT"
export PATH="$ROOT/node_modules/.bin:$APP/node_modules/.bin:$PATH"
set -a; [ -f "$APP/.env" ] && . "$APP/.env"; set +a
: "${SERVER_CMD:?set SERVER_CMD to the command that serves the app on \$PORT}"
SUITES="${1:-all}"
PSQL="psql postgresql://umami:umami@localhost:5432/postgres -q -v ON_ERROR_STOP=1"
export PGOPTIONS="-c client_min_messages=warning"
LOG_DIR="${ORACLE_LOG_DIR:-${TMPDIR:-/tmp}/umami-oracle}"
mkdir -p "$LOG_DIR"
status=0

start_server() { # <db> <port>
  $PSQL -c "DROP DATABASE IF EXISTS $1 WITH (FORCE)" -c "CREATE DATABASE $1"
  export DATABASE_URL="postgresql://umami:umami@localhost:5432/$1" PORT="$2"
  (cd "$APP" && node scripts/check-db.js) > "$LOG_DIR/$1-db.log" 2>&1
  (cd "${SERVER_DIR:-$APP}" && exec bash -c "$SERVER_CMD") > "$LOG_DIR/$1-server.log" 2>&1 &
  SERVER_PID=$!
  for _ in $(seq 1 120); do
    curl -fsS "http://localhost:$2/api/heartbeat" > /dev/null 2>&1 && return 0
    sleep 1
  done
  echo "server did not start on port $2" >&2
  return 1
}

stop_server() {
  pkill -P "$SERVER_PID" 2> /dev/null || true
  fuser -k "$PORT/tcp" "$((PORT + 1000))/tcp" > /dev/null 2>&1 || true
  kill "$SERVER_PID" 2> /dev/null || true
  wait "$SERVER_PID" 2> /dev/null || true
}

if [ "$SUITES" = all ] || [ "$SUITES" = api ]; then
  start_server umami_oracle_api 3100
  rm -rf "$APP/tests/api/.runtime/localhost-3100"
  UMAMI_TEST_PORT=3100 playwright test -c "$APP/playwright.api.config.ts" --trace off \
    2>&1 | tee "$LOG_DIR/api.log" | grep -E '^\s+[0-9]+ (passed|failed|skipped|flaky|did not run)' || true
  grep -qE '^\s+[0-9]+ failed' "$LOG_DIR/api.log" && status=1
  stop_server
fi

if [ "$SUITES" = all ] || [ "$SUITES" = e2e ]; then
  start_server umami_oracle_e2e 3200
  PW_CHROMIUM_PATH="${PW_CHROMIUM_PATH:-/opt/pw-browsers/chromium}" PORT=3200 PLAYWRIGHT_SKIP_WEB_SERVER=1 \
    playwright test -c migration/playwright.e2e.config.ts --trace off --reporter=list \
    2>&1 | tee "$LOG_DIR/e2e.log" | grep -E '^\s+[0-9]+ (passed|failed|skipped|flaky|did not run)' || true
  grep -qE '^\s+[0-9]+ failed' "$LOG_DIR/e2e.log" && status=1
  stop_server
fi

exit $status
