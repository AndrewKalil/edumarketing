-- Ticket 28-backups-and-keepalive (moved from 26-edge-health). Proxy for the platform dashboard, so the
-- service-role key never reaches a browser.

create function platform_health() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not is_platform_admin() then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;

  return jsonb_build_object(
    'rebuild', jsonb_build_object(
      'pendingSchools', (select count(*) from rebuild_state where pending),
      'lastFiredAt', (select max(last_fired_at) from rebuild_state),
      'lastStatus', (select last_status from rebuild_state order by last_fired_at desc nulls last limit 1),
      'consecutiveFailures', (select coalesce(max(consecutive_failures), 0) from rebuild_state)),
    'lastBackup', (select to_jsonb(s) from platform_status s where key = 'last_backup'),
    'lastRestoreDrill', (select to_jsonb(s) from platform_status s where key = 'last_restore_drill'));
end $$;
revoke all on function platform_health() from public, anon;
grant execute on function platform_health() to authenticated;
