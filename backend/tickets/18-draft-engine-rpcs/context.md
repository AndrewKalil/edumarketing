# Ticket 18 — Draft engine RPCs

## Parent
`tickets/03-draft-engine/context.md`

## Why this ticket exists
This is the behaviour the owner asked for, implemented once, in the database: autosave on blur/drop/confirm, a history with **restore** and **undo**, a school-wide editing lock, admin-only publish, submit-for-approval, and safe merging when two drafts overlap. The admin app only calls these functions; it never writes content tables.

## What you will have at the end
Six migrations (`20260101000900_draft_lock` … `20260101001400_draft_merge`, listed in `technical-implementation.md`) with these functions (all `security definer`, `search_path = public`, execute granted to `authenticated` only for the public ones):

| Function | Who | What |
|---|---|---|
| `record_change` / `record_changes` | any editor with `can_edit` for the table's section | One autosave (or an atomic group) |
| `undo_change` | draft owner holding the lock | Put one field back, only if nothing depends on it |
| `restore_to_change` | draft owner holding the lock | Discard every change after a point |
| `submit_draft` | draft owner | Send for approval |
| `recall_draft` | draft owner | Pull a submitted draft back to `open` (does not take the lock; the next `record_change`, or `acquire_lock` from ticket 33, does) |
| `send_back_draft` | school admin | Return a submitted draft with a note |
| `discard_draft` | owner or admin | Throw the draft away |
| `publish_changes(draft, change_ids, dry_run)` | school admin / platform admin | Apply selected changes live, atomically |
| `resolve_conflict` | school admin | Pick published value or the draft value for a clashing change |
| `take_over_lock` / `release_lock` / `get_lock_status` | admin takes over; owner releases; members read | Editing lock |
| `validate_publish(draft, change_ids)` | school admin / platform admin | Dry run: lists every error, changes nothing |

Internal helpers: `open_draft_for_caller`, `acquire_edit_lock`, `assert_can_change`, `resolve_target_section`, `effective_value`, `live_value`, `apply_change`, `merge_open_drafts`, and the small checks listed in the technical doc.

**Not in this ticket (deferred, owner decision):** `copy_lunch_week_to_draft` goes with ticket 09-lunch; the announcement `expires_at` default in `record_change` and the documents case of `resolve_target_section` go with ticket 08-announcements-documents. The registry only holds the 4 live tables for now (ticket 17), so the engine is exercised on `school_profiles`, `school_branding`, `school_years` and `media`.

## What this builds on
Tickets 02–06 and 17. Needs `current_actor()` (04), `can_edit`, `can_publish` (03), `can_edit_any` (06), the registry (17).

## Key concepts
**Autosave = one row in `draft_changes`.** Nothing touches live tables. The overlay (live + pending changes) is computed in the apps by `applyDraftChanges()` in `packages/domain` (ticket `packages/domain/07-draft-constants`), not in SQL, so the logic is written and tested once in TypeScript.

**Dependencies are derived, not declared by the client.** When a change is recorded the engine links it to: (1) the previous pending change of the same field, (2) the `create` of its row if that was in this draft, and (3) the `create` of any row whose id appears inside its value (so an item pointing at a newly created document depends on that document). **Undo** is refused while a pending change depends on the target. **Restore** removes the target's tail in one go, so the dependency chain is irrelevant there.

**Publishing selected changes.** Dependencies of every selected change must also be selected (or already published); otherwise `DEPENDENCY_MISSING` lists the missing ones. Changes apply in `seq` order inside one transaction with constraints deferred. Any violation rolls **everything** back and returns the failing change and message.

**Merging.** After a publish, every other open or submitted draft is checked field by field using three values: `base` (live when they first touched the field), `live now`, `draft's value`. Live unchanged → keep. Live equals the draft's value → drop as redundant. Otherwise → conflict, and the whole draft becomes `conflicted`. Row deleted underneath → conflict. The owner's only options are start from scratch or ask an admin, who resolves per field.

**Who publishes whose draft.** An admin may publish their own `open` draft, or anyone's `submitted` draft. Not another person's still-open draft.

**The lock.** One `edit_locks` row per school. Held by the first person to record a change; expires after 15 minutes without a recorded change; released by "Done editing", by submit, by discard, or taken over by an admin. The displaced owner's draft is kept and flagged `lock_lost_reason`.

## Affected files
- `backend/supabase/migrations/20260101000900_draft_lock.sql`, `…001000_draft_record.sql`, `…001100_draft_undo.sql`, `…001200_draft_lifecycle.sql`, `…001300_draft_publish.sql`, `…001400_draft_merge.sql`
- No pgTAP files while tests are paused (project `CLAUDE.md`)
- `backend/types/database.types.ts` regenerated with `pnpm db:types`

## References
- `docs/schema.md` §2.11 (all diagrams), §2.3 (role table)
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §10.2–10.4, §12.3 (edit conflicts), §9.3 (permission UI rules)
- Tickets 04, 06 (`document_type_sections`), 09 (lunch completeness), 17
