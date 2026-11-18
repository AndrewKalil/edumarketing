# Ticket 29 — Messages

## Parent
`tickets/08-admin-content-screens/context.md`

## Why this ticket exists
Contact-form messages must reach the school and be tracked in the admin: unread first, reply by email, mark handled.

## What you will have at the end
List (unread first in bold; From, Topic chip, first line, received relative), detail with "Reply by email" (`mailto:` with the prefilled subject), "Mark as handled / unhandled", filter Unhandled (default) / Handled / All, empty state, and the 12-month retention note.

## What this builds on
Tickets 03, 04; backend 16, 24.

## Key concepts
**Not a draft.** Messages are operational data. Marking handled calls the RPCs (`mark_message_read` / `mark_message_unread`); "handled" maps to `read_at is not null`. The design's separate "read" vs "handled" notions are merged into one state to keep the model simple; the list's "unread first, bold" uses the same flag. (If the school wants separate states later, add `handled_at`.)

**Who sees it:** school admin and editor (section editors have no Messages).

**Safe rendering.** Message text is plain text, rendered with whitespace preserved and no HTML; links are not auto-linked in the list.

## Affected files
`src/pages/MessagesPage/*`, services `messages`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.20, §13.2
- Backend `16-messages-activity`, `24-edge-contact`
