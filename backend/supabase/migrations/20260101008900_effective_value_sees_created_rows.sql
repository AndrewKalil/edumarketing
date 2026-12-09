-- effective_value ignored a row created in the same draft: record_change then read the live value (null for a row that
-- is not live yet), so setting a field of such a row to null looked like a no-op blur and was dropped. A bulk-uploaded
-- gallery photo could not be moved back to "Every year" or "No category". The create's own values now count.
create or replace function effective_value(p_draft uuid, p_table text, p_row_id uuid, p_field text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare v_change draft_changes; v_school uuid; v_create jsonb;
begin
  select school_id into v_school from drafts where id = p_draft;
  select * into v_change from draft_changes
   where draft_id = p_draft and table_name = p_table and row_id = p_row_id
     and field is not distinct from p_field and op = 'update' and state = 'pending'
   order by seq desc limit 1;
  if found then return v_change.new_value; end if;
  if p_field is not null then
    select new_value into v_create from draft_changes
     where draft_id = p_draft and table_name = p_table and row_id = p_row_id
       and op = 'create' and state = 'pending'
     order by seq desc limit 1;
    if v_create is not null and v_create ? p_field then
      return nullif(v_create -> p_field, 'null'::jsonb);
    end if;
  end if;
  return live_value(v_school, p_table, p_row_id, p_field);
end $$;
