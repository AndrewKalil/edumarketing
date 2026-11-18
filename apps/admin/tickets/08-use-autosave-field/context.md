# Ticket 08 — Autosave fields

## Parent
`tickets/07-admin-draft-workflow/context.md`

## Why this ticket exists
There is no Save button. Every value saves itself — on blur for text, on confirm for selects/toggles/dialogs, on drop for reordering — as one change in the editor's draft. This ticket builds the hook and field wiring every screen uses, so autosave behaves identically everywhere and a developer never writes a save handler.

## What you will have at the end
- `useAutosaveField` (single field), `useAutosaveRow` (create/archive/restore/delete a row) and `useAutosaveList` (reorder, many fields at once)
- The save-status store feeding the top bar (`idle | saving | saved | offline | error`)
- Per-field serial queue, offline buffering with replay, optimistic overlay update
- Wrappers that plug shared-components inputs (`Input`, `Select`, `Switch`, `DatePicker`, `MdEditor`, `ColorPicker`) into the hook using their `name`/`onChange`/`onBlur` contract
- Handling of `LOCKED`, `FORBIDDEN`, validation and network errors

## What this builds on
Tickets 00–03; backend 18 (`record_change`, `record_changes`); `packages/domain/07-draft-constants`.

## Key concepts
**Modes.**
| Mode | When it saves | Typical inputs |
|---|---|---|
| `blur` | when the field loses focus and the value changed | text, textarea, markdown, number |
| `change` | immediately on a discrete change | select, switch, radio, date/time pickers, colour picker (on close) |
| `drop` | when a drag ends, as one batch of `sort_order` updates | sortable lists |
| `confirm` | when a dialog is confirmed | modals that edit several fields, image alt + focus point |

**Soft validation only.** The field checks type/format that the database would reject on cast (a date that isn't a date) and shows it inline. Completeness (required fields, alt text, consent) is **not** blocked at save time — incomplete drafts are allowed; they fail at publish with the error summary (ticket 10).

**Local value vs effective value.** Inputs bind to local state while editing; the effective value (live + draft overlay) is the source of truth after a save round trip. A server rejection resets the field to the effective value and shows the reason.

**Idempotent blur.** Blurring without changing sends nothing; the server also ignores no-ops.

**Order matters.** All saves for a school go through one FIFO queue, so a slow request cannot overtake a newer one and a new row is always created before its first edit. Queued edits to the same field coalesce to the latest value.

**Offline.** Failed network saves stay at the head of that queue, mirrored to `localStorage` (per user/school), and replay in order when connectivity returns or after re-login, but only if the user's open draft is still the one they were written against. The top bar shows "Offline: changes will sync".

## Affected files
`src/hooks/useAutosaveField/*`, `src/hooks/useAutosaveRow/*`, `src/hooks/useAutosaveList/*`, `src/providers/DraftProvider/*` (draft query, overlay, status store, `SaveQueue/`), `src/components/fields/{TextField,TextAreaField,MarkdownField,SelectField,SwitchField,DateField,TimeField,NumberField}/*`, `src/services/drafts/*`, `src/constants/storage.ts`

See `technical-implementation.md` → "Reality checks" for where the real DB and domain code changed the original plan (typed RPC errors, one FIFO queue per school, owner-filtered draft read, shallow snake_case for create rows).

## References
- `docs/schema.md` §2.11 (autosave sequence)
- Backend ticket `18-draft-engine-rpcs` (RPC contracts and error codes)
- `~/.claude/knowledge_center/frontend/05-forms.md` (field contract: `onChange` fires a ChangeEvent), `09-hooks-and-performance.md`
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §8.4 (field anatomy), §10.4 (the old localStorage autosave this replaces)
