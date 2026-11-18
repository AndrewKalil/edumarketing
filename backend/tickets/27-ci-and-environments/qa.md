# Ticket 27 — QA checklist

- [ ] A PR with a clean change shows all four CI jobs green
- [ ] Editing a merged migration fails `check-migrations-immutable`
- [ ] Changing a column without regenerating types fails `check-types-drift`
- [ ] A lint warning fails the `static` job
- [ ] A broken RLS policy fails `supabase test db` in CI
- [ ] Merge to `main` applies migrations to staging and deploys functions
- [ ] The staging smoke test runs against the staging URLs
- [ ] `promote-production` shows the dry-run plan artifact before asking for approval
- [ ] Production cannot be changed without the reviewer approving the `production` environment
- [ ] A backup is taken before the production apply step
- [ ] A grep for `service_role` under `apps/` fails CI when present
- [ ] `docs/runbooks/promotion.md` and `environments.md` exist and list every secret and variable
- [ ] A fresh clone with `pnpm install && pnpm db:start && pnpm db:reset && pnpm db:test` is green
