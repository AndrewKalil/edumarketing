# Ticket 35 — Announcements canvas (backlog)

## Why this ticket exists
Two connected enhancements that make announcements feel first-class: a carousel on the home page so visitors see live news without navigating away, and a canvas-style editor in the admin so staff can see exactly how the card will look while they fill in the form.

## Goals
- Home page gets an announcements carousel section (auto-advance + manual dot navigation).
- Admin announcement edit gets a canvas preview — the actual rendered card in the center, inputs on the right rail — so changes are visible in real time as the form autosaves.

## Scope
In: `apps/web` (carousel section), `apps/admin` (canvas editor layout for the announcement edit page). Out: other content types (this pattern may be extended later but is scoped to announcements here).

## What this builds on
Tickets 05-public-site, 08-admin-content-screens, `apps/web/tickets/04-home`, `apps/admin/tickets/16-announcements`.

## Children
- `apps/web/tickets/17-home-announcements-carousel/context.md`
- `apps/admin/tickets/34-announcement-canvas-editor/context.md`

## Status
**Backlog** — do not start until admin announcement edit and public site foundation are stable.
