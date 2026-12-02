# Ticket 17 — Remove Page text

## Parent
`tickets/48-remove-page-text`

## Why this ticket exists
The permission map still lists Page text, and the school profile type needs the admissions year.

## What you will have at the end
No Page text navigation item. `SectionKey.Pages` stays, because it mirrors the database enum that the `school_years` policies use. The school profile type has `admissionsYearLabel`.
