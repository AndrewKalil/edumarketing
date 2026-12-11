# QA

- [ ] Staging: the admin loads the school list after sign-in as the school admin (no `42501`)
- [ ] Staging: the platform admin sees the school list
- [ ] A signed-in user still cannot read another school's rows (RLS unchanged)
- [ ] A direct `insert` into a `public` table as `authenticated` is rejected
- [ ] Staging: the `contact` function stores a message; `deactivate-user` and `invite-user` reach `school_members`
- [ ] `anon` has no row in `role_table_grants` for any `public` table
- [ ] Local: `pnpm db:reset` still passes and the admin still works
