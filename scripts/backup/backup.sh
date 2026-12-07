#!/usr/bin/env bash
# Dumps roles, schema and data, encrypts each with age, and removes the plaintext.
# Env: SUPABASE_DB_URL, AGE_PUBLIC_KEY. Set BACKUP_DRY_RUN=1 to encrypt placeholder files instead of dumping.
set -euo pipefail

: "${AGE_PUBLIC_KEY:?AGE_PUBLIC_KEY is required}"
if [ "${BACKUP_DRY_RUN:-0}" != "1" ]; then
  : "${SUPABASE_DB_URL:?SUPABASE_DB_URL is required}"
fi

mkdir -p backup
ts=$(date -u +%Y%m%dT%H%M%SZ)

if [ "${BACKUP_DRY_RUN:-0}" = "1" ]; then
  for kind in roles schema data; do echo "-- dry run $kind" > "backup/$kind-$ts.sql"; done
else
  supabase db dump --db-url "$SUPABASE_DB_URL" --role-only -f "backup/roles-$ts.sql"
  supabase db dump --db-url "$SUPABASE_DB_URL" -f "backup/schema-$ts.sql"
  supabase db dump --db-url "$SUPABASE_DB_URL" --data-only --use-copy -f "backup/data-$ts.sql"
fi

for file in backup/*-"$ts".sql; do
  age -r "$AGE_PUBLIC_KEY" -o "$file.age" "$file"
  rm "$file"
done

if compgen -G "backup/*.sql" > /dev/null; then
  echo "Plaintext dump left in backup/. Refusing to continue." >&2
  exit 1
fi
