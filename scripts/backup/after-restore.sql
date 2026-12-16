-- Run after restoring roles, schema and data. The dump covers `public`, so these objects in other schemas
-- are not in it. Each mirrors a migration: keep them in step.

-- 20260101000200_tenancy_access.sql, 20260101006200_invitation_accept.sql
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();
create trigger on_auth_user_confirmed after update on auth.users
  for each row execute function public.mark_invitation_accepted();

-- 20260101001800_storage.sql
create policy storage_members_insert on storage.objects for insert to authenticated
  with check (bucket_id in ('images', 'documents')
              and public.storage_path_school(name) is not null
              and public.can_edit_any(public.storage_path_school(name)));
create policy storage_admins_delete on storage.objects for delete to authenticated
  using (bucket_id in ('images', 'documents')
         and public.storage_path_school(name) is not null
         and public.can_publish(public.storage_path_school(name)));

-- 20260101006600_rebuild_state.sql, 20260101006700_housekeeping.sql
create extension if not exists pg_cron;
create extension if not exists pg_net;
select cron.schedule('rebuild-tick', '* * * * *', $$select public.call_trigger_rebuild('tick')$$);
select cron.schedule('rebuild-daily', '0 9 * * *', $$select public.call_trigger_rebuild('daily')$$);
select cron.schedule('purge-messages', '15 3 * * *', 'select public.purge_old_messages()');
select cron.schedule('purge-undone', '30 3 * * *', 'select public.purge_undone_changes()');
