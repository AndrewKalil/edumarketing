# Admin ticket 38 — Event edit page: link + document cards

## Parent

`tickets/36-events-calendar-redesign`

## Why

The new `link_label`, `link_url`, and `document_media_id` fields on events need to be editable on the EventEditPage, following the same autosave card pattern as the existing EventCard, DateTimeCard, PhotoCard, etc.

## End state

- EventEditPage has two new CardSection cards below PhotoCard:
  - **Link** — `TextField` for `link_label`, `TextField` for `link_url` (URL input).
  - **Document** — `FileField` bound to `document_media_id`, `documents` media bucket.

## Builds on

- `apps/admin/tickets/36-events-fields` — EventField enum must have the new entries
- `apps/admin/tickets/35-remove-edit-lock` — fields must be always editable

## References

- `apps/admin/src/pages/EventEditPage/EventEditPage.tsx`
- `apps/admin/src/pages/EventEditPage/PhotoCard/PhotoCard.tsx` — sibling pattern
- `apps/admin/src/components/fields/TextField/` — label + URL fields
- `apps/admin/src/components/FileField/` — document upload
