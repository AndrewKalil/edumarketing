# Ticket 30 — QA checklist

- [ ] School admin sees every member and pending invitation with the right status
- [ ] Editors and section editors get FORBIDDEN
- [ ] A turned-off member shows `turned_off`; an expired invitation shows `invite_expired`
- [ ] An invited person is listed once (not as both member and invitation)
- [ ] Section editors list their sections; others list none
- [ ] Only the documented columns are returned
- [ ] `pnpm db:test` passes
