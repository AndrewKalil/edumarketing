# Ticket 03 — QA checklist

- [ ] `pnpm db:reset` applies `0003` without error
- [ ] The full helper matrix in `technical-implementation.md` passes in pgTAP
- [ ] A deactivated member fails `is_member`, `can_edit`, `can_publish`
- [ ] `anon` cannot execute any of the five helpers
- [ ] An authenticated user cannot `insert into platform_admins` (permission denied / RLS violation)
- [ ] An editor cannot insert or update `school_members`
- [ ] A school admin of school A cannot read or update school B's `schools` row
- [ ] A school admin of school A cannot add a `member_sections` row for a member of school B
- [ ] `select * from profiles` as a normal user does not raise "infinite recursion detected in policy"
- [ ] `grep -n "with check (true)" backend/supabase/migrations/0003_access_helpers.sql` returns nothing
- [ ] Helpers are `security definer` with `search_path = public` (check `\df+`)
