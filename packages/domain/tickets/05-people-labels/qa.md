# Ticket 05 — QA checklist

- [ ] `head_prefect` + `female` → "Head girl"; `male` → "Head boy"; `unspecified` → "Head prefect"
- [ ] `senior_master` + `female` → "Senior mistress"; `unspecified` → "Senior teacher"
- [ ] A non-empty `displayTitle` overrides the derived label; whitespace-only does not
- [ ] "Mrs. Rolle" when an honorific exists; "Rolle" when it does not
- [ ] Adding a `PersonRole` enum member without a table row fails `typecheck`
- [ ] No generated string contains a pronoun
- [ ] Tests, lint and coverage pass
