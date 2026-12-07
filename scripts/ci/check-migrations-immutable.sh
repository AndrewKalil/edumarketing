#!/usr/bin/env bash
# Merged migrations are never edited or removed, and new ones sort after every existing one.
set -euo pipefail

MIGRATIONS_DIR="backend/supabase/migrations"
BASE_REF="${BASE_REF:-origin/main}"

base=$(git merge-base "$BASE_REF" HEAD)

changed=$(git diff --name-status "$base" HEAD -- "$MIGRATIONS_DIR" | grep -E '^(M|D|R)' || true)
if [ -n "$changed" ]; then
  echo "Merged migrations must not be modified or removed. Add a new migration instead:"
  echo "$changed"
  exit 1
fi

latest_on_base=$(git ls-tree --name-only "$base" "$MIGRATIONS_DIR/" | sed -E 's#.*/([0-9]+)_.*#\1#' | sort | tail -n 1)
added=$(git diff --name-only --diff-filter=A "$base" HEAD -- "$MIGRATIONS_DIR" | sed -E 's#.*/([0-9]+)_.*#\1#')
for number in $added; do
  if [ -n "$latest_on_base" ] && [ "$number" -le "$latest_on_base" ]; then
    echo "New migration $number must be numbered after the latest merged migration $latest_on_base."
    exit 1
  fi
done
echo "Migrations OK"
