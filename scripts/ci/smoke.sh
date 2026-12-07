#!/usr/bin/env bash
# Usage: smoke.sh <functions-url> <web-url> <admin-url>
# Fails unless the health function reports ok and both apps answer 200.
set -euo pipefail

FUNCTIONS_URL="${1:?functions url}"
WEB_URL="${2:?web url}"
ADMIN_URL="${3:?admin url}"
ATTEMPTS=5
DELAY_SECONDS=10

retry() {
  local attempt=1
  until "$@"; do
    if [ "$attempt" -ge "$ATTEMPTS" ]; then return 1; fi
    attempt=$((attempt + 1))
    sleep "$DELAY_SECONDS"
  done
}

check_health() {
  curl -fsS "$FUNCTIONS_URL/health" | grep -q '"ok":true'
}

check_status() {
  curl -fsS -o /dev/null "$1"
}

retry check_health || { echo "health check failed: $FUNCTIONS_URL/health"; exit 1; }
retry check_status "$WEB_URL" || { echo "site not reachable: $WEB_URL"; exit 1; }
retry check_status "$ADMIN_URL" || { echo "admin not reachable: $ADMIN_URL"; exit 1; }
echo "Smoke OK"
