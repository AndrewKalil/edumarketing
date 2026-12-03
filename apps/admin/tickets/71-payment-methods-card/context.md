# Admin 71 — "How to pay" card

## Parent

`tickets/51-payment-methods`

## Why

Staff need to edit the payment rows shown on the website's Resources page. They sit next to the fee amounts, so the card goes on the Admissions page.

## End state

- A "How to pay" card under Fees on the Admissions page, with title and details per row.
- Same behaviour as the other cards: add, reorder, duplicate, remove with undo, autosave to the draft, read-only state, "Needs confirming" chip.
- Payment rows count in the topbar item and "need confirming" totals.
- The card description says the list appears on the Resources page.

## Builds on

Admin 23, 61, 65; backend 49; domain 19.

## References

`apps/admin/src/pages/AdmissionsPage/`, `apps/admin/src/services/admissions/`
