# Ticket 22 — QA checklist

- [ ] `\ir ../support/helpers.sql` resolves when run through `pnpm db:test` (or the documented fallback is recorded in this ticket)
- [ ] `tests.make_user('pa')` creates an `auth.users` row and a `profiles` row
- [ ] Fixtures load inside one transaction and leave nothing behind after `rollback`
- [ ] After `tests.act_as('admin_a')`, `select auth.uid()` equals `tests.uid('admin_a')` and `current_user` is `authenticated`
- [ ] After `tests.act_as_anon()`, `current_user` is `anon`
- [ ] `tests.act_as_superuser()` restores the original role
- [ ] A sample test using `can_edit` for `lunch_a` passes
- [ ] The README states the file naming and assertion conventions
- [ ] `pnpm db:test` is green and runs every file under `supabase/tests/database`
