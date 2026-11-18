# Ticket 20 — Technical implementation

## `0020_storage.sql`

```sql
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
-- no select policy needed (public buckets); no update policy (immutable files)
```

## `packages/domain/src/media/mediaPaths.ts`
```ts
export const buildMediaPath = (options: BuildMediaPathOptions): string => { /* `${schoolId}/${year}/${uuid}-${slug}.${ext}` */ };
export const getResponsiveVariantPath = (path: string, width: 1200 | 2000): string => { /* '…-2000.webp' → '…-1200.webp' */ };
```
Types in `mediaPaths.types.ts`, tests in `mediaPaths.test.ts` (slugging of accents and spaces, extension whitelist, variant swap).

## Tests (`0020_storage.test.sql`)
Using `tests.act_as(...)` against `storage.objects`:
- `lunch_a` can insert under `{school_a}/…`; cannot insert under `{school_b}/…`; `outsider` cannot insert anywhere
- Insert with a path whose first segment is not a uuid is rejected
- No role can `update` an object; `editor_a` cannot `delete`; `admin_a` can delete in A, not in B
- Bucket config: 5 MB / 10 MB limits and MIME lists match `media` constraints (assert equal numbers)
