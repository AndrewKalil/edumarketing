# Ticket 30 — QA checklist

- [x] School admin sees every member and pending invitation with the right status
- [x] Editors and section editors get FORBIDDEN
- [x] A turned-off member shows `turned_off`; an expired invitation shows `invite_expired`
- [x] An invited person is listed once (not as both member and invitation)
- [x] Section editors list their sections; others list none
- [x] Only the documented columns are returned
- [ ] `pnpm db:test` passes
- [x] `update_member`: admin changes role and sections; demoting the only admin and a section editor with no sections both fail (checked by hand; pgTAP paused)
