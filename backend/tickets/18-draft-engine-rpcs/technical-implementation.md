# Ticket 18 — Technical implementation

Structure: many small functions, each doing one thing, composed by the public RPCs. No function over about 60 lines; if one grows, split it.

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
`open_draft_for_caller(school)` returns the caller's open draft, creating one (`number = coalesce(max,0)+1`, `base_version` = latest `site_versions.version`) if none. It also refuses callers with no active membership.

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
      v_section := case when p_table = 'documents'
                        then document_target_section(p_school, p_row_id, p_field)   -- see below
                        else t.section end;
      if not can_edit(p_school, v_section)
         and not (p_table = 'documents' and can_edit(p_school, 'documents')) then
        raise exception 'FORBIDDEN' using errcode = '42501';
      end if;
  end case;
end $$;
```
**Documents** are the one table whose section depends on a value. `document_target_section` resolves the effective `type` (the pending `type` value in the caller's draft, else the live row's, else the type being created) and maps it through `document_type_sections` (ticket 06). A coach may create `athletics_form` documents; changing the type to `book_list` then requires the `documents` section. `delete` also requires the row to be archived in the effective view or created in this draft ("Archive before deleting").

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
          v_current, v_base, announcement_expiry_default(p_table, p_field, p_value, v_draft, p_row_id), auth.uid())
  returning id into v_id;

  perform link_dependencies(v_id);
  update edit_locks set last_activity_at = now() where school_id = p_school;
  return v_id;
end $$;
```
- `next_seq(draft)` = `coalesce(max(seq),0)+1` taken **after** locking the draft row (`select … from drafts where id = … for update`) so concurrent calls cannot collide on `unique (draft_id, seq)`.
- `announcement_expiry_default(...)`: when the field is `publish_at` on `announcements` and the draft has no pending/live `expires_at`, record a second change for `expires_at = publish_at + announcement_default_expiry_days()`, so the form shows the default immediately (ticket 08). It is implemented as an explicit second `insert` inside `record_change`, not a hidden side effect in a helper; the name above is a placeholder for that branch.
- `record_changes(p_school, p_changes jsonb)` loops over an array of `{op, table, row_id, field, value}` inside one transaction (all-or-nothing). Used for: creating a row with its initial fields, the brand colour triple (`brand_primary`, `brand_accent`, `theme_tokens`), and drag-reorder (many `sort_order` updates).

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

## 5. Submit, send back, discard
`submit_draft(draft)`: owner only; status `open → submitted`; sets `submitted_at`; releases the owner's lock. Refuses empty drafts and drafts with a `conflicted` change. `send_back_draft(draft, note)`: `can_publish`; `submitted → open`, stores `review_note`. `recall_draft(draft)`: owner only; `submitted → open`, clears `submitted_at`; refused if the draft is `conflicted`; the owner re-acquires the lock on their next change (or immediately if free). pgTAP: owner can recall, another editor cannot, recalled draft accepts new changes, admin sees it leave the Approvals list. `discard_draft(draft)`: owner or `can_publish`; all pending changes → `undone`, status `discarded`, lock released.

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

  -- 1. selection must be closed under dependencies
  select array_agg(distinct dep) into v_missing from (
    select cd.depends_on_change_id dep from change_dependencies cd
    join draft_changes x on x.id = cd.depends_on_change_id
    where cd.change_id = any (p_change_ids) and x.state = 'pending' and x.id <> all (p_change_ids)) q;
  if v_missing is not null then
    raise exception 'DEPENDENCY_MISSING' using errcode = 'P0001', detail = to_jsonb(v_missing)::text;
  end if;

  -- 2. apply in order (own subtransaction per change when dry-running, to collect every error)
  perform set_config('app.publishing', 'true', true);
  for c in select * from draft_changes where id = any (p_change_ids) and draft_id = p_draft
           and state = 'pending' order by seq loop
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
    return jsonb_build_object('ok', jsonb_array_length(v_errors) = 0, 'errors', v_errors);   -- caller wraps in a rolled-back txn
  end if;
  ...
```
**Dry run must not persist anything.** Implement the dry-run entry point as a separate wrapper `validate_publish(draft, ids)` that calls `publish_changes(..., true)` inside a `begin … raise exception 'DRY_RUN_ROLLBACK'; exception when sqlstate 'P0DRY' then return …` block, so the subtransaction rolls back all applied writes and only the returned JSON survives. Test that no live row changed after a dry run.

Continuing a real publish after step 3:
```sql
  select coalesce(max(version), 0) + 1 into v_version from site_versions where school_id = d.school_id;
  insert into site_versions (school_id, version, draft_id, published_by, change_count)
  values (d.school_id, v_version, p_draft, auth.uid(), cardinality(p_change_ids));
  update draft_changes set state = 'published', published_in = v_version
   where id = any (p_change_ids) and draft_id = p_draft and state = 'pending';
  update drafts set status = case when exists (select 1 from draft_changes
                                  where draft_id = p_draft and state = 'pending')
                                  then d.status else 'published' end,
         updated_at = now() where id = p_draft;
  insert into activity_log (school_id, user_id, action, table_name, summary)
  values (d.school_id, auth.uid(), 'publish', 'drafts',
          format('Published %s changes (version %s)', cardinality(p_change_ids), v_version));
  return jsonb_build_object('version', v_version, 'published', cardinality(p_change_ids),
                            'merge', merge_open_drafts(d.school_id, p_draft, v_version));
