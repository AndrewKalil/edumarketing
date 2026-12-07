# Ticket 07 — First-run checklist

## Parent
`tickets/06-admin-foundation/context.md`

## Why this ticket exists
A brand-new school has an empty dashboard. A "Getting started" checklist replaces it until the school has set itself up, ticking items off automatically as data appears.

## What you will have at the end
The 6-item checklist with progress bar ("3 of 6 done"), automatic ticking, deep links, and "Hide checklist" (per user, per school).

## What this builds on
Tickets 06; the screens it links to (tickets 16–27).

## Key concepts
**Automatic ticking from data** (design §9.5, with item 2 "Theme of the year" removed: no admin screen edits `theme_text` yet, so it could never tick. Add it back as the first item after the theme card ships):
1. School details: profile has address and phone or email
2. Term dates: at least one live or draft term (not archived) with both dates
3. Add staff: at least one non-archived person with category `staff`
4. This week's lunch: a live or pending week whose `weekStart` is the current Monday (school time zone)
5. Upload book lists: at least one non-archived `book_list` document
6. Invite your team: at least one other member or invitation (`list_school_users`, school admins only)

Items count **draft** data too (pending changes), so the admin sees the tick as soon as they enter it.

**Hide** is a per-viewer convenience: stored in `localStorage` keyed by user and school, with a way to bring the checklist back from the dashboard footer.

## Affected files
`src/pages/DashboardPage/FirstRunChecklist/*` (no new service: it reuses the existing overlay hooks and `~services` calls), shown from `SchoolAdminDashboard` above the other cards

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §9.5 (Empty school, first run)
- `sunland-design-pdfs/03_admin/07_dashboard-first-run.pdf`
