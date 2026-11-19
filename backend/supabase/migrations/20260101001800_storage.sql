-- Ticket 20-storage. Buckets, limits, per-school path policies. Files are immutable.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('images',    'images',    true, 5242880,  array['image/webp', 'image/jpeg', 'image/png']),
  ('documents', 'documents', true, 10485760, array['application/pdf'])
on conflict (id) do update
  set file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

create function storage_path_school(p_name text) returns uuid
language sql immutable as $$
  select case when (storage.foldername(p_name))[1] ~ '^[0-9a-f-]{36}$'
              then ((storage.foldername(p_name))[1])::uuid end $$;

create policy storage_members_insert on storage.objects for insert to authenticated
  with check (bucket_id in ('images', 'documents')
              and storage_path_school(name) is not null
              and can_edit_any(storage_path_school(name)));

create policy storage_admins_delete on storage.objects for delete to authenticated
  using (bucket_id in ('images', 'documents')
         and storage_path_school(name) is not null
         and can_publish(storage_path_school(name)));
-- no select policy (public buckets); no update policy (immutable files)
