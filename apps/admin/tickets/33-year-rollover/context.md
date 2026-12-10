# Ticket 33 — Start a new school year

## Parent
`tickets/08-admin-content-screens/context.md`

> Retired by `tickets/66-retire-book-list-document`: the Book list document type no longer exists; book lists are typed per course and grade.

## Why this ticket exists
Every August the school rolls over: archive last year's student leaders and book lists, copy terms (dates blank), set the new theme. A four-step wizard makes it safe and reviewable.

## What you will have at the end
Wizard (school admin only, route `year-rollover`, linked from the School year card in Settings): 1 Choose the year (suggested next year) → 2 Review what changes (counts, each item untickable) → 3 Theme of the year (optional text and reference; the hero photo is set later, because `ImageField` autosaves to an existing row and the year has none yet) → 4 Confirm → success screen with next steps. The result is **a draft** reviewed on the normal review screen.

## What this builds on
Tickets 10, 27; backend 29 (`preview_school_year_rollover`, `start_school_year_to_draft`; built in Tier 2 row 15a, options passed as one jsonb object).

## Key concepts
**Preview from the server.** Step 2's counts come from `preview_school_year_rollover` (so they match exactly what step 4 will do).

**Nothing goes live until published.** Confirm records all changes into the admin's draft; the success screen links to **Review changes**, where each archive/copy can be undone before publishing.

**Next steps shown after success:** add term dates, upload book lists, add student leaders (links).

## Affected files
`src/pages/YearRolloverPage/*` with steps `ChooseYear`, `ReviewChanges`, `ThemeOfYear`, `Confirm`, `Success`; `src/services/rollover/*`; route `SchoolRoutePath.YearRollover`; entry link in `SchoolYearCard`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.23
- Backend `29-year-rollover-rpc`
