# Ticket 18 — Technical implementation

Structure: many small functions, each doing one thing, composed by the public RPCs. No function over about 60 lines; if one grows, split it.

## Migration map (one concern per file, never edited after merge)

| File | Functions |
|---|---|
| `20260101000900_draft_lock.sql` | `open_draft_for_caller`, `acquire_edit_lock`, `take_over_lock`, `release_lock`, `get_lock_status` |
| `20260101001000_draft_record.sql` | `denylisted_fields`, `column_exists`, `resolve_target_section`, `assert_can_change`, `assert_value_castable`, `next_seq`, `live_value`, `effective_value`, `link_dependencies`, `record_change`, `record_changes` |
| `20260101001100_draft_undo.sql` | `assert_owner_holds_lock`, `undo_change`, `restore_to_change` |
| `20260101001200_draft_lifecycle.sql` | `submit_draft`, `recall_draft`, `send_back_draft`, `discard_draft` |
| `20260101001300_draft_publish.sql` | `apply_change`, `publish_changes`, `validate_publish` |
| `20260101001400_draft_merge.sql` | `merge_open_drafts`, `resolve_conflict` (called by `publish_changes`; plpgsql resolves calls at run time, so file order is safe) |

Public RPCs get `grant execute ... to authenticated`. Internal helpers (`open_draft_for_caller`, `acquire_edit_lock`, `assert_*`, `apply_change`, `merge_open_drafts`, `link_dependencies`, `next_seq`, `live_value`, `effective_value`, `denylisted_fields`, `column_exists`, `resolve_target_section`) are `revoke all ... from public` and not granted. Every function is `security definer set search_path = public`.

## Scope for now (owner decision)
Backend tickets 07-16 are not built, so the engine runs on the registry seeded in ticket 17 (`school_profiles`, `school_branding`, `school_years`, `media`). Deferred to the content tickets:
- `copy_lunch_week_to_draft` -> ticket 09-lunch (section 8 below)
- announcement `expires_at` default in `record_change` -> ticket 08-announcements-documents
- documents section resolution -> ticket 08 replaces `resolve_target_section` with `create or replace`

