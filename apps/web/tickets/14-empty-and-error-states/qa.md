# Ticket 14 — QA checklist

- [ ] Every row of the §6 state matrix has a passing automated check
- [ ] Empty school: promised sections show Empty notes; optional sections vanish with headings and bands
- [ ] No component renders a broken `<img>`; fallbacks match §5.4
- [ ] A failed live refetch leaves the built content and shows nothing to visitors
- [ ] All copy strings come from `copy.ts` (grep for sentences in `.tsx` finds none)
- [ ] `/__states` is dev-only and absent from the production build
- [ ] Skeletons do not cause layout shift (CLS ≤ 0.1)
