# Sunland site 10 — Admissions

## Parent
`tickets/49-sunland-site/context.md`

## Why this ticket exists
`/admissions`: how to apply (numbered steps), key dates, documents to bring, fees, questions with a link to Contact.

## What you will have at the end
The page head, steps, dates, bring list, fees table, questions box, with the "How to apply" area never hidden (design system §6.1) and free-text dates/fees shown as written, including `[to be confirmed]`.

## What this builds on
Tickets 00–04, 07 (`EmptyNote`, `documents` service); backend 46, 47.

## Key concepts
**Free text is content.** Amounts and dates are strings; never parsed or formatted.

**Application form link** comes from the published `documents` row of type `application_form`; absent → the button is omitted and a line explains "Ask the office for the application form" (check copy in §13.1).

## Affected files
`src/pages/AdmissionsPage/*`; subcomponents `Steps/`, `KeyDates/`, `BringList/`, `FeesTable/`, `QuestionsBox/`

## References
- `sunland-website-project/docs/03_DESIGN_SPEC.md` §4.4, §3.11, §3.12
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §6.6, §3.2, §13.1
- `sunland-design-pdfs/01_public-site/06_admissions.pdf`

## Fixed copy and year
Page intro, headings, fees note and questions box are written into the site. The title uses the school's admissions year label and omits it when empty.
