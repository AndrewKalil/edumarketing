# QA checklist
- [ ] `{office hours}` resolves to the saved office hours
- [ ] A reference to an unset detail resolves to a bracketed placeholder
- [ ] A multi-line address resolves on one line
- [ ] Unknown text in braces is unchanged
- [ ] In Markdown, a value containing `_` or `*` shows those characters literally
- [ ] `[hours]` and `[242-XXX-XXXX]` produce a suggestion; `[number]`, `[$]` and `[Date]` do not
- [ ] No suggestion for a detail with no saved value
- [ ] No suggestion for a detail the field already links to
- [ ] `pnpm -r typecheck` passes
