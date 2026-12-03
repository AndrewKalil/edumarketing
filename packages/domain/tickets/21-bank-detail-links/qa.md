# QA checklist
- [ ] `{bank}` and `{account number}` resolve to the saved values
- [ ] Unset values resolve to `[bank]` and `[account number]`
- [ ] `[Bank], account [number].` suggests the bank name, and after accepting, the account number
- [ ] `[number]` that does not follow "account" produces no suggestion
- [ ] A title "Bank transfer" offers the bank name in an empty details field
- [ ] The phone, email, office hours and address rules behave as before
