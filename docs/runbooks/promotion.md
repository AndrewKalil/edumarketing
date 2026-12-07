# Promote to production

Run `promote-production` (Actions, manual) with the commit SHA that passed staging.

1. Staging is green on the exact SHA (`deploy-staging` run and its smoke step).
2. The `plan` job uploads `db-plan`. Read it. Confirm only the expected migrations are listed.
3. Approve the `production` environment. Nothing changes in production before this.
4. The `apply` job takes a backup (`pnpm run backup:before-promotion`, ticket 28), pushes migrations, deploys functions and runs the smoke step.
5. Spot-check the public site and one draft publish by a school admin.
6. On failure: restore from the pre-promotion dump (restore runbook, ticket 28). Migrations are forward-only, so rollback means a corrective migration or a restore.

Until ticket 28 adds the backup script, step 4 fails before any change. That is intended.
