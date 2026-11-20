# Ticket 34 — Announcement canvas editor

## Parent
`tickets/35-announcements-canvas/context.md`

## Why this ticket exists
The current announcement edit page uses a standard card form. This ticket replaces that layout with a canvas-style editor: a live preview of the announcement card (exactly as it will appear on the public site) in the center of the screen, with the input fields in a right-side panel. Staff see every change reflected immediately as the form autosaves.

## What you will have at the end
- **Three-column layout**: sidebar (unchanged) | canvas preview (center, takes most of the width) | inputs panel (right rail, ~320–360 px).
- Canvas center shows a full-fidelity render of the announcement card — date badge, optional pinned chip, title, body (Markdown rendered), optional image, link, and attachment label — using the school's live theme tokens.
- Right panel contains all the existing form fields (title, slug, body, show from / remove on, pin toggle, photo, link, attachment, share) grouped the same as today.
- Changes made in the right panel are reflected in the canvas within the autosave debounce cycle (or optimistically in real time for text fields using local state before the save lands).
- The canvas scrolls independently of the right panel when the preview is taller than the viewport.
- Mobile fallback: on narrow viewports the canvas collapses and the form is full-width (staff will typically use a desktop for content editing).

## What this builds on
`apps/admin/tickets/08-use-autosave-field`, `apps/admin/tickets/16-announcements` (existing edit page and all its cards), `apps/web/tickets/17-home-announcements-carousel` (the card design to mirror in the canvas).

## Key concepts
**Preview fidelity.** The canvas component imports the same `AnnouncementCard` used in the web carousel (or a shared version from `packages/domain` / a cross-app component). It is not a screenshot or iframe — it is the real component, driven by the current form values.

**Data flow.** The right-panel inputs write through the existing `useAutosaveField` hooks. The canvas subscribes to the same local form state, so it updates on every keystroke without waiting for the round-trip.

**Layout token.** A new CSS variable `--canvas-panel-width` (default `360px`) lets the layout adapt without hardcoding. The center panel fills the remaining space between the sidebar and the right rail.

## Affected files
`src/pages/AnnouncementEditPage/*` (layout change), new `AnnouncementCanvas/*` subcomponent, possibly a shared `AnnouncementCard` extracted to `packages/domain` or `apps/web/src/components`.

## Status
**Backlog** — start after `apps/web/tickets/17-home-announcements-carousel` finalises the card design so the canvas has a stable component to mirror.
