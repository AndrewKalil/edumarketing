# Ticket 34 — Technical implementation

`20260101001900_publish_fold_create.sql` adds `fold_updates_into_create(p_create draft_changes, p_selected uuid[]) returns jsonb` (stable, security definer, execute revoked from public) and replaces `publish_changes` with `create or replace`. The loop body changes in four steps, in order:

```sql
for c in select * from draft_changes where id = any (v_sel) order by seq loop
  begin
    -- 1. the row's create failed: skip its later edits
    if c.op <> 'create' and (c.table_name || ':' || c.row_id) = any (v_failed_creates) then continue; end if;
    -- 2. a later selected update of the same field replaces this one
    if c.op = 'update' and exists (select 1 from draft_changes later
         where later.id = any (v_sel) and later.draft_id = c.draft_id and later.table_name = c.table_name
           and later.row_id = c.row_id and later.op = 'update' and later.field = c.field
           and later.seq > c.seq) then continue; end if;
    -- 3. fold the row's later edits into the insert
    if c.op = 'create' then c.new_value := c.new_value || fold_updates_into_create(c, v_sel); end if;
    perform apply_change(c);
  exception when others then
    if c.op = 'create' then v_failed_creates := array_append(v_failed_creates, c.table_name || ':' || c.row_id); end if;
    -- 4. record the error as before
  end;
end loop;
```

`fold_updates_into_create` takes `distinct on (field) … order by field, seq desc` over selected updates of the same row after the create, excluding updates that depend on a create of a different row (`change_dependencies` joined to `draft_changes.op = 'create'` and `row_id <> u.row_id`).

Everything else in `publish_changes` is copied unchanged from `20260101001300_draft_publish.sql`.

## Tests (paused, see CLAUDE.md)
When tests resume: create + fill-in updates publish; superseded bad value publishes; unselecting the fill-in leaves the real constraint error and no "no longer exists" noise; an attachment link to a document created in the same draft still applies after both creates.
