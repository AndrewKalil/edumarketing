# Ticket 17 — QA checklist

Tests are paused (project `CLAUDE.md`). Checks run through a throwaway SQL smoke script as the `*@dev.local` seed users.

- [ ] `pnpm db:reset` applies `20260101000800_drafts.sql` without error
- [ ] `editable_tables` has exactly 4 rows (`school_profiles`, `school_branding`, `school_years`, `media`) and `editable_field_overrides` has the `school_branding.theme_overrides` row
- [ ] A second open draft for the same user and school is rejected
- [ ] After a draft is `discarded`, the same user can open a new one
- [ ] `draft_changes` rejects `update` without `field`, and `create` with a `field`
- [ ] Changes for table `pg_class` or any name not in the registry are rejected by the foreign key
- [ ] A non-admin member sees only their own drafts; a school admin sees every draft of their school; an admin of another school sees none
- [ ] No role can insert, update or delete in `drafts`, `draft_changes`, `change_dependencies`, `edit_locks`, `site_versions`
- [ ] `edit_lock_ttl_minutes()` returns 15
