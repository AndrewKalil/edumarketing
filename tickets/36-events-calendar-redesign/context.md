# Ticket 36 — Events calendar redesign + edit-lock removal

## Summary

Two related simplifications to the admin:

1. **Remove edit-lock / readonly machinery.** The lock was designed for multi-editor scenarios, but each school has at most one person editing content. The Free/Mine/Other lock state, "Start editing / Done editing" controls, take-over flow, and readonly-until-acquired gating are dead weight. All fields should be freely editable; the draft → review → publish flow stays unchanged. The backend `edit_locks` table and RPCs are left in place (they are called silently by `record_change` with no contention) — this is purely a frontend cleanup.

2. **Rebuild the Events page as a Google-Calendar-style UI.** Replace the current month-grouped table (`EventsMonthGroup` / `EventRow`) with a real calendar grid using `react-big-calendar`. Add Year / Month / Week / Day / Agenda views. Clicking an empty slot opens an inline quick-add popover (commit on Save, discard on close if untouched). Full-detail editing continues on the existing `EventEditPage`.

3. **New event fields: link and document attachment.** Capture a link (label + URL) and a single PDF attachment per event now — before the web app renders them — so the data model is complete when the public site is built.

## Goals

- Every admin field is immediately editable; no "Start editing" required.
- Events can be browsed on a calendar grid that feels native and time-aware.
- Quick-add from the calendar keeps flow; full details still open on the edit page.
- Event data model gains `link_label`, `link_url`, `document_media_id`.

## Scope

Out of scope:
- Web rendering of link / pdf / photo (web app has no `src` yet).
- Drag-move / resize of calendar events (phase 2 via RBC DnD addon).
- Multi-attachment or attachment management UI (single document_media_id only).

## Children

| Ticket | Folder | Description |
|---|---|---|
| 35-events-link-documents | `backend/tickets/35-events-link-documents` | Migration adding link + document columns to `events` |
| 35-remove-edit-lock | `apps/admin/tickets/35-remove-edit-lock` | Frontend lock / readonly removal |
| 36-events-fields | `apps/admin/tickets/36-events-fields` | Admin data layer for new event fields |
| 37-events-calendar-view | `apps/admin/tickets/37-events-calendar-view` | react-big-calendar UI + year view + quick-add popover |
| 38-event-edit-link-doc | `apps/admin/tickets/38-event-edit-link-doc` | Link + Document cards on the event edit page |
