# Ticket 21 — Athletics (teams and honours)

> **Superseded** by `tickets/42-athletics-redesign` (children: admin 58-athletics-board, 59-team-dialog). Never built; kept for history.

## Parent
`tickets/08-admin-content-screens/context.md`

## Why this ticket exists
The coach maintains teams (with photos and coaches) and the honours list. It is the second designed section-editor scenario ("Coach": athletics + events).

## What you will have at the end
A two-card board: **Teams** (sortable rows → side panel on desktop, full screen on mobile) and **Honours** (sortable rows with inline Year + Title); person picker with typed-name fallback; decorative photo default on; empty states.

## What this builds on
Tickets 08–10, 14, 17 (sortable list); backend 10.

## Key concepts
**Coach field.** A combobox of staff (`coach_person_id`) with "Or type a name" (`coach_name`); choosing one clears the other (mirrors the DB `coach_either` check) in one batch.

**Decorative photo default.** Team background images default to decorative (no alt needed), per the design; the toggle remains available.

**Honours** may optionally link to a team (`team_id`) for grouping; leaving it empty is the default.

## Affected files
`src/pages/AthleticsPage/*`, subcomponents `TeamsCard`, `TeamPanel`, `HonoursCard`, `CoachPicker`; services `teams`, `honours`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.12, §13.2, §9.5 (Coach dashboard)
- `sunland-design-pdfs/03_admin/06_dashboard-section-editor-coach.pdf`, `22_empty-states.pdf`
- Backend `10-people-athletics`
