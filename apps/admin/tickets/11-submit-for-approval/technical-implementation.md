# Ticket 11 — Technical implementation

## Submit modal
`SubmitModal` (antd `Modal`, `destroyOnHidden`) with an optional note (`MdEditor` not needed; a plain `Input.TextArea` via shared `Input`), confirm → `submitDraft(draftId, note)`. After success: toast "Sent for approval." and the app switches to the awaiting state (`draftStatus === Submitted`).

## Approvals queue
`useSubmittedDrafts()` (admins only): drafts with `status = 'submitted'`, owner name, change count, submitted time, sections touched (from `table_name` → section map in domain). Row click opens `/s/:school/review?draft=<id>` in reviewer mode.

## Reviewer mode differences on the review screen
- Header: "Changes from {name}" with their note
- Undo and Restore hidden (owner tools)
- Actions: **Publish selected**, **Send back** (opens a modal with a required note → `send_back_draft`), **Discard** (confirmation modal listing the count → `discard_draft`)
- If the reviewer wants to adjust something, they edit in their own draft after publishing (no editing inside someone else's draft)

## States
| Draft status | Owner sees | Admin sees |
|---|---|---|
| `open` | normal editing | nothing special |
| `submitted` | awaiting banner, read-only, Recall | in Approvals |
| sent back (`open` + `review_note`) | banner with the note and **Dismiss** after reading | — |
| `conflicted` | ticket 12 | ticket 12 |

## Tests
- Non-admin sees Submit; admin sees Publish
- Submit with and without a note; empty draft refused with message
- Awaiting state is read-only; Recall returns to editing
- Approvals list for admins only; badge count
- Reviewer mode hides Undo/Restore; Send back requires a note; Discard confirms
- Partial publish leaves the rest submitted
- axe
