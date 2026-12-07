#!/usr/bin/env bash
# Regenerates database types from the running local stack and fails if they differ from the committed file.
set -euo pipefail

TYPES_FILE="backend/types/database.types.ts"

pnpm db:types
if ! git diff --exit-code -- "$TYPES_FILE"; then
  echo "$TYPES_FILE is out of date. Run pnpm db:types and commit the result."
  exit 1
fi
echo "Types OK"