## Fixes applied to the original SQL
1. `apply_change` `update` template: `where %I = $2 and school_id = $3`, three `using` args.
2. `EXECUTE` does not set `FOUND`: use `get diagnostics v_rows = row_count`.
3. `publish_changes` runs `set constraints all deferred` before applying, then `set constraints all immediate` for the catchable check.
4. `apply_change` resets `app.actor_id` to `''` after each write so later statements use `auth.uid()`.
5. Dry run: `publish_changes(..., true)` never returns normally; it raises `P0DRY` with the result JSON as message. `validate_publish` catches it and returns the JSON, so every write rolls back (and a direct call with `p_dry_run = true` cannot leak writes into the caller's transaction).
6. Undefined helpers are written explicitly (below).
7. The `app.publishing` setting is dropped: live tables have no client write policies, so nothing reads it.
8. JSON `null` is normalised to SQL `NULL` in `record_change`, `live_value` and `effective_value`, so a blur on an empty field compares equal.
9. `live_value(school, table, row, field)` is school-scoped (`school_id = p_school`), so a draft can never read another school's value into `old_value`/`base_value`.
10. `apply_change` `create` inserts only the keys present in the value (denylisted keys stripped, `id`/`school_id` forced from the draft). The original `insert … select * from jsonb_populate_record` wrote explicit NULLs over column defaults, and let a client smuggle `created_by`.
11. `assert_can_change` allows only `update` on singleton tables (`key_column = 'school_id'`) and `any_editor` tables (media), and requires a singleton's `row_id` to equal the school.
12. `merge_open_drafts(school, published_draft)` is split into `live_row_exists` and `merge_decision`; a decision applies to every pending change of the same field and row in that draft. `resolve_conflict` likewise resolves the whole group.
13. `delete` is applied only to an archived live row. A row created and deleted inside the same draft is not special-cased yet.

## 1. Lock

```sql
create function acquire_edit_lock(p_school uuid, p_draft uuid) returns void
language plpgsql security definer set search_path = public as $$
declare v_lock edit_locks;
begin
  select * into v_lock from edit_locks where school_id = p_school for update;
  if found and v_lock.user_id <> auth.uid()
     and v_lock.last_activity_at > now() - make_interval(mins => edit_lock_ttl_minutes()) then
    raise exception 'LOCKED' using errcode = 'P0001',
      detail = jsonb_build_object('user_id', v_lock.user_id,
        'expires_at', v_lock.last_activity_at + make_interval(mins => edit_lock_ttl_minutes()))::text;
  end if;
  if found and v_lock.user_id <> auth.uid() then
    update drafts set lock_lost_reason = 'expired' where id = v_lock.draft_id and status = 'open';
  end if;
  insert into edit_locks (school_id, user_id, draft_id) values (p_school, auth.uid(), p_draft)
  on conflict (school_id) do update
    set user_id = excluded.user_id, draft_id = excluded.draft_id,
        acquired_at = case when edit_locks.user_id = excluded.user_id then edit_locks.acquired_at else now() end,
        last_activity_at = now();
  update drafts set lock_lost_reason = null where id = p_draft;
end $$;

create function take_over_lock(p_school uuid) returns uuid
language plpgsql security definer set search_path = public as $$
declare v_draft uuid;
begin
  if not can_publish(p_school) then raise exception 'FORBIDDEN' using errcode = '42501'; end if;
  update drafts set lock_lost_reason = 'taken_over'
   where id = (select draft_id from edit_locks where school_id = p_school) and owner_id <> auth.uid();
  delete from edit_locks where school_id = p_school;
  v_draft := open_draft_for_caller(p_school);
  perform acquire_edit_lock(p_school, v_draft);
  return v_draft;
end $$;

create function release_lock(p_school uuid) returns void
language sql security definer set search_path = public as $$
  delete from edit_locks where school_id = p_school and user_id = auth.uid();
$$;

create function get_lock_status(p_school uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'held_by', l.user_id, 'held_by_name', p.full_name,
    'expires_at', l.last_activity_at + make_interval(mins => edit_lock_ttl_minutes()),
    'is_active', l.last_activity_at > now() - make_interval(mins => edit_lock_ttl_minutes()),
    'is_mine', l.user_id = auth.uid(),
    'lost_reason', (select lock_lost_reason from drafts d
                    where d.school_id = p_school and d.owner_id = auth.uid()
                      and d.status in ('open','submitted','conflicted')))
  from (select 1) x left join edit_locks l on l.school_id = p_school
  left join profiles p on p.user_id = l.user_id
  where is_member(p_school);
$$;
```
```sql
create function open_draft_for_caller(p_school uuid) returns uuid
language plpgsql security definer set search_path = public as $$
declare v_id uuid;
begin
  if not can_edit_any(p_school) then raise exception 'FORBIDDEN' using errcode = '42501'; end if;
  select id into v_id from drafts
   where school_id = p_school and owner_id = auth.uid() and status = 'open';
  if v_id is not null then return v_id; end if;
  perform 1 from schools where id = p_school for update;          -- serialises numbering
  insert into drafts (school_id, number, owner_id, base_version)
  values (p_school,
          (select coalesce(max(number), 0) + 1 from drafts where school_id = p_school),
          auth.uid(),
          (select coalesce(max(version), 0) from site_versions where school_id = p_school))
  returning id into v_id;
  return v_id;
end $$;
```
Callers with no active membership are refused (`can_edit_any`). A user whose draft is `submitted` or `conflicted` hits the one-open-draft unique index and must recall, discard or resolve it first.

## 2. Authorising a target (one place for every permission rule)

```sql
create function assert_can_change(p_school uuid, p_table text, p_row_id uuid, p_field text, p_op change_op)
returns void language plpgsql stable security definer set search_path = public as $$
declare t editable_tables; v_section section_key;
begin
  select * into t from editable_tables where table_name = p_table;
  if not found then raise exception 'Table % is not editable', p_table using errcode = '42501'; end if;
  if p_field is not null and (p_field = any (denylisted_fields(p_table))
     or not column_exists(p_table, p_field)) then
    raise exception 'Field %.% is not editable', p_table, p_field using errcode = '42501';
  end if;
  if exists (select 1 from editable_field_overrides
             where table_name = p_table and field = p_field and platform_only) and not is_platform_admin() then
    raise exception 'Only a platform admin can change %', p_field using errcode = '42501';
  end if;
  if p_op in ('archive','restore') and not t.has_archive then
    raise exception 'Table % cannot be archived', p_table using errcode = '22023';
  end if;
  case t.permission
    when 'admin'      then if not can_publish(p_school) then raise exception 'FORBIDDEN' using errcode = '42501'; end if;
    when 'any_editor' then if not can_edit_any(p_school) then raise exception 'FORBIDDEN' using errcode = '42501'; end if;
    when 'section'    then
      v_section := resolve_target_section(p_school, p_table, p_row_id, p_field);
      if not can_edit(p_school, v_section) then
        raise exception 'FORBIDDEN' using errcode = '42501';
      end if;
  end case;
end $$;
```
`resolve_target_section(school, table, row, field) returns section_key` is `select section from editable_tables where table_name = p_table` for now. **Ticket 08 replaces it with `create or replace`** to add the documents case below. Not built in this ticket.

**Documents** (ticket 08) are the one table whose section depends on a value. The documents branch of `resolve_target_section` resolves the effective `type` (the pending `type` value in the caller's draft, else the live row's, else the type being created) and maps it through `document_type_sections` (ticket 06). A coach may create `athletics_form` documents; changing the type to `book_list` then requires the `documents` section. `delete` also requires the row to be archived in the effective view or created in this draft ("Archive before deleting").

## 3. record_change

```sql
create function record_change(p_school uuid, p_op change_op, p_table text, p_row_id uuid,
                              p_field text default null, p_value jsonb default null)
returns uuid language plpgsql security definer set search_path = public as $$
declare v_draft uuid; v_current jsonb; v_base jsonb; v_id uuid; v_prev draft_changes;
begin
  perform assert_can_change(p_school, p_table, p_row_id, p_field, p_op);
  v_draft := open_draft_for_caller(p_school);
  perform acquire_edit_lock(p_school, v_draft);            -- raises LOCKED when someone else is editing
  p_value := nullif(p_value, 'null'::jsonb);                        -- JSON null = SQL NULL
  perform assert_value_castable(p_table, p_field, p_value, p_op);   -- jsonb_populate_record cast check, no NOT NULL / CHECK

  v_current := effective_value(v_draft, p_table, p_row_id, p_field);
  if p_op = 'update' and v_current is not distinct from p_value then return null; end if;   -- no-op blur

  select * into v_prev from draft_changes
   where draft_id = v_draft and table_name = p_table and row_id = p_row_id
     and field is not distinct from p_field and state = 'pending' order by seq desc limit 1;
  v_base := coalesce(v_prev.base_value, live_value(p_table, p_row_id, p_field));

  insert into draft_changes (draft_id, school_id, seq, op, table_name, row_id, field,
                             old_value, base_value, new_value, created_by)
  values (v_draft, p_school, next_seq(v_draft), p_op, p_table, p_row_id, p_field,
          v_current, v_base, p_value, auth.uid())
  returning id into v_id;

  perform link_dependencies(v_id);
  update edit_locks set last_activity_at = now() where school_id = p_school;
  return v_id;
end $$;
```
- `next_seq(draft)` = `coalesce(max(seq),0)+1` taken **after** locking the draft row (`select … from drafts where id = … for update`) so concurrent calls cannot collide on `unique (draft_id, seq)`.
- **Deferred to ticket 08:** when the field is `publish_at` on `announcements` and the draft has no pending/live `expires_at`, `record_change` records a second change for `expires_at = publish_at + announcement_default_expiry_days()` as an explicit second `insert`. Ticket 08 adds it with `create or replace`.
- Helpers (all internal):
  - `denylisted_fields(table) returns text[]`: `id, school_id, created_at, created_by, updated_at, updated_by, published_at, archived_at`, plus `uploaded_by, path, bucket, mime_type, size_bytes, width, height` for `media`.
  - `column_exists(table, column) returns boolean`: `information_schema.columns` in schema `public`.
  - `assert_value_castable(table, field, value, op)`: for `update` runs `jsonb_populate_record(null::<table>, jsonb_build_object(field, value))`, for `create` the whole object (cast errors surface; NOT NULL and CHECK are not applied); other ops do nothing.
  - `live_value(table, row, field)`: `to_jsonb(t) -> field` from the live row (key column from the registry), `NULL` when the row or field is absent; JSON null normalised to SQL NULL.
  - `effective_value(draft, table, row, field)`: `new_value` of the latest `pending` change of that field in the draft, else `live_value`.
  - `next_seq(draft)`: `select ... from drafts where id = p_draft for update`, then `coalesce(max(seq), 0) + 1`.
- `record_changes(p_school, p_changes jsonb) returns uuid[]` loops over an array of `{op, table, row_id, field, value}` inside one transaction (all-or-nothing). Used for: creating a row with its initial fields, the brand colour triple (`brand_primary`, `brand_accent`, `theme_tokens`), and drag-reorder (many `sort_order` updates).

### link_dependencies
```sql
create function link_dependencies(p_change uuid) returns void
language plpgsql security definer set search_path = public as $$
declare c draft_changes;
begin
  select * into c from draft_changes where id = p_change;
  insert into change_dependencies (change_id, depends_on_change_id)
  select c.id, d.id from draft_changes d
  where d.draft_id = c.draft_id and d.state = 'pending' and d.id <> c.id and d.seq < c.seq
    and (
      -- same field, earlier
      (d.table_name = c.table_name and d.row_id = c.row_id and d.field is not distinct from c.field)
      -- creation of this very row
      or (d.op = 'create' and d.table_name = c.table_name and d.row_id = c.row_id)
      -- creation of any row referenced inside this value
      or (d.op = 'create' and c.new_value is not null
          and c.new_value::text ilike '%' || d.row_id::text || '%'))
  on conflict do nothing;
end $$;
```
The `ilike` scan is deliberately generic: it avoids a per-table foreign-key map. It is safe because ids are random uuids (collision is impossible in practice) and a test asserts a child item referencing a new parent gets the dependency.

## 4. Undo and restore
```sql
create function undo_change(p_change uuid) returns void
language plpgsql security definer set search_path = public as $$
declare c draft_changes; v_dependents int;
begin
  select * into c from draft_changes where id = p_change for update;
  perform assert_owner_holds_lock(c.draft_id);              -- owner + active lock, else FORBIDDEN / LOCKED
  if c.state <> 'pending' then raise exception 'Change is not pending' using errcode = '22023'; end if;
  select count(*) into v_dependents from change_dependencies cd
    join draft_changes d on d.id = cd.change_id
   where cd.depends_on_change_id = p_change and d.state = 'pending';
  if v_dependents > 0 then
    raise exception 'HAS_DEPENDENTS' using errcode = 'P0001', detail = v_dependents::text;
  end if;
  update draft_changes set state = 'undone' where id = p_change;
  update edit_locks set last_activity_at = now() where school_id = c.school_id;
end $$;

create function restore_to_change(p_change uuid) returns uuid[]
language plpgsql security definer set search_path = public as $$
declare c draft_changes; v_ids uuid[];
begin
  select * into c from draft_changes where id = p_change;
  perform assert_owner_holds_lock(c.draft_id);
  with undone as (
    update draft_changes set state = 'undone'
     where draft_id = c.draft_id and seq > c.seq and state = 'pending' returning id)
  select array_agg(id) into v_ids from undone;
  update edit_locks set last_activity_at = now() where school_id = c.school_id;
  return coalesce(v_ids, '{}');
end $$;
```
"Restore" keeps the removed changes as `undone` (hidden by default, available under "show undone") instead of hard-deleting them, so the audit trail survives. A nightly job (ticket 28) hard-deletes `undone` changes of finished drafts after 30 days. The warning modal lists the pending changes with `seq > target`, which the client already has.

`assert_owner_holds_lock(draft)`: `FORBIDDEN` unless the caller owns the draft; `LOCKED` unless `edit_locks` holds the school for the caller with `last_activity_at` inside the TTL.

## 5. Submit, send back, discard
`submit_draft(draft)` (ticket 33 changes the signature to `submit_draft(draft, note default null)`, storing `submit_note` and clearing `review_note`): owner only; status `open → submitted`; sets `submitted_at`; releases the owner's lock. Refuses empty drafts and drafts with a `conflicted` change. `send_back_draft(draft, note)`: `can_publish`; `submitted → open`, stores `review_note`. `recall_draft(draft)`: owner only; `submitted → open`, clears `submitted_at`; refused if the draft is `conflicted`; the lock is not taken by the recall: the owner re-acquires it on their next change, or with `acquire_lock` (ticket 33). pgTAP: owner can recall, another editor cannot, recalled draft accepts new changes, admin sees it leave the Approvals list. `discard_draft(draft)`: owner or `can_publish`; all pending changes → `undone`, status `discarded`, lock released.

## 6. publish_changes

```sql
create function publish_changes(p_draft uuid, p_change_ids uuid[], p_dry_run boolean default false)
returns jsonb language plpgsql security definer set search_path = public as $$
declare d drafts; v_sel uuid[]; v_missing uuid[]; c draft_changes; v_version int;
        v_errors jsonb := '[]';
begin
  select * into d from drafts where id = p_draft for update;
  if not can_publish(d.school_id) then raise exception 'FORBIDDEN' using errcode = '42501'; end if;
  if not ((d.status = 'open' and d.owner_id = auth.uid()) or d.status = 'submitted') then
    raise exception 'Draft cannot be published in state %', d.status using errcode = '22023';
  end if;

  select coalesce(array_agg(id), '{}') into v_sel from draft_changes
   where id = any (p_change_ids) and draft_id = p_draft and state = 'pending';
  if cardinality(v_sel) = 0 then
    raise exception 'Nothing selected to publish' using errcode = '22023';
  end if;

  -- 1. selection must be closed under dependencies
  select array_agg(distinct dep) into v_missing from (
    select cd.depends_on_change_id dep from change_dependencies cd
    join draft_changes x on x.id = cd.depends_on_change_id
    where cd.change_id = any (v_sel) and x.state = 'pending' and x.id <> all (v_sel)) q;
  if v_missing is not null then
    raise exception 'DEPENDENCY_MISSING' using errcode = 'P0001', detail = to_jsonb(v_missing)::text;
  end if;

  -- 2. apply in order (own subtransaction per change when dry-running, to collect every error)
  set constraints all deferred;
  for c in select * from draft_changes where id = any (v_sel) order by seq loop
    begin
      perform apply_change(c);
    exception when others then
      v_errors := v_errors || jsonb_build_object('change_id', c.id, 'table', c.table_name,
                  'row_id', c.row_id, 'field', c.field, 'code', sqlstate, 'message', sqlerrm);
      if not p_dry_run then raise; end if;                -- real publish: abort and roll back everything
    end;
  end loop;

  -- 3. deferred constraints (lunch completeness etc.) fire here so the failure is catchable
  begin
    set constraints all immediate;
  exception when others then
    v_errors := v_errors || jsonb_build_object('change_id', null, 'code', sqlstate, 'message', sqlerrm);
    if not p_dry_run then raise; end if;
  end;

  if p_dry_run then
    -- never returns: P0DRY rolls back every write; validate_publish turns the message into the result
    raise exception using errcode = 'P0DRY',
      message = jsonb_build_object('ok', jsonb_array_length(v_errors) = 0, 'errors', v_errors)::text;
  end if;
```
**Dry run must not persist anything.** `validate_publish(draft, ids) returns jsonb` calls `publish_changes(..., true)` inside `begin ... exception when sqlstate 'P0DRY' then return sqlerrm::jsonb; end`. The exception block's subtransaction rolls back all applied writes and only the JSON survives. Check that no live row changed after a dry run.

Continuing a real publish after step 3:
```sql
  select coalesce(max(version), 0) + 1 into v_version from site_versions where school_id = d.school_id;
  insert into site_versions (school_id, version, draft_id, published_by, change_count)
  values (d.school_id, v_version, p_draft, auth.uid(), cardinality(v_sel));
  update draft_changes set state = 'published', published_in = v_version
   where id = any (v_sel);
  update drafts set status = case when exists (select 1 from draft_changes
                                  where draft_id = p_draft and state = 'pending')
                                  then d.status else 'published' end,
         updated_at = now() where id = p_draft;
  delete from edit_locks where draft_id = p_draft
    and not exists (select 1 from drafts where id = p_draft and status in ('open', 'submitted'));
  insert into activity_log (school_id, user_id, action, table_name, summary)
  values (d.school_id, auth.uid(), 'publish', 'drafts',
          format('Published %s changes (version %s)', cardinality(v_sel), v_version));
  return jsonb_build_object('version', v_version, 'published', cardinality(v_sel),
                            'merge', merge_open_drafts(d.school_id, p_draft));
end $$;
```
Dry run vs real publish: in a real publish a failing change re-raises and rolls back everything; in a dry run each change runs in its own subtransaction so every error is collected. `merge_open_drafts` takes `(school, published_draft)`; the version argument in the original was unused. When the draft ends `published`, its lock is released.

A `delete` is only applied when the live row is archived (or was created in the same publish), enforcing "archive before delete" server-side as well.

### apply_change (one place that writes live tables)
```sql
create function apply_change(c draft_changes) returns void
language plpgsql security definer set search_path = public as $$
declare t editable_tables; v_key text; v_rows int;
begin
  select * into t from editable_tables where table_name = c.table_name;
  perform set_config('app.actor_id', c.created_by::text, true);    -- audit columns record the editor, not the publisher
  v_key := t.key_column;
  case c.op
    when 'create' then
      execute format($f$insert into %1$I select * from jsonb_populate_record(null::%1$I,
                       $1 || jsonb_build_object(%2$L, $2, 'school_id', $3))$f$, c.table_name, v_key)
        using c.new_value, c.row_id, c.school_id;
    when 'update' then
      execute format($f$update %1$I set %2$I = (jsonb_populate_record(null::%1$I,
                       jsonb_build_object(%2$L, $1))).%2$I where %3$I = $2 and school_id = $3$f$,
                     c.table_name, c.field, v_key)
        using c.new_value, c.row_id, c.school_id;
    when 'archive' then execute format('update %I set archived_at = now() where %I = $1 and school_id = $2', c.table_name, v_key) using c.row_id, c.school_id;
    when 'restore' then execute format('update %I set archived_at = null where %I = $1 and school_id = $2', c.table_name, v_key) using c.row_id, c.school_id;
    when 'delete'  then execute format('delete from %I where %I = $1 and school_id = $2 and %s', c.table_name, v_key,
                          case when t.has_archive then 'archived_at is not null' else 'true' end) using c.row_id, c.school_id;
  end case;
  get diagnostics v_rows = row_count;                               -- EXECUTE does not set FOUND
  perform set_config('app.actor_id', '', true);                     -- later statements use auth.uid() again
  if v_rows = 0 and c.op <> 'create' then
    raise exception 'Row % in % no longer exists', c.row_id, c.table_name using errcode = 'P0002';
  end if;
end $$;
```
The `update` template's `where` clause uses `$2` for the row id and `$3` for the school id, with three `using` arguments (fixed from the original, which used `$3` for the key column). Properties that make this safe: table and column names come only from the registry and are quoted with `%I`; `school_id` is overwritten from the draft, so a client cannot create or edit rows in another school; values are cast by Postgres through `jsonb_populate_record`.

## 7. merge_open_drafts (three-way, per field)

For every other draft of the school in `open`/`submitted` and each of its `pending` changes (latest per field):

| Live now (L) vs base (B) vs draft value (T) | Result |
|---|---|
| `L = B` | keep, untouched |
| `L = T` (someone published the same value) | change → `dropped` |
| `L ≠ B` and `L ≠ T` | change → `conflicted`; draft → `conflicted` |
| row deleted live and change is `update`/`archive` | `conflicted` (cannot keep) |
| row deleted live and change is `delete` | `dropped` |
| `create` | untouched (a clash on a unique column shows up as a publish error on that item) |

Returns `{checked, dropped, conflicted_drafts: [draft ids]}`. Conflicting drafts get `review_note = null` and the admin view lists each clash with the published value beside the draft value.

### resolve_conflict(change, choice)
`can_publish` only. `'keep_mine'`: sets the change's `base_value` to the current live value and `state = 'pending'` (it will overwrite on publish); not allowed when the row no longer exists. `'use_published'`: `state = 'dropped'`. When a draft has no `conflicted` changes left, its status returns to `submitted` if `submitted_at is not null`, else `open`.

## 8. copy_lunch_week_to_draft
**Moved to ticket 09-lunch** (needs the lunch tables). Signature and behaviour unchanged: `copy_lunch_week_to_draft(p_source uuid, p_target_monday date) returns uuid`, requires `can_edit(school, 'lunch')`, records a week, 5 days and their items as `create` changes through `record_changes`, and fails with "A menu already exists for that week".

## 9. Verification (tests paused)
Project `CLAUDE.md` pauses tests: no pgTAP files. Verify with a throwaway SQL smoke script (not committed) run as the `*@dev.local` seed users, covering every group in `qa.md`. The pgTAP areas from the original ticket (lock, record, dependencies, publish, merge) return when tests resume; the content tickets add the documents, announcement-default and lunch-copy cases.
