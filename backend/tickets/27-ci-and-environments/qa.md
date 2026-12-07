# Ticket 27 — QA checklist

- [ ] A PR with a clean change shows both CI jobs (`static`, `database`) green
- [x] Editing a merged migration fails `check-migrations-immutable`
- [x] A new migration numbered below an existing one fails `check-migrations-immutable`
- [x] Changing a column without regenerating types fails `check-types-drift`
- [x] Unchanged schema passes `check-types-drift`
- [ ] A lint warning fails the `static` job
- [ ] Merge to `main` applies migrations to staging and deploys functions
- [ ] The staging smoke step runs against the staging URLs
- [x] `smoke.sh` fails when `health` is unreachable
- [ ] `promote-production` shows the dry-run plan artifact before asking for approval
- [ ] Production cannot be changed without the reviewer approving the `production` environment
- [ ] A backup is taken before the production apply step (needs row 10)
- [x] A `service_role` string under `apps/` fails `check-no-service-role`
- [x] `docs/runbooks/promotion.md` and `environments.md` exist and list every secret and variable
- [ ] A fresh clone with `pnpm install && pnpm db:start && pnpm db:reset` is green
