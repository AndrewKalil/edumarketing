# Ticket 17 — QA checklist

- [ ] `pnpm db:reset` applies `0017` without error
- [ ] `editable_tables` has 29 rows; every content table has an entry (registry test passes)
- [ ] A second open draft for the same user and school is rejected
- [ ] After a draft is `discarded`, the same user can open a new one
- [ ] `draft_changes` rejects `update` without `field`, and `create` with a `field`
- [ ] Changes for table `pg_class` or any name not in the registry are rejected by the foreign key
- [ ] `lunch_a` sees only their own drafts; `admin_a` sees every draft of school A; `admin_b` sees none of them
- [ ] No role can insert, update or delete in `drafts`, `draft_changes`, `change_dependencies`, `edit_locks`, `site_versions`
- [ ] `edit_lock_ttl_minutes()` returns 15
- [ ] `pnpm db:test` passes
