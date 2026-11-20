# QA — apps/admin/35-remove-edit-lock

- [ ] `pnpm -r typecheck` passes with zero errors
- [ ] `pnpm -r lint` passes with zero warnings
- [ ] Admin app starts: `pnpm --filter admin dev` — no runtime errors in console
- [ ] After login, the topbar shows no "Start editing / lock" widget
- [ ] All text fields on the AnnouncementEditPage are immediately editable (no click-to-edit required)
- [ ] All fields on the EventEditPage are immediately editable
- [ ] All fields on the TermsPage are immediately editable
- [ ] Draft count increments when a field is edited
- [ ] "Review changes" button appears when there are pending changes
- [ ] Publishing from the Review page succeeds and clears the draft
