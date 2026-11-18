# Ticket 02 — QA checklist

- [ ] `pnpm db:reset` applies `0002` without error
- [ ] Inserting a row into `auth.users` creates a matching `profiles` row with the same email
- [ ] Two primary domains for one school are rejected
- [ ] A `section_editor` with zero sections is rejected when the transaction commits
- [ ] An `editor` given a section is rejected
- [ ] Demoting or deactivating the only active `school_admin` is rejected with "Every school needs at least one admin"
- [ ] With two admins, demoting one succeeds
- [ ] `invitations`: a `section_editor` invite with no sections is rejected; an `editor` invite with sections is rejected
- [ ] Two pending invitations for the same school + email are rejected; after `accepted_at` is set a new one is allowed
- [ ] RLS is enabled on all seven tables (`select relrowsecurity` is true)
- [ ] With no policies yet, an `authenticated` role query returns zero rows (deny by default)
- [ ] `pnpm db:test` passes
