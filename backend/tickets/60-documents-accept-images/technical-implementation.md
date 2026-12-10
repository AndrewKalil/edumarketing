# Technical implementation

New file `backend/supabase/migrations/20260101010000_documents_accept_images.sql` (one concern; never edit older files):

```sql
update storage.buckets
   set allowed_mime_types = array['application/pdf', 'image/jpeg', 'image/png', 'image/webp']
 where id = 'documents';

alter table media drop constraint media_bucket_mime;
alter table media add constraint media_bucket_mime check (
  (bucket = 'images'    and mime_type in ('image/webp','image/jpeg','image/png'))
 or (bucket = 'documents' and mime_type in ('application/pdf','image/webp','image/jpeg','image/png')));
```

Commands: `pnpm db:reset`, then `pnpm db:types` (expect no diff).
