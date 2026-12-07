#!/usr/bin/env bash
# Restores the newest decrypted-on-the-fly dump into a scratch database and compares row counts.
# Usage: bash scripts/backup/restore-drill.sh <backup-dir> <age-private-key-file> <scratch-db-url> <source-db-url>
# The scratch database must be empty. Records last_restore_drill when SUPABASE_URL and SERVICE_ROLE_KEY are set.
set -euo pipefail

dir="${1:?backup dir}"; key="${2:?age private key file}"; scratch="${3:?scratch db url}"; source_url="${4:?source db url}"

latest() { ls -1 "$dir"/"$1"-*.sql.age | sort | tail -n 1; }

status=fail
trap 'if [ -n "${SUPABASE_URL:-}" ]; then node scripts/backup/record-status.ts last_restore_drill "$status" || true; fi' EXIT

for kind in roles schema data; do
  age -d -i "$key" "$(latest "$kind")" | psql "$scratch" -v ON_ERROR_STOP=1 -q > /dev/null
done

node scripts/backup/verify-counts.ts "$source_url" "$scratch"
status=ok
echo "Restore drill passed. Record the date in docs/runbooks/restore.md and open 5 random Storage files by hand."
