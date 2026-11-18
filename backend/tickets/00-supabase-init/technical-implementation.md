# Ticket 00 — Technical implementation

## 1. Init

```bash
cd backend
pnpm dlx supabase init        # answer "no" to VS Code / IntelliJ settings
```

## 2. `backend/package.json`

```json
{
  "name": "@edumarketing/backend",
  "private": true,
  "version": "0.0.0",
  "exports": {
    "./types": "./types/database.types.ts"
  },
  "scripts": {
    "db:start": "supabase start",
    "db:stop": "supabase stop",
    "db:reset": "supabase db reset",
    "db:test": "supabase test db",
    "db:lint": "supabase db lint --level warning",
    "db:types": "supabase gen types typescript --local --schema public,public_api > types/database.types.ts",
    "db:diff": "supabase db diff",
    "functions:serve": "supabase functions serve --env-file ./supabase/.env.local"
  },
  "devDependencies": {
    "supabase": "^2.0.0"
  }
}
```

## 3. `config.toml` changes

```toml
project_id = "edumarketing"

[api]
schemas = ["public", "public_api", "graphql_public"]
extra_search_path = ["public", "extensions"]

[db.seed]
enabled = true
sql_paths = ["./seed.sql"]

[auth]
enable_signup = false          # no public sign-up: staff are invited (ticket 23)
site_url = "http://localhost:5174"
additional_redirect_urls = ["http://localhost:5174/**"]

[auth.email]
enable_confirmations = true
double_confirm_changes = true

[storage]
file_size_limit = "10MiB"
```

## 4. Root scripts (`package.json`)

```json
"scripts": {
  "db:start": "pnpm --filter @edumarketing/backend db:start",
  "db:stop": "pnpm --filter @edumarketing/backend db:stop",
  "db:reset": "pnpm --filter @edumarketing/backend db:reset",
  "db:test": "pnpm --filter @edumarketing/backend db:test",
  "db:types": "pnpm --filter @edumarketing/backend db:types"
}
```

## 5. Verification
```bash
pnpm install && pnpm db:start     # prints API URL, anon key, Studio URL, Inbucket URL
pnpm db:reset                     # no migrations yet; must succeed
```

## 6. First migration (found during implementation)
PostgREST refuses to boot when `[api].schemas` lists a schema that does not exist, so `public_api` must be created now.
`backend/supabase/migrations/20260101000000_public_api_schema.sql`:
```sql
create schema if not exists public_api;
grant usage on schema public_api to anon, authenticated;
```
Ticket 19 uses `create schema if not exists` and adds the views/RPCs.

## 7. Local ports (found during implementation)
Default ports clash when another Supabase project runs on the machine. This repo shifts `config.toml` ports by +100 (api 54421, db 54422, studio 54423, inbucket 54424, analytics 54427, pooler 54429, shadow 54420, inspector 8183). `.env.example` uses 54421.
