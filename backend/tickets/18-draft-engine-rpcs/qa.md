# Ticket 18 — QA checklist

Tests are paused (project `CLAUDE.md`). Run `pnpm db:reset`, then a throwaway SQL smoke script as the `*@dev.local` seed users (an admin, an editor and a non-admin member). Items on lunch, documents and announcements move to tickets 08 and 09.

## Lock
- [ ] First `record_change` by user A creates their draft and takes the school lock
- [ ] User B's `record_change` fails with `LOCKED`, and the error detail carries `expires_at`
- [ ] After 16 minutes without a change B can record; A's draft is flagged `lock_lost_reason = 'expired'` and its changes are intact
- [ ] `release_lock` frees the lock immediately
- [ ] School admin `take_over_lock` succeeds; the displaced draft is flagged `taken_over` and kept
- [ ] An editor calling `take_over_lock` is forbidden
- [ ] `get_lock_status` returns holder, expiry, `is_mine`, `lost_reason`

## Recording
- [ ] `school_branding`, `school_profiles` and `school_years` need school admin (editor is forbidden)
- [ ] `theme_overrides` needs platform admin
- [ ] Any member can change a media row's `alt_text`
- [ ] Fields `id`, `school_id`, `created_by`, `archived_at`, `published_at` are rejected; media `path` is rejected
- [ ] A table not in the registry is rejected
- [ ] An uncastable value (a non-date for `school_years.starts_on`) is rejected at record time
- [ ] Blurring a field without changing it records nothing (also for an empty field)
- [ ] `base_value` stays equal to the live value at first touch across several edits
- [ ] Deleting a live, non-archived row fails at publish (archive first, then delete works)

## Undo and restore
- [ ] A new child row depends on the creation of its parent (checked on `school_years` create + update)
- [ ] Undo of an earlier edit that has a later edit on the same field fails with `HAS_DEPENDENTS` and the right count
- [ ] Undo of the latest edit works; the field's effective value returns to the previous one
- [ ] Undo of a `create` that has pending changes on that row is blocked
- [ ] `restore_to_change` marks only later changes `undone`, returns their ids
- [ ] Undo/restore by someone not holding the lock is refused
- [ ] Undone changes remain readable in `draft_changes`

## Publish
- [ ] An editor cannot publish; a school admin can
- [ ] Admin can publish own open draft and a submitted draft, not someone else's open draft
- [ ] Selecting a change without its dependency fails with `DEPENDENCY_MISSING`
- [ ] Partial publish leaves unselected changes pending and the draft open
- [ ] Full publish: draft becomes `published`, lock released, `site_versions` increments, `created_by`/`updated_by` is the editor, one `publish` activity row exists
- [ ] `app.actor_id` is empty again after a publish in the same transaction
- [ ] A failing constraint (invalid colour on `school_branding`) rolls back every change in the publish; nothing is live
- [ ] A `school_id` smuggled inside a create value is overwritten with the draft's school
- [ ] `validate_publish` lists every attributable error and changes no live row; calling `publish_changes(…, true)` directly raises `P0DRY` and changes nothing

## Merge and conflicts
- [ ] Different fields of the same row: the other draft stays pending
- [ ] Same field, different values: the other draft becomes `conflicted`
- [ ] Same field, same value: the other draft's change is `dropped`
- [ ] Row deleted live while another draft edited it: `conflicted`
- [ ] `submit_draft` on a conflicted draft is refused
- [ ] `resolve_conflict('use_published')` drops the change; with none left the draft returns to `open`/`submitted`
- [ ] `resolve_conflict('keep_mine')` overwrites on next publish; refused when the row is gone

## Other
- [ ] `submit_draft` releases the lock and refuses an empty draft
- [ ] `send_back_draft` returns the draft to `open` with the note
- [ ] `recall_draft` by the owner returns a submitted draft to `open`; another editor cannot
- [ ] `discard_draft` marks pending changes undone and releases the lock
- [ ] Direct insert, update or delete on the five draft tables is denied for every role
- [ ] No function in the migrations exceeds ~60 lines
- [ ] `grep -n "execute format" backend/supabase/migrations/2026010100*` shows `%I`/`%L` for every identifier or literal; never string concatenation
- [ ] `pnpm db:lint` is clean
- [ ] `pnpm db:types` regenerates and the RPC signatures appear in `database.types.ts`
