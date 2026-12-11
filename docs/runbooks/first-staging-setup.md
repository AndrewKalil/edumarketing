# First staging setup (manual)

How the first staging environment was stood up by hand on 2026-12-10/11, before the CI workflows in `environments.md` took over. Use it to build a new environment or to repair this one.

Status: backend and the Sunland site are done and verified up to the build step. The admin steps are the same process but had not been deployed when this was written; check them off as you go.

Never put a token, password or key in this file, in a ticket or in chat. Secrets live in `backend/supabase/.env.staging` (gitignored) and in Cloudflare variables marked as Secret.

## 0. What you need
| Item | Where it comes from |
|---|---|
| Supabase project (ref, URL, publishable key) | Supabase dashboard. Staging ref: `qhmsqwzsmlnbtbuvxoev` |
| Supabase access token | Account settings, Access Tokens. Preset **Full access**. Delete it when the setup is done |
| DB password | Project settings, Database |
| GitHub repo with the code | Cloudflare builds from it |
| GitHub token with only `read:packages` | Needed to install the private `@kalortech/*` packages in Cloudflare builds |

Put these in `backend/supabase/.env.staging` (already in `.gitignore`):
```
SUPABASE_ACCESS_TOKEN=
SUPABASE_DB_PASSWORD=
PLATFORM_EMAIL=
PLATFORM_PASSWORD=
SCHOOL_ADMIN_EMAIL=
SCHOOL_ADMIN_PASSWORD=
RESEND_API_KEY=
EMAIL_FROM=
CONTACT_TO=
CF_DEPLOY_HOOK_URL=
```
Load it into the current PowerShell process (variables do not persist between commands):
```powershell
Get-Content backend\supabase\.env.staging | ForEach-Object { if ($_ -match '^\s*([A-Z_]+)=(.*)$') { Set-Item -Path "env:$($Matches[1])" -Value $Matches[2].Trim().Trim('"') } }
```

## 1. Use the project's own Supabase CLI
Run `backend\node_modules\.bin\supabase.cmd` (2.122.x), not a globally installed one. An older global CLI (2.78.1 via scoop) cannot parse `config.toml` (`orioledb_version`, `local_smtp`, `pgdelta` keys) and fails with "failed to parse config".

## 2. Link and push the schema
From `backend/`:
```powershell
.\node_modules\.bin\supabase.cmd link --project-ref <ref>
.\node_modules\.bin\supabase.cmd db push --dry-run     # read the list
.\node_modules\.bin\supabase.cmd db push --linked --yes
```
Run `link` with the token loaded, or it fails with a privileges error.

Hosted projects do not auto-grant table privileges to the API roles. Migration `20260101011600_hosted_table_grants.sql` grants `select` to `authenticated` and full access to `service_role`; without it the admin fails after sign-in with `permission denied for table school_members` (42501). It is applied by `db push` like any other migration.

## 3. Expose `public_api` to the REST API
`db push` does not carry the "exposed schemas" setting. Local `config.toml` exposes `public, public_api, graphql_public`; a new remote project exposes only `public, graphql_public`, so the site's reads fail. Set it with the Management API (a full `supabase config push` would also overwrite Auth settings):
```powershell
Invoke-RestMethod -Method Patch -Uri "https://api.supabase.com/v1/projects/<ref>/postgrest" `
  -Headers @{Authorization="Bearer $env:SUPABASE_ACCESS_TOKEN";"Content-Type"="application/json"} `
  -Body (@{db_schema="public,public_api,graphql_public"} | ConvertTo-Json)
```
Check with an anonymous read of `public_api.schools` (send header `Accept-Profile: public_api`).

## 4. Create the first users
The content seeds record `…0a1` (the dev platform user id) as `uploaded_by` on media rows, a foreign key to `auth.users`. So create the platform user with that fixed id through the Auth admin API (service-role key, fetched with the access token: `GET /v1/projects/<ref>/api-keys?reveal=true`):
- `00000000-0000-0000-0000-0000000000a1`: platform admin
- `00000000-0000-0000-0000-0000000000a2`: school admin

`POST https://<ref>.supabase.co/auth/v1/admin/users` with `{ id, email, password, email_confirm: true, user_metadata: { full_name } }`.

## 5. Seed
Never run `seed.dev.sql` on a hosted project: it creates `@dev.local` accounts with the password "password" plus two demo schools.

1. Run a trimmed staging seed (Sunland school, branding, profile, school year, the platform admin row, the school admin membership) with `supabase db query --linked -f <file>`.
2. Run the content seeds in the order of `backend/supabase/config.toml` `sql_paths`, skipping `seed.sql` and `seed.dev.sql`:
   terms, events, lunch, uniforms, people, announcements, admissions, athletics, academics, **teachers**, achievements, about, contact, crest, photos, documents.

**Order matters: `teachers.sql` must run after `academics.sql`.** It converts each "Teaches …" bio line into `person_courses` rows and then clears the bio. With no courses yet, it links nothing and still clears the text. Fixed in `config.toml` (commit `3bd13b2`). If it happens again, rerun `teachers.sql` with the first `insert into people` ending in `on conflict (id) do update set bio_md = excluded.bio_md` so the bios come back, then the links are created.

Verify with counts (staging 2026-12-11): 1 school, 52 media, 45 people, 64 events, 38 courses, 8 achievements, 171 person_courses over 38 teachers.

