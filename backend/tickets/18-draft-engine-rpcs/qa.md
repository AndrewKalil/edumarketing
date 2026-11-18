# Ticket 18 — QA checklist

Run `pnpm db:reset && pnpm db:test` after each group. Every item below is also a pgTAP test.

## Lock
- [ ] First `record_change` by user A creates their draft and takes the school lock
- [ ] User B's `record_change` fails with `LOCKED`, and the error detail carries `expires_at`
- [ ] After 16 minutes without a change B can record; A's draft is flagged `lock_lost_reason = 'expired'` and its changes are intact
- [ ] `release_lock` frees the lock immediately
- [ ] School admin `take_over_lock` succeeds; the displaced draft is flagged `taken_over` and kept
- [ ] An editor calling `take_over_lock` is forbidden
- [ ] `get_lock_status` returns holder, expiry, `is_mine`, `lost_reason`

## Recording
- [ ] `lunch_a` can change lunch rows, not events rows
- [ ] `editor_a` can change every section; `outsider` nothing
- [ ] `school_branding` and `school_profiles` need school admin; `theme_overrides` needs platform admin
- [ ] Any member can change a media row's `alt_text`
- [ ] Fields `id`, `school_id`, `created_by`, `archived_at`, `published_at` are rejected
- [ ] A table not in the registry is rejected
- [ ] `starts_at = 'banana'` is rejected at record time
- [ ] Blurring a field without changing it records nothing
- [ ] `base_value` stays equal to the live value at first touch across several edits
- [ ] `coach_a` can create an `athletics_form` document and cannot create a `book_list`
- [ ] Deleting a live, non-archived row is rejected; archive first, then delete works
- [ ] Recording `publish_at` on an announcement also records the 30-day `expires_at` default

## Undo and restore
- [ ] A new child row depends on the creation of its parent
- [ ] Undo of an earlier edit that has a later edit on the same field fails with `HAS_DEPENDENTS` and the right count
- [ ] Undo of the latest edit works; the field's effective value returns to the previous one
- [ ] Undo of a `create` that has pending children is blocked
- [ ] `restore_to_change` marks only later changes `undone`, returns their ids
- [ ] Undo/restore by someone not holding the lock is refused
- [ ] Undone changes remain readable in `draft_changes`

## Publish
- [ ] `editor_a` and `lunch_a` cannot publish; `admin_a` can
- [ ] Admin can publish own open draft and a submitted draft, not someone else's open draft
- [ ] Selecting a change without its dependency fails with `DEPENDENCY_MISSING`
- [ ] Partial publish leaves unselected changes pending and the draft open
- [ ] Full publish: draft becomes `published`, `site_versions` increments, `created_by` on new rows is the editor, one `publish` activity row exists
- [ ] A student without consent makes the whole publish fail; nothing is live; the error names the change
- [ ] A lunch week with four days fails and rolls back
- [ ] A `school_id` smuggled inside a create value is overwritten with the draft's school
- [ ] `validate_publish` lists every attributable error and changes no live row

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
- [ ] `discard_draft` marks pending changes undone and releases the lock
- [ ] `copy_lunch_week_to_draft` adds 1 week + 5 days + items to the caller's draft; publishing yields a valid week
- [ ] No function in the migration exceeds ~60 lines
- [ ] `grep -n "execute format" backend/supabase/migrations/0018*` shows `%I`/`%L` for every identifier or literal; never string concatenation
- [ ] `pnpm db:types` regenerates and the RPC signatures appear in `database.types.ts`
