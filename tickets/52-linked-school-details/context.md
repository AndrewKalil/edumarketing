# 52 — Linked school details

## Summary
Staff keep the school's phone, email, office hours and address once, in Settings. List rows can link to them: the row stores a reference such as `{office hours}`, and the website shows the current value. The admin suggests the link while staff type; Tab accepts it.

## Why
- The same facts are typed into list rows by hand and go stale when they change.
- `school_profiles` already holds these columns and the website reads them, but no admin screen edits them.

## Decisions
| Question | Answer |
|---|---|
| Copy or link? | Link. The row stores the reference, so a change in Settings reaches every use at the next publish |
| Which details? | `{phone}`, `{email}`, `{office hours}`, `{address}`. No bursar phone or other new settings |
| Which fields? | Text fields of every admin list card (`RepeaterCard`): payment methods, application steps, key dates, fees, what to bring, about reasons, history, principles, timetable times |
| Who may change the details? | Admins only (existing registry rule for `school_profiles`). Anyone who edits a list may link to them |
| Detail not filled in yet | A reference shows as a placeholder, e.g. `[phone]`, and counts as "Needs confirming" |
| Where are references resolved? | In the apps, through one shared function. The database stores the text as typed |

## Goals
- A school changes its hours or phone in one place and the website follows.
- Staff never need to learn the syntax: the suggestion writes it.
- Nothing is replaced without the user accepting it.

## Scope
In: Settings "Contact details" card, shared resolve and suggestion rules, suggestions and preview in list rows, usage note on Review & publish, website resolving, local seed.

Out: new settings fields; references in announcements, events, the course grid, timetable names or page headings; flagging old copies of a value after it has changed; the other cards of `apps/admin/tickets/27-settings-brand` (map link, Facebook, contact topics); tests.

## Children, in build order
| # | Ticket | Folder |
|---|---|---|
| 1 | School detail rules | `packages/domain/tickets/20-school-detail-links` |
| 2 | Sunland contact seed | `backend/tickets/50-sunland-contact-seed` |
| 3 | Contact details card | `apps/admin/tickets/72-settings-contact-details` |
| 4 | Suggestions in list rows | `apps/admin/tickets/73-detail-suggestions` |
| 5 | Usage on Review & publish | `apps/admin/tickets/74-review-detail-usage` |
| 6 | Website resolves references | `apps/sites/sunland/tickets/18-detail-links` |

A reference published before child 6 is built shows as raw text on the website. Do not publish links until the whole parent is done.

## References
- `tickets/51-payment-methods`
- `docs/schema.md` (`school_profiles`)
- `sunland-website-project/content/sunland-seed.json` (`school`)