## 6. Upload Storage files
The SQL only creates the media rows. `backend/seed-assets/upload-seed-files.mjs` uploads the files but reads the local stack's URL and key. For a remote project, run the same upload loop with `API_URL=https://<ref>.supabase.co` and the service-role key, over the manifests in `seed-assets/*/*-files.json` (buckets `images` and `documents`). Staging 2026-12-11: 59 files. A public image should return 200 at `/storage/v1/object/public/images/<path>`.
Follow-up: give `upload-seed-files.mjs` a `--remote` option so this is not a copy.

## 7. Deploy Edge Functions and set secrets
```powershell
.\node_modules\.bin\supabase.cmd functions deploy --project-ref <ref> --use-api
.\node_modules\.bin\supabase.cmd secrets set ALLOWED_ORIGINS=<admin url> APP_URL=<admin url> CONTACT_IP_SALT=<random 64 hex> --project-ref <ref>
```
Generate the salt in PowerShell with `RandomNumberGenerator.Create().GetBytes()` into a 32-byte array and hex-encode it. (`[RandomNumberGenerator]::GetBytes` does not exist on Windows PowerShell 5.1; an empty salt sets the secret to the hash of an empty string.)
Then set `RESEND_API_KEY`, `EMAIL_FROM`, `CONTACT_TO` and `CF_DEPLOY_HOOK_URL` once they exist. Supabase injects `SUPABASE_URL` and the keys itself.
Note: the code reads `EMAIL_FROM`; the "Supabase function secrets" list in `environments.md` says `CONTACT_FROM`. Check which is right when touching it.

## 8. Cloudflare Pages
Use Pages, not the Workers wizard. The dashboard's "Create application" menu no longer shows Pages; open this link while logged in:
`https://dash.cloudflare.com/?to=/:account/pages/new/provider/github`
The Workers flow runs `wrangler deploy` and needs a `wrangler.jsonc`; the Sunland calendar feed is a Pages Function and would need rewriting.

Two projects, same repo, same production branch (while the work lives on `feat/sunland-site`; the GitHub `main` was far behind). They differ by root directory.

| | Sunland site | Admin |
|---|---|---|
| Project name | `sunland-site-staging` | `edumarketing-admin-staging` |
| Root directory | `apps/sites/sunland` | `apps/admin` |
| Output directory | `dist` | `dist` |
| `.npmrc` path in build command | `../../../.npmrc` | `../../.npmrc` |

**Build command** (single line; the Sunland variant is shown, change the second path for the admin):
```
echo "NPM_TOKEN length: ${#NPM_TOKEN}"; printf '@kalortech:registry=https://npm.pkg.github.com\n//npm.pkg.github.com/:_authToken=%s\n' "$NPM_TOKEN" > ~/.npmrc; printf '@kalortech:registry=https://npm.pkg.github.com\n//npm.pkg.github.com/:_authToken=%s\n' "$NPM_TOKEN" > ../../../.npmrc; pnpm install --frozen-lockfile && pnpm build
```
Why: the repo depends on private `@kalortech/*` packages on GitHub's registry. Cloudflare has no token, so the automatic `pnpm install` fails with `ERR_PNPM_FETCH_401 … No authorization header`. `SKIP_DEPENDENCY_INSTALL=1` turns the automatic install off so the command above installs after writing the npmrc. The first line prints the token length (never the value): 0 means the variable is not reaching the build.

**Variables** (Production and Preview):

| Variable | Sunland site | Admin |
|---|---|---|
| `NODE_VERSION` | `22` | `22` |
| `SKIP_DEPENDENCY_INSTALL` | `1` | `1` |
| `NPM_TOKEN` | GitHub token, `read:packages`, type **Secret** | same |
| `VITE_SUPABASE_URL` | `https://<ref>.supabase.co` | same |
| `VITE_SUPABASE_ANON_KEY` | publishable key | same |
| `VITE_SITE_URL` | the site's `*.pages.dev` URL | n/a |
| `VITE_FUNCTIONS_URL` | n/a | `https://<ref>.supabase.co/functions/v1` |
| `VITE_WEB_URL` | n/a | the site's URL |
| `VITE_APP_URL` | n/a | the admin's URL |

Gotchas seen:
- **A truncated `VITE_SUPABASE_ANON_KEY` makes the Sunland prerender fail** with `Invalid API key` after everything else passes. The publishable key starts with `sb_publishable_` and has 46 characters. Re-paste the whole string, on the Production environment.
- The `VITE_*_URL` values are only for calendar links and the admin's "view site" link. The build does not need them.
- A token shown in a screenshot or chat is exposed: revoke it and make a new one.
- The Sunland build prerenders pages by reading Supabase, so the Supabase variables must exist before its first build.

## 9. After the first deploy
1. Copy the real `*.pages.dev` URLs. Fix the `VITE_*_URL` variables and redeploy if they differ.
2. Add the school's hostname to `school_domains` (the staging seed adds none).
3. Set the Supabase Auth site URL and redirect URLs to the admin URL.
4. Update `ALLOWED_ORIGINS` and `APP_URL` (step 7) to the admin URL.
5. Create the Sunland deploy hook (Pages project, Settings, Builds, Deploy hooks) and store it as `CF_DEPLOY_HOOK_URL` for `trigger-rebuild`.
6. Delete the Supabase access token from the dashboard. Rotate the DB password if it was ever shared.

## 10. Local use of staging
Each app has a gitignored `.env.staging` (project URL and publishable key). Run with `vite --mode staging`; the `dev` scripts do not pass a mode and use `.env.local`.

## Related
`environments.md` (CI secrets and variables), `promotion.md`, `backend/tickets/27-ci-and-environments`.
