# Ticket 03 — Draft engine

## Why this ticket exists
The owner wants no Save button. Values autosave on blur / drop / confirm into a per-user **draft**, with a full change history. Only school admins and platform admins publish; others submit for approval. One editor per school at a time (15-minute inactivity lock). If a draft is published while another is open, the database merges safely or marks the other draft conflicted. This is the most intricate part of the backend, so it gets its own ticket with the heaviest test coverage.

## Goals
- Tables: `drafts`, `draft_changes`, `change_dependencies`, `edit_locks`, `site_versions`, `editable_fields` registry
- RPCs: `record_change`, `undo_change`, `restore_to_change`, `submit_draft`, `publish_changes`, `merge_open_drafts`, `resolve_conflict`, `take_over_lock`, `release_lock`, `discard_draft`
- Year rollover as a draft operation (`start_school_year_to_draft`)
- The overlay (live rows + pending draft changes) is computed **client-side** by a pure, tested function `applyDraftChanges()` in `packages/domain`, not by SQL views, so the logic exists once and is unit-tested in TypeScript
- Constants mirrored in `packages/domain`

## Scope
In: migrations `0017`, `0018`, pgTAP for every path, domain draft constants. Out: the admin UI (ticket 07).

## What this builds on
Tickets 01 and 02.

## Children
- `backend/tickets/17-drafts-tables`
- `backend/tickets/18-draft-engine-rpcs`
- `backend/tickets/29-year-rollover-rpc`
- `backend/tickets/33-draft-lock-and-note-rpcs` (acquire lock, submit note, dismiss review note)
- `backend/tickets/34-publish-fold-create` (creates carry their later edits; superseded edits are skipped)
- `packages/domain/tickets/07-draft-constants` (constants + `applyDraftChanges`)

## References
- `docs/schema.md` §2.11 (all diagrams), §2.3 (permissions)
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §10 (lifecycle), §12.3 (edit conflicts)
