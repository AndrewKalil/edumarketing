# Technical implementation

Three migrations, one concern each, after `20260101009600`. Never edit existing ones.

## 1. `20260101009700_rollover_drop_book_lists.sql`
`create or replace` `preview_school_year_rollover` and `start_school_year_to_draft` from `20260101008800_rollover_gallery_option.sql`, copied verbatim minus:
- the `'book_lists'` key in the preview counts (lines ~34-36)
- the `if rollover_option(p_options, 'archive_book_lists')` block (lines ~87-91)
- `archive_book_lists` in the header comment
Must land first: the old bodies compare `type = 'book_list'`, which fails once the value is gone. A client still sending `archive_book_lists` is ignored (option lookup is by key).

## 2. `20260101009800_delete_book_list_documents.sql`
Data only, per school, in this order (FKs: `documents.file_media_id` is `on delete restrict`, `announcements.document_id` is `on delete set null`):
1. Collect `v_media := array(select file_media_id from documents where type = 'book_list')`.
2. `delete from draft_changes` where `table_name = 'documents'` and (`row_id` in the book-list document ids, or the change is a create whose `new_value->>'type' = 'book_list'`, or an update with `field = 'type'` and `new_value #>> '{}' = 'book_list'`). Also drop children of changes that now have no parent if the engine requires (check `docs/schema.md` §2.11; a created row's later field updates share its `row_id`, so deleting by `row_id` covers them).
3. `delete from documents where type = 'book_list'`.
4. `delete from media where id = any(v_media) and not exists (select 1 from documents where file_media_id = media.id)`.
5. Storage rejects direct `storage.objects` deletes from SQL (checked locally). The migration prints the orphaned paths in a notice; remove those PDFs from bucket `documents` through the Storage API after applying.
Log the deleted counts with `raise notice`. Irreversible: take a backup before applying to staging/prod.

## 3. `20260101009900_document_type_without_book_list.sql`
```sql
delete from document_type_sections where type = 'book_list';  -- first: the cast below would fail on it
alter type document_type rename to document_type_old;
create type document_type as enum (<every value of the old type except 'book_list', same order>);
-- find dependents first: select * from pg_depend / information_schema.columns where udt_name = 'document_type_old'
alter table documents alter column type drop default;
alter table documents alter column type type document_type using type::text::document_type;
alter table documents alter column type set default 'other';
alter table document_type_sections alter column type type document_type using type::text::document_type;
drop type document_type_old;
```
Order inside the file: delete the `book_list` row from `document_type_sections` → alter columns → drop old type. Drop and recreate any view or function whose signature uses the type (list them from `pg_depend` before writing; `public_api` documents view and `section_for_document_change` in `20260101001700` cast to `document_type`). Keep their bodies identical.

## Commands
```
pnpm db:reset
pnpm db:types
```
`database.types.ts`: `document_type` union loses `"book_list"`; do not hand edit.

## Seed
`backend/supabase/seed.sql` and `backend/seed-assets/*`: confirm no `book_list` rows (grep). Nothing to add.
