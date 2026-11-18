# Ticket 17 — Draft tables

## Parent
`tickets/03-draft-engine/context.md`

## Why this ticket exists
Autosave needs somewhere to put every edit before it goes live. These tables are the storage side of the draft engine: who is editing, what changed, what depends on what, and which site version each publish produced. The rules that operate on them are ticket 18.

## What you will have at the end
Migration `0017_drafts.sql`:
- Enums `draft_status`, `change_op`, `change_state`
- Tables `drafts`, `draft_changes`, `change_dependencies`, `edit_locks`, `site_versions`
- Registry tables `editable_tables` and `editable_field_overrides` that say which live tables and fields the engine may touch, and who may change them
- RLS: members read their own drafts; school admins read all drafts of their school; **nobody writes these tables directly**

## What this builds on
Tickets 01–16 (the registry lists the content tables).

## Key concepts
**A change is one field edit.** `draft_changes` is an append-only log. Undoing marks a change `undone`; publishing marks it `published`. Nothing is rewritten, so the history is a faithful audit.

**Two "before" values.** `old_value` is what the field held immediately before this change (for undo and display "old → new"). `base_value` is the live value when the draft *first touched* this field (for three-way merge in ticket 18). Both are stored.

**Row identity.** Every table the engine touches has a single `uuid` primary key `id`, except singletons (`school_profiles`, `school_branding`), whose key is `school_id`. `editable_tables.key_column` says which. New rows get their uuid in the browser, so children can reference parents before anything is live.

**Registry instead of free-form SQL.** The engine builds SQL from table and column names, so those names must come from an allowlist. `editable_tables` is the allowlist; a field is editable when it is a real column of that table and not in the fixed denylist (`id`, `school_id`, audit columns, `archived_at`, `published_at`) or listed in `editable_field_overrides` as platform-only. A pgTAP test fails if a content table exists that is missing from the registry.

**Permission kind per table.** `section` (needs `can_edit(school, section)`), `admin` (settings; needs `can_publish`) or `any_editor` (media alt text; any active member who can edit something).

**One open draft per user per school** (partial unique index).

## Affected files
- `backend/supabase/migrations/0017_drafts.sql`
- `backend/supabase/tests/database/0017_drafts.test.sql`

## References
- `docs/schema.md` §2.11 (diagrams and rules)
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §10 (lifecycle), §12.3 (conflicts)
- Ticket 04 (`current_actor`, standard columns), ticket 06 (`document_type_sections`)
