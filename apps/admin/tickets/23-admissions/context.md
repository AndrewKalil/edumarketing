# Ticket 23 — Admissions

## Parent
`tickets/08-admin-content-screens/context.md`

## Why this ticket exists
Four small ordered lists (steps, dates, what to bring, fees) plus the application form document, edited as a board.

## What you will have at the end
Board with four sortable cards using the shared repeater: How to apply (title + text), Key dates (label + date text), What to bring (label + optional note), Fees (level + amount + optional note); application form picker (existing or upload, document type `application_form`); help text "Amounts are shown exactly as typed, e.g. '$1,250 per term'."

## What this builds on
Tickets 08–10, 15, 17 (sortable list); backend 12.

## Key concepts
**Free text on purpose** (`date_text`, `amount_text`): staff type "[to be confirmed]" when unknown; it renders as the placeholder style on the site.

**Application form** is the published `application_form` document; the picker lists existing ones and uploads new ones (this section may create that type per the ownership rules).

## Affected files
`src/pages/AdmissionsPage/*`, `src/components/RepeaterCard/*` (shared by tickets 23, 24, 25), services `admissions`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.14, §8.9
- `sunland-design-pdfs/03_admin/22_empty-states.pdf` (empty cards)
- Backend `12-admissions`, `08-announcements-documents`
