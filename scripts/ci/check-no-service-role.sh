#!/usr/bin/env bash
# The service-role key exists only in Edge Functions and GitHub secrets, never under apps/.
set -euo pipefail

matches=$(grep -rniE "service_role" apps \
  --include='*.ts' --include='*.tsx' --include='*.js' --include='*.jsx' --include='*.json' --include='*.html' --include='*.scss' \
  --exclude-dir=node_modules --exclude-dir=dist --exclude-dir=dist-server --exclude-dir=tickets || true)
if [ -n "$matches" ]; then
  echo "service_role must not appear under apps/:"
  echo "$matches"
  exit 1
fi
echo "No service_role under apps/"
