# Ticket 04 — QA checklist

- [ ] `pnpm db:reset` applies `0004` without error
- [ ] `apply_content_policies` enables RLS and creates exactly one policy (`*_member_read`) on the test table
- [ ] A member of school A reads school A rows and not school B rows
- [ ] An authenticated user cannot insert, update or delete in a content table (RLS violation), including a school admin
- [ ] With `set_config('app.actor_id', <uuid>, true)` an insert stamps `created_by` and `updated_by` with that uuid
- [ ] Without `app.actor_id`, stamping falls back to `auth.uid()`
- [ ] An insert writes `activity_log` with `action = 'create'` and the section passed to `apply_content_policies`
- [ ] Setting `archived_at` writes `archive`; clearing it writes `unpublish`
- [ ] A section editor for `events` can read `activity_log` rows for `events` and not for `lunch`; an editor sees both
- [ ] `grep -rn "do \$\$" backend/supabase/migrations/` finds no policy-generator loops
- [ ] `pnpm db:test` passes
