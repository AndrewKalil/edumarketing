# Ticket 07 — Admin draft workflow

## Why this ticket exists
The behaviour the owner asked for: no Save button; autosave on blur/drop/confirm; history with restore and undo; one editor at a time; admin-only publish; submit-for-approval for everyone else; safe merge or conflict. This ticket is the admin-side counterpart to ticket 03.

## Goals
- `useAutosaveField` hook (and variants for drop/confirm) calling `record_change`
- Edit-lock banner, heartbeat, expiry handling, take-over
- Review & publish screen: change list, restore-to-here, undo, checkboxes, dependencies
- Submit for approval and the admin's approval queue
- Conflict resolver
- Preview of the site with the draft applied

## Scope
In: `apps/admin` draft layer. Out: per-section screens (ticket 08), which consume these building blocks.

## What this builds on
Tickets 03 and 06.

## Children (all under `apps/admin/tickets/`)
`08-use-autosave-field`, `09-edit-lock-banner-takeover`, `10-review-publish-screen`, `11-submit-for-approval`, `12-conflict-resolver`, `13-preview`

## References
- `docs/schema.md` §2.11
- `sunland-design-pdfs/03_admin/21_preview-mode.pdf`, `09_announcement-edit.pdf`, `11_event-edit-validation-errors.pdf`
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §8.10 (sticky bar), §10, §12
