# Ticket 06 — QA checklist

- [ ] Every user × section combination in the matrix matches the TS functions
- [ ] The generated pgTAP contract passes: TS and SQL agree on `can_edit` and `can_publish`
- [ ] Changing one expectation in the JSON breaks both Vitest and pgTAP
- [ ] Inactive membership: no section, no publish, no navigation
- [ ] Editor and section editor cannot publish; school admin and platform admin can
- [ ] Canteen manager: nav is Dashboard-free flat list (Lunch + Activity), lands on Lunch
- [ ] School admin nav includes Messages, Users, Settings; editor includes Messages but not Users/Settings
- [ ] `canEditDocumentType(coach, 'athletics_form')` is true and `('book_list')` is false
- [ ] Adding a role or section key without handling fails `typecheck`
- [ ] Coverage 100% on `src/permissions`
