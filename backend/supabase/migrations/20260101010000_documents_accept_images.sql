-- Ticket 60-documents-accept-images. A lunch menu photo is stored as a document, so the documents
-- bucket accepts JPG, PNG and WebP as well as PDF. The 10 MB limit is unchanged.

update storage.buckets
   set allowed_mime_types = array['application/pdf', 'image/jpeg', 'image/png', 'image/webp']
 where id = 'documents';

alter table media drop constraint media_bucket_mime;
alter table media add constraint media_bucket_mime check (
  (bucket = 'images'    and mime_type in ('image/webp','image/jpeg','image/png'))
 or (bucket = 'documents' and mime_type in ('application/pdf','image/webp','image/jpeg','image/png')));
