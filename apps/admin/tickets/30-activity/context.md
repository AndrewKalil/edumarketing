# Ticket 30 — Activity

## Parent
`tickets/08-admin-content-screens/context.md`

## Why this ticket exists
A read-only feed of who changed what and when, scoped to what the viewer may see.

## What you will have at the end
List "{Name} published 'Sports day moved to Friday' in Announcements · 2 hours ago", filters (section, person, date range), pagination, empty state; section editors see only their sections.

## What this builds on
Tickets 03, 04; backend 04 (`activity_log` and its RLS), 18 (publish rows).

## Key concepts
**RLS already scopes it.** The `activity_log` policy returns rows for sections the viewer can edit (editors and admins see all). The UI only formats.

**What is logged.** Live-table changes by the publish function (action `create/update/archive/unpublish/delete`, attributed to the **editor** via `app.actor_id`) and one `publish` row per publish ("Published 5 changes (version 12)"). Drafts themselves are not logged here (they are reviewed on the review screen).

**Summaries.** The log stores table and row id; the screen builds the sentence by joining the live row's title (or showing "an item" if it has been deleted) with `ACTIVITY_VERBS` and `SECTION_LABELS` constants.

## Affected files
`src/pages/ActivityPage/*`, services `activity`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.21
- Backend `04-content-conventions`, `18-draft-engine-rpcs`
