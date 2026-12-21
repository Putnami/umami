#!/usr/bin/env bash
# Serves the Putnami app (production executable) on $PORT. While routes move, it also starts the
# Next.js app on $PORT+1000 and forwards to it what the Putnami app does not serve
# (NEXT_BRIDGE_URL); set NO_NEXT_BRIDGE=1 once the Next.js app is gone.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
if [ -z "${NO_NEXT_BRIDGE:-}" ]; then
  NEXT_PORT=$((PORT + 1000))
  (cd "$ROOT/apps/umami" && exec "$ROOT/apps/umami/node_modules/.bin/next" start -p "$NEXT_PORT") &
  export NEXT_BRIDGE_URL="http://localhost:$NEXT_PORT"
  for _ in $(seq 1 60); do curl -fsS "$NEXT_BRIDGE_URL/login" > /dev/null 2>&1 && break; sleep 1; done
fi
cd "$ROOT/apps/web"
NODE_ENV=production exec "$ROOT/.putnami/out/apps/web/~build/compile/serve.bundled-linux-x64"
