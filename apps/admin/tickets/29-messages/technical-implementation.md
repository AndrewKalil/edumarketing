# Ticket 29 — Technical implementation

`useMessages(filter)` queries `messages` (RLS: admin/editor), ordered unread first then newest; filter in the URL. `onMarkHandledHandler` / `onMarkUnhandledHandler` call the RPCs and invalidate `MESSAGES_QUERY_KEYS` and the dashboard counts. `buildReplyMailto(message, school)` builds `mailto:` with `subject=Re: your message to {school.name}` (URL-encoded, tested). Relative time via domain `formatRelative`.

The nav badge (unread count) uses a head-only count query refreshed every 60 s and on focus.

## Tests
Filter/ordering; handled toggle; mailto building with special characters; plain-text rendering (script tags shown as text); empty state copy; non-admin/editor route guard; unread badge updates; axe; 390px.
