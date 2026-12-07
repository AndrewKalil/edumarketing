# Ticket 29 — Technical implementation

## Service (`src/services/messages/`)
`getMessages({ schoolId, filter })` selects from `messages` (RLS: admin/editor), filter `unhandled` (`read_at is null`) / `handled` / `all`, newest first, limit 500. `getUnreadMessageCount(schoolId)` is a head-only count. `markMessageHandled` / `markMessageUnhandled` call `mark_message_read` / `mark_message_unread`. Query keys and `MESSAGE_RETENTION_MONTHS` (mirror of `message_retention_months()`) live in `messages.constants.ts`.

## Page (`src/pages/MessagesPage/`)
- `useMessagesParams`: `?filter=` (default Unhandled) and `?open=<id>` are URL state.
- `useMessagesPage`: query + `sortMessagesUnreadFirst` (unread first, then newest). `useMessageMutations` invalidates `MESSAGES_QUERY_KEYS.all` (list and unread count).
- `MessagesFilters` (Segmented), `MessagesTable` / `MessageRow` (`admin-table`, unread bold), `MessagePanel` (Drawer: details, plain text body with `whitespace-pre-wrap`, Reply by email, Mark as handled/unhandled).
- `buildReplyMailto({ message, schoolName })` returns `mailto:<email>?subject=Re%3A your message to <school name>` (URL-encoded).
- Route: dedicated `RequireScreen capability={Capability.SeeMessages}` route; removed from `SCHOOL_SCREEN_ROUTES`.

## Unread count
`useUnreadMessageCount` (`src/hooks/`): head-only count, refresh every 60 s and on focus, skipped for people who cannot see Messages. Feeds the nav badge (`useNavigation`, keyed by the Messages path) and the dashboard "Unread messages" item (`useNeedsAttention`).

## Not in this ticket
Auto-marking on open, delete (RPC `delete_message` exists, no UI), tests (paused, see CLAUDE.md).
