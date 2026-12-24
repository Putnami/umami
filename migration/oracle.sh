#!/usr/bin/env bash
# Runs the oracle (tests/api and tests/e2e) against a server already listening
# on BASE_URL (default http://localhost:3100). The database is reset and
# migrated before each suite, because the e2e setup changes the admin password.
set -u
BASE_URL=${BASE_URL:-http://localhost:3100}
DB=${DATABASE_URL:-postgresql://umami:umami@localhost:5432/umami}
ROOT=$(cd "$(dirname "$0")/.." && pwd)
OUT=${OUT:-$ROOT/migration/.oracle}
mkdir -p "$OUT"

# The Prisma schema lives where the app lives: the root before the adoption,
# then apps/umami, then apps/web.
PRISMA_DIR=$ROOT
for dir in "$ROOT/apps/web" "$ROOT/apps/umami"; do
  if [ -f "$dir/prisma/schema.prisma" ]; then PRISMA_DIR=$dir; break; fi
done

reset_db() {
  PGOPTIONS=--client-min-messages=warning psql "$DB" -q -c 'drop schema public cascade; create schema public;' >/dev/null
  (cd "$PRISMA_DIR" && DATABASE_URL=$DB pnpm exec prisma migrate deploy >/dev/null 2>&1) || echo 'prisma migrate deploy failed' >&2
}

status=0
if [ "${SUITE:-all}" != e2e ]; then
  reset_db
  rm -rf "$ROOT/tests/api/.runtime"
  (cd "$ROOT" && PLAYWRIGHT_BASE_URL=$BASE_URL pnpm exec playwright test -c playwright.api.config.ts) >"$OUT/api.log" 2>&1 || status=1
  grep -E '^\s+[0-9]+ (passed|failed|skipped|flaky|did not run)|API coverage' "$OUT/api.log"
fi
if [ "${SUITE:-all}" != api ]; then
  reset_db
  (cd "$ROOT" && PLAYWRIGHT_SKIP_WEB_SERVER=1 PLAYWRIGHT_BASE_URL=$BASE_URL pnpm exec playwright test --trace off --reporter=list) >"$OUT/e2e.log" 2>&1 || status=1
  grep -E '^\s+[0-9]+ (passed|failed|skipped|flaky|did not run)' "$OUT/e2e.log"
fi
exit $status
