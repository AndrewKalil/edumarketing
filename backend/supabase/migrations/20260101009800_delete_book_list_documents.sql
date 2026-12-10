-- Ticket 59-retire-book-list-document. Deletes every document of type 'book_list' (owner decision
-- 2026-12-09, irreversible): the document rows, their media rows and any
-- pending draft change that touches them. Stored PDFs are listed in a notice for manual removal. Back up before applying to staging or prod.

do $$
declare
  v_docs  uuid[];
  v_media uuid[];
  v_paths text[];
  v_n     int;
begin
  select coalesce(array_agg(id), '{}'), coalesce(array_agg(file_media_id), '{}')
    into v_docs, v_media
  from documents where type = 'book_list';

  select coalesce(array_agg(path), '{}') into v_paths from media where id = any(v_media);

  -- Draft changes: any row of these documents (creates and later field updates share row_id),
  -- plus changes that would make a document a book list.
  delete from draft_changes
   where table_name = 'documents'
     and (row_id = any(v_docs)
          or (op = 'create' and new_value ->> 'type' = 'book_list')
          or (op = 'update' and field = 'type' and new_value #>> '{}' = 'book_list'));
  get diagnostics v_n = row_count;
  raise notice 'book_list: % draft changes deleted', v_n;

  delete from documents where id = any(v_docs);

  -- Keep media still used by another document.
  delete from media m
   where m.id = any(v_media)
     and not exists (select 1 from documents d where d.file_media_id = m.id);
  get diagnostics v_n = row_count;
  raise notice 'book_list: % documents, % media rows deleted', cardinality(v_docs), v_n;

  -- Storage rejects direct deletes from SQL. The PDFs stay in the 'documents' bucket until removed
  -- through the Storage API; the paths are printed here (they are no longer in any table).
  raise notice 'book_list: remove these objects from bucket documents: %', v_paths;
end $$;
