# Ticket 23 — Admissions

## Parent

`tickets/44-admissions-redesign/context.md` (supersedes `tickets/08-admin-content-screens` for this screen; see the discrepancy table in the parent)

## Why this ticket exists

Four small ordered lists plus the application form, edited as one board that looks like the public page.

## What you will have at the end

- Route `/admissions` (section `admissions`) shows the board; breadcrumb "Admissions" is the only title. Title badges: item count, and an amber "N need confirming".
- Description line: "Drag to change the order each list appears in on the website. Everything saves to your draft as you type. Dates and amounts show exactly as typed."
- Info strip: "Page intro and the questions box are edited in Page text" (link) and "Text in [square brackets] shows as a placeholder on the website."
- Left column: How to apply (numbered steps: title + body), What to bring (label + optional note). Right column: Application form card (ticket 62), Key dates (label + date text), Fees (level + amount + optional note; help "Amounts are shown exactly as typed, e.g. '$1,250 per term'."). Stacked below 1000px.
- All lists are `RepeaterCard` (ticket 61).
- Read-only state via `useIsReadOnly()`.

## What this builds on

Backend 12 and 41, domain 14, admin 61 and 62.

## Key concepts

**Free text on purpose** (`date_text`, `amount_text`): `[to be confirmed]` is accepted and flagged with "Needs confirming".

"What to bring" is the `required_documents` table.

## Affected files

`src/pages/AdmissionsPage/*`, `src/services/admissions/*`, route wiring in `AppRoutes.tsx`.

## References

- `docs/schema.md` §2.9; design system §11.14, §8.9
- Mockup: https://claude.ai/artifact/2WMoaWNUmaXud3TuR7UjFm