end $$;
```
A `delete` is only applied when the live row is archived (or was created in the same publish), enforcing "archive before delete" server-side as well.

### apply_change (one place that writes live tables)
```sql
create function apply_change(c draft_changes) returns void
language plpgsql security definer set search_path = public as $$
declare t editable_tables; v_key text;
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
  if not found and c.op <> 'create' then
    raise exception 'Row % in % no longer exists', c.row_id, c.table_name using errcode = 'P0002';
  end if;
end $$;
```
Fix the placeholder `$3` in the `update` template while implementing (the `where` clause uses `$2` for the row id and `$3` for the school id; pass three parameters). Properties that make this safe: table and column names come only from the registry and are quoted with `%I`; `school_id` is overwritten from the draft, so a client cannot create or edit rows in another school; values are cast by Postgres through `jsonb_populate_record`.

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
```sql
create function copy_lunch_week_to_draft(p_source uuid, p_target_monday date) returns uuid
```
Requires `can_edit(school, 'lunch')`. Reads the source week, its 5 days and their items, then records (as the caller, via `record_changes`) a `create` for a new week (`copied_from_week_id = p_source`), 5 `create` days (`is_no_lunch`, `note` copied), and a `create` per item, all with fresh uuids. Fails with "A menu already exists for that week" if the target Monday exists live or in the caller's pending creates. The new week appears as a draft the editor can inspect, edit, undo or restore.

## 9. Tests (pgTAP, one file per area)

**`0018_lock.test.sql`**: first change takes the lock; second user's change raises `LOCKED` with `expires_at`; after faking time (`update edit_locks set last_activity_at = now() - interval '16 minutes'`) the second user acquires it and the first draft gets `lock_lost_reason = 'expired'`; `release_lock` frees it; admin `take_over_lock` works and flags the displaced draft `taken_over`; editor `take_over_lock` is forbidden; `get_lock_status` shape.

**`0018_record.test.sql`**: section matrix (`lunch_a` may record lunch, not events; `editor_a` all sections; `outsider` none); `school_branding` needs `can_publish`; `theme_overrides` platform only; media alt edit by any member; unknown table/field and denylisted field (`school_id`, `id`, `created_by`) rejected; uncastable value (`starts_at = 'banana'`) rejected; no-op blur returns null and writes nothing; `base_value` is the live value at first touch and stays fixed across later changes; documents: `coach_a` can create `athletics_form` and cannot create `book_list`; delete of a live non-archived row rejected; announcement `publish_at` records the default `expires_at` change.

**`0018_dependencies.test.sql`**: item created under a newly created week depends on the week create; later field edit depends on the earlier edit; undo of an edit with a later edit → `HAS_DEPENDENTS` with count; undo of the latest edit works and `effective_value` returns the earlier value; undo of a `create` with a pending child → blocked; `restore_to_change` marks only `seq > target` undone, returns their ids, leaves earlier ones pending, is blocked for someone without the lock.

**`0018_publish.test.sql`**: `editor_a` cannot publish; `admin_a` can publish own open draft and a submitted draft, not another user's open draft; selection missing a dependency → `DEPENDENCY_MISSING`; partial publish leaves unselected changes `pending` and draft not `published`; full publish sets draft `published`, bumps `site_versions` (1, 2, …), stamps `created_by` with the editor (not the admin), writes one `publish` activity row; a failing constraint (student without consent) rolls back **every** change and reports the change id; lunch week with four days fails at the deferred check and rolls back; `school_id` smuggled inside a `create` value is overwritten with the draft's school; `validate_publish` returns all attributable errors and leaves live tables untouched.

**`0018_merge.test.sql`**: drafts A and B both edit different fields of one event → publishing A leaves B pending; both edit the same field to different values → B `conflicted`, A published; both set the same value → B's change `dropped`; A archives+deletes a row that B edited → B `conflicted`; `submit_draft` on a conflicted draft refused; `resolve_conflict('use_published')` drops the change and returns the draft to `open`/`submitted`; `resolve_conflict('keep_mine')` makes the next publish overwrite; `keep_mine` on a deleted row refused.

**`0018_lunch_copy.test.sql`**: copy produces creates for 1 week + 5 days + N items in the caller's draft; target week that exists → error; publishing the copy yields a valid, complete week.
