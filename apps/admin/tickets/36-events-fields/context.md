# Admin ticket 36 — Events: data layer for new fields

## Parent

`tickets/36-events-calendar-redesign`

## Why

Backend ticket 35 adds `link_label`, `link_url`, and `document_media_id` to the `events` table. The admin data layer must reflect these so the autosave field wrappers can persist them through `record_change`.

## End state

- `CalendarEvent` interface includes `linkLabel`, `linkUrl`, `documentMediaId`.
- `EventField` enum includes `LinkLabel`, `LinkUrl`, `DocumentMediaId`.
- `normalizeEvent` defaults the three new fields to `null`.

## Builds on

- `backend/tickets/35-events-link-documents` — migration must be applied first

## References

- `apps/admin/src/services/events/events.types.ts`
- `apps/admin/src/services/events/events.constants.ts`
- `apps/admin/src/hooks/useEventOverlay/useEventOverlay.utils.ts`
