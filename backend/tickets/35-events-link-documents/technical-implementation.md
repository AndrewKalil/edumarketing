# Technical implementation — backend/35-events-link-documents

## Migration file

`backend/supabase/migrations/20260101002100_events_link_document.sql`

```sql
-- Ticket 36-events-calendar-redesign / 35-events-link-documents.
-- Adds optional link and document attachment columns to events.

alter table events
  add column link_label        text,
  add column link_url          text check (link_url is null or link_url ~ '^https?://'),
  add column document_media_id uuid references media(id) on delete set null;

-- Same-school guard: document_media_id must belong to the same school as the event.
-- Reuses assert_same_school_media, same pattern as events_media_school for image_media_id.
create trigger events_document_school before insert or update on events
  for each row when (new.document_media_id is not null)
  execute function assert_same_school_media('document_media_id');

-- PDF-bucket guard: document_media_id must reference a file in the 'documents' bucket.
create function assert_event_document_is_pdf() returns trigger
language plpgsql as $$
begin
  if not exists (
    select 1 from media where id = new.document_media_id and bucket = 'documents'
  ) then
    raise exception 'Event documents must reference a PDF in the documents bucket'
      using errcode = '23514';
  end if;
  return new;
end $$;

create trigger events_document_is_pdf before insert or update on events
  for each row when (new.document_media_id is not null)
  execute function assert_event_document_is_pdf();
```

## Add constraint message

In `apps/admin/src/services/drafts/drafts.constants.ts`, add to `CONSTRAINT_MESSAGES`:
```ts
events_link_url_check: "The link must start with http:// or https://.",
```

## After migration

Run `pnpm db:reset` then `pnpm db:types` to regenerate `backend/types/database.types.ts`.

## Notes

- No `editable_tables` change needed — `events` is already registered. The three new columns are editable via `record_change` by default.
- Tests paused (project-wide rule). Skip pgTAP.
