# Ticket 27 — Technical implementation

## `ci.yml` (jobs)
```yaml
name: ci
on: { pull_request: {}, push: { branches: [main] } }
jobs:
  static:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: pnpm }
      - run: pnpm install --frozen-lockfile
      - run: pnpm -r typecheck
      - run: pnpm -r lint -- --max-warnings=0
      - run: pnpm -r test
      - run: bash scripts/ci/check-migrations-immutable.sh
  database:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: supabase/setup-cli@v1
      - run: supabase start -x studio,imgproxy,vector     # fewer containers = faster
        working-directory: backend
      - run: supabase db reset
        working-directory: backend
      - run: supabase db lint --level warning --fail-on warning
        working-directory: backend
      - run: supabase test db
        working-directory: backend
      - run: bash scripts/ci/check-types-drift.sh        # regenerate types, `git diff --exit-code`
  functions:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: denoland/setup-deno@v2
      - run: deno test --allow-env --allow-net=none backend/supabase/functions
  e2e:
    needs: [database]
    runs-on: ubuntu-latest
    steps:
      # start supabase, db reset (seed incl. dev users), build both apps, run Playwright with axe
      - run: pnpm exec playwright test
```
Playwright config lives at the repo root (`e2e/`) and is owned by this ticket's CI wiring; the tests themselves are written alongside the features (admin tickets 08–13, web ticket 15).

## `scripts/ci/check-migrations-immutable.sh`
```bash
#!/usr/bin/env bash
set -euo pipefail
base=$(git merge-base origin/main HEAD)
changed=$(git diff --name-status "$base" HEAD -- backend/supabase/migrations | grep -E '^(M|D|R)' || true)
if [ -n "$changed" ]; then
  echo "Merged migrations must not be modified or removed. Add a new migration instead:"; echo "$changed"; exit 1
fi
```
Also reject a new migration whose number is not greater than every existing number.

## `deploy-staging.yml`
```yaml
on: { push: { branches: [main] } }
jobs:
  staging:
    runs-on: ubuntu-latest
    environment: staging
    steps:
      - uses: actions/checkout@v4
      - uses: supabase/setup-cli@v1
      - run: supabase link --project-ref ${{ secrets.STAGING_PROJECT_REF }}
        working-directory: backend
        env: { SUPABASE_ACCESS_TOKEN: ${{ secrets.SUPABASE_ACCESS_TOKEN }}, SUPABASE_DB_PASSWORD: ${{ secrets.STAGING_DB_PASSWORD }} }
      - run: supabase db push
        working-directory: backend
      - run: supabase functions deploy
        working-directory: backend
      # deploy web + admin: Cloudflare Pages git integration builds on push; here, run smoke tests against the staging URL
      - run: pnpm exec playwright test --project=smoke
        env: { BASE_URL_WEB: ${{ vars.STAGING_WEB_URL }}, BASE_URL_ADMIN: ${{ vars.STAGING_ADMIN_URL }} }
```

## `promote-production.yml`
```yaml
on: { workflow_dispatch: { inputs: { ref: { description: 'Commit SHA that passed staging', required: true } } } }
jobs:
  plan:
    runs-on: ubuntu-latest
    environment: production-plan
    steps:
      - uses: actions/checkout@v4
        with: { ref: ${{ inputs.ref }} }
      - run: supabase link --project-ref ${{ secrets.PROD_PROJECT_REF }}
      - run: supabase db push --dry-run | tee plan.txt     # shows the migrations that WILL be applied
      - uses: actions/upload-artifact@v4
        with: { name: db-plan, path: backend/plan.txt }
  apply:
    needs: plan
    runs-on: ubuntu-latest
    environment: production           # required reviewer = the owner: this is the manual approval
    steps:
      - run: pnpm run backup:before-promotion       # on-demand dump (ticket 28) BEFORE changing prod
      - run: supabase db push && supabase functions deploy
      - run: pnpm exec playwright test --project=smoke
```
The approval gate is a GitHub **environment with required reviewers**; the plan artifact is what the reviewer reads.

## Secrets and variables (document in `docs/runbooks/environments.md`)
| Where | Name |
|---|---|
| GitHub secret | `SUPABASE_ACCESS_TOKEN`, `STAGING_PROJECT_REF`, `STAGING_DB_PASSWORD`, `PROD_PROJECT_REF`, `PROD_DB_PASSWORD` |
| GitHub variable | `STAGING_WEB_URL`, `STAGING_ADMIN_URL`, `PROD_WEB_URL`, `PROD_ADMIN_URL` |
| Supabase function secrets (per project) | `RESEND_API_KEY`, `CONTACT_FROM`, `CONTACT_TO`, `CONTACT_IP_SALT`, `ALLOWED_ORIGINS`, `CF_DEPLOY_HOOK_URL`, `APP_URL` |
| Supabase auth settings (per project) | custom SMTP, `otp_expiry = 86400`, redirect URLs, sign-ups disabled |
| Cloudflare Pages (per project) | `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_SCHOOL_SLUG`, `VITE_SITE_URL` |
The service-role key appears only in Supabase function environment and GitHub secrets, never in any `VITE_` variable. A CI grep fails the build if `service_role` appears under `apps/`.

## `docs/runbooks/promotion.md` (checklist)
1. Staging green on the exact SHA
2. Read the `db push --dry-run` plan; confirm only expected migrations
3. Approve the `production` environment
4. Watch the smoke tests; spot-check the public site and a draft publish by a school admin
5. If it fails: restore from the pre-promotion dump (ticket 28 runbook); migrations are forward-only, so rollback means a new corrective migration or a restore

## Tests of the pipeline itself
- A PR that edits an old migration fails `check-migrations-immutable.sh`
- A PR that changes a table without regenerating types fails `check-types-drift.sh`
- A PR with a TypeScript error or a lint warning fails `static`
- A PR that breaks an RLS policy fails `database` (pgTAP)
