-- Ticket 54-gallery. Bulk upload saves images before staff write alt text.
-- An image needs alt text, or is_decorative, or alt_pending. Publishing a gallery photo still needs real alt text.
alter table media add column alt_pending boolean not null default false;

alter table media drop constraint media_alt_required;
alter table media add constraint media_alt_required check (
  bucket = 'documents' or is_decorative or alt_pending or coalesce(trim(alt_text), '') <> '');

-- Media edits arrive through drafts as single-field updates (apply_change). Once the alt text or the decorative
-- flag is set, the row is no longer pending, so no draft needs to touch alt_pending itself.
create function media_clear_alt_pending() returns trigger language plpgsql as $$
begin
  if new.alt_pending and (new.is_decorative or coalesce(trim(new.alt_text), '') <> '') then
    new.alt_pending := false;
  end if;
  return new;
end $$;

create trigger media_clear_alt_pending before update on media
for each row execute function media_clear_alt_pending();
