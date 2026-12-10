# Admin 109 — Admissions sections

## Parent
`tickets/73-section-menus/context.md`

## Why
Admissions is a two-column grid of five cards plus a strip. Split it into sections.

## End state
- Routes `/admissions/apply`, `/admissions/dates`, `/admissions/fees`; index redirects to apply.
- **How to apply**: steps, what to bring, application form. **Key dates**: key dates. **Fees & payment**: fees, how to pay.
- Menu icons: file-text, calendar, wallet. Topbar plus adds to the first list of the section.
- Each list sits on a white sheet with the list title and description, rows with thin separators, then "Add" button. No `CardSection` headers.
- Title badge shows the open section's item count and "need confirming" count.

## Builds on
Admin 105, `pages/AdmissionsPage`, `RepeaterCard`.

Design reference: artifact "Admin section redesign: Athletics, Admissions, About, Settings" (guide only; use existing components and tokens).
