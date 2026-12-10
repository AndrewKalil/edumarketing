# 68 — Athletics "Joining a team" controlled from Settings

## Summary
The Joining a team section on the athletics page stops being fixed copy. A new Settings card has a **Show requirements** switch. Off: the section does not appear on the site. On: a rich Markdown field appears for the requirements text, and the site shows it under "Joining a team".

## Why
The current text has a placeholder ("a [C] average") and is Sunland's wording baked into the site. Staff should own and edit it, and be able to hide it.

## Owner decisions (2026-12-09)
- Settings page, admin only (like the other Settings cards), saved to the draft and published with everything else.
- Switch off: the whole section is hidden, including its menu link ("Joining a team") and the permission form link inside it.
- Switch on: a Markdown field shows below the switch. Same editor as other Markdown fields.
- Default is **off**. Sunland's section disappears until staff turn it on and type the text. The old fixed copy is deleted from the site, not seeded: text with `[square brackets]` is a placeholder, so no invented requirements.

## Scope
In: two columns on `school_profiles`, public view, admin Settings card, site section and menu link, draft field labels.
Out: other athletics copy; the Honours and Teams sections; tests (paused).

## Children
| Area | Ticket | Folder |
|---|---|---|
| Backend | `school_profiles` columns, `public_api.schools` view, types | `backend/tickets/61-athletics-requirements-columns` |
| Domain | `SchoolProfile` fields, review-screen field labels | `packages/domain/tickets/28-athletics-requirements-labels` |
| Admin | Athletics card on Settings | `apps/admin/tickets/97-athletics-settings-card` |
| Site | Section driven by settings; menu link hidden when off | `apps/sites/sunland/tickets/32-joining-a-team-from-settings` |

## Order
backend 61 → domain 28 → admin 97 and site 32.
