# Admin 74 — Usage on Review & publish

## Parent
`tickets/52-linked-school-details`

## Why
Changing a detail also changes the rows that link to it. The person publishing should see that.

## End state
Under a change to phone, email, office hours or address, Review & publish says where it is used, for example "Also updates 2 list items: How to pay (1), How to apply (1)". Nothing is shown when no row links to it.

## Builds on
Admin 71, 72; domain 20.

## References
`apps/admin/src/pages/ReviewPage/ChangeRow/`, `apps/admin/src/hooks/useLiveRowNames/`, `packages/domain/src/draft/draft.ts` (`applyDraftChanges`)
