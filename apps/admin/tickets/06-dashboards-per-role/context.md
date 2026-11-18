# Ticket 06 — Dashboards per role

## Parent
`tickets/06-admin-foundation/context.md`

## Why this ticket exists
Each role starts somewhere different (design §9.5): the platform admin sees platform health; the school admin sees what needs attention; the editor a lighter version; section editors a focused view of their own work (canteen: this week and next; coach: teams and athletics events).

## What you will have at the end
Dashboard variants selected by role and sections: Platform card, Needs attention list, Quick actions, Coming up, On the website now, Recent activity; section-editor dashboards (canteen, coach, generic tiles); mobile tiles for the user's sections.

## What this builds on
Tickets 03, 04, 08; backend 17, 18 (drafts), 06 (storage usage), 05 (school years). Not built yet, so their parts are dormant: backend 07, 09, 10, 16, 26, 28.

## Key concepts
**Needs attention (school admin; max 5, each with a link).** Rules live in `DashboardPage.utils.ts` as pure functions with tests:
| Item | Rule |
|---|---|
| Drafts waiting for approval | count of `submitted` drafts (links to the approval queue) |
| Drafts older than 7 days | open drafts with `created_at` older than 7 days |
| Next week's lunch not posted | from Thursday (school time), no live or pending week for next Monday |
| Students needing consent | students in a pending draft change without consent |
| Unread messages | `messages.read_at is null` count |
| Storage above 80% | `school_storage_usage` |
| Year rollover due | no current year, or the current year ended |
The handoff also lists "items missing photo descriptions"; the media table makes that state impossible (alt text is required on insert), so it is intentionally absent.

**Platform card.** Schools count and plans, storage per school, last backup status, health ping (via `platform_health()` RPC, never the service key).

**Single section → straight to that section.** Section editors have no Dashboard menu entry (domain `getLandingRoute` / `getNavigation`, ticket 04). Only multi-section editors see a dashboard.

**Dormant rules.** Rules whose table does not exist yet (messages, lunch weeks, students, platform health) are written as pure functions but stay off until their backend ticket lands. See `technical-implementation.md` "Reality checks".

## Affected files
`src/pages/DashboardPage/*` and subcomponents `PlatformCard/`, `NeedsAttention/`, `QuickActions/`, `ComingUp/`, `OnTheWebsiteNow/`, `RecentActivity/`, `CanteenDashboard/`, `CoachDashboard/`, `SectionTiles/`; services `dashboard`, `activity`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §9.5, §11.3
- `sunland-design-pdfs/03_admin/02_dashboard-platform-admin.pdf`, `03_dashboard-school-admin.pdf`, `04_dashboard-editor.pdf`, `05_dashboard-section-editor-canteen.pdf`, `06_dashboard-section-editor-coach.pdf`
