# QA checklist
- [ ] A published payment method with `{bank}` and `{account number}` shows both values at `/resources#fees`
- [ ] A changed and published account number updates every linked row
- [ ] An empty value shows a bracketed placeholder
- [ ] The pre-rendered pages contain the resolved values in their visible HTML
- [ ] No hydration warning in the console
- [ ] Typecheck and lint pass with zero warnings
