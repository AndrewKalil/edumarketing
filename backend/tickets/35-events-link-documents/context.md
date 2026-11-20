# Backend ticket 35 — Events: link + document columns

## Parent

`tickets/36-events-calendar-redesign`

## Why

The events schema today stores only a photo (`image_media_id`). The public web card design requires a "link" button (optional URL + label) and a "View PDF" button (optional document attachment). We capture the data now so the schema is ready when the web app is built, without needing another migration later.

## End state

The `events` table has three new nullable columns:
- `link_label text` — display text for the link button
- `link_url text` — URL starting with `http://` or `https://`
- `document_media_id uuid` — FK → `media(id)`, must reference a file in the `documents` bucket (same trigger pattern as `announcements.document_id`)

These columns are editable through the existing `record_change` RPC (no changes to `editable_tables` needed — events is already registered).

## Builds on

- `backend/tickets/07-calendar` — created the `events` table
- `backend/tickets/08-announcements-documents` — `assert_same_school_media` and `assert_document_is_pdf` patterns to copy

## References

- `backend/supabase/migrations/20260101002000_calendar.sql` — existing events schema
- `backend/supabase/migrations/20260101001700_announcements_documents.sql` — patterns for document validation
