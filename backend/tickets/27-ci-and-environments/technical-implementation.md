# Ticket 27 — Technical implementation

Tests are paused (`CLAUDE.md`). No `pnpm -r test`, `supabase test db`, `deno test` or Playwright jobs yet; add them to `ci.yml` and the smoke step when tests resume.

## `ci.yml`
Triggers: `pull_request`, and `push` to `main`. Jobs:
- `static` (checkout with `fetch-depth: 0`, pnpm, Node 22, `pnpm install --frozen-lockfile`):
  `pnpm -r typecheck`, `pnpm -r lint`, `pnpm check:draft-constants`, `bash scripts/ci/check-migrations-immutable.sh`, `bash scripts/ci/check-no-service-role.sh`.
  (Each package's `lint` script already passes `--max-warnings=0`.)
- `database` (supabase CLI, pnpm): `supabase start -x studio,imgproxy,vector`, `supabase db reset`, `supabase db lint --level warning --fail-on error`, `bash scripts/ci/check-types-drift.sh`.
  `db lint` fails on errors only: merged migrations already carry plpgsql warnings (unused parameters, text-to-array casts) and cannot be edited. Tighten to `warning` once a cleanup migration lands.
  All run with `working-directory: backend` except the drift script.

## Scripts (`scripts/ci/`)
- `check-migrations-immutable.sh`: diff against `merge-base origin/main HEAD`; fail on any `M`/`D`/`R` under `backend/supabase/migrations`; fail when a new file's 14-digit prefix is not greater than every prefix on the base.
- `check-types-drift.sh`: `pnpm db:types`, then `git diff --exit-code backend/types/database.types.ts`.
- `check-no-service-role.sh`: fail if `service_role` or `SERVICE_ROLE` appears under `apps/` source (ignores `node_modules`, `dist`, `tickets`).
- `smoke.sh <functions-url> <web-url> <admin-url>`: `GET <functions-url>/health` must return `"ok":true`; both app URLs must return 200. Retries 5 times, 10 s apart (Pages deploys finish after the push).

## `deploy-staging.yml`
On push to `main`, `environment: staging`: link project, `supabase db push`, `supabase functions deploy`, then `smoke.sh` against `https://${STAGING_PROJECT_REF}.supabase.co/functions/v1`, `vars.STAGING_WEB_URL`, `vars.STAGING_ADMIN_URL`. Cloudflare Pages builds the two apps through its own git integration.

## `promote-production.yml`
`workflow_dispatch` with input `ref` (a SHA that passed staging).
- `plan` job (`environment: production-plan`): link prod, `supabase db push --dry-run | tee plan.txt`, upload `plan.txt` as artifact `db-plan`.
- `apply` job (`needs: plan`, `environment: production`, required reviewer = owner = the approval gate): `pnpm run backup:before-promotion` (added by row 10, ticket 28; until then this step fails and nothing is applied, which is the safe outcome), `supabase db push`, `supabase functions deploy`, `smoke.sh` against prod URLs.

## Secrets and variables
Documented in `docs/runbooks/environments.md`:
| Where | Name |
|---|---|
| GitHub secret | `SUPABASE_ACCESS_TOKEN`, `STAGING_PROJECT_REF`, `STAGING_DB_PASSWORD`, `PROD_PROJECT_REF`, `PROD_DB_PASSWORD` |
| GitHub variable | `STAGING_WEB_URL`, `STAGING_ADMIN_URL`, `PROD_WEB_URL`, `PROD_ADMIN_URL` |
| Supabase function secrets (per project) | `RESEND_API_KEY`, `CONTACT_FROM`, `CONTACT_TO`, `CONTACT_IP_SALT`, `ALLOWED_ORIGINS`, `CF_DEPLOY_HOOK_URL`, `APP_URL` |
| Supabase auth settings (per project) | custom SMTP, `otp_expiry = 86400`, redirect URLs, sign-ups disabled |
| Cloudflare Pages, admin | `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_FUNCTIONS_URL`, `VITE_WEB_URL`, `VITE_APP_URL` |
| Cloudflare Pages, site | `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_SITE_URL` |
The service-role key lives only in Supabase function environment and GitHub secrets, never in a `VITE_` variable.

## `docs/runbooks/promotion.md`
1. Staging green on the exact SHA
2. Read the `db push --dry-run` plan; confirm only expected migrations
3. Approve the `production` environment
4. Watch the smoke step; spot-check the public site and a draft publish by a school admin
5. On failure: restore from the pre-promotion dump (ticket 28 runbook). Migrations are forward-only, so rollback means a corrective migration or a restore.

## Checking the pipeline
Scripts run locally against the local stack. Workflows cannot run without a GitHub remote (none exists yet), so their QA items stay open until the repo is pushed.
