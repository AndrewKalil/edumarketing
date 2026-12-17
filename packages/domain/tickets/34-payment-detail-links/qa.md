# QA checklist
- [x] `{bank code}`, `{branch}`, `{branch code}`, `{account name}`, `{business hours}` and `{business email}` resolve to the school's values
- [ ] An empty value shows as its `[placeholder]` and counts as needing confirmation
- [ ] `[branch code]`, `[business hours]` and `[business email]` are suggested as links; `[number]` and `[Date]` still are not
- [ ] A row that merely contains the word "Freeport" or the number 001 is not offered a link
- [x] `{bank}` and `{bank code}` in the same text resolve separately
- [x] `pnpm -r typecheck` passes in `packages/domain`
