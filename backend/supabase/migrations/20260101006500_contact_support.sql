-- Ticket 24-edge-contact. Helpers for the contact edge function and its email retry job.
-- Both are callable only with the service role.

create function contact_recent_count(p_school uuid, p_ip_hash text) returns int
language sql stable security definer set search_path = public as $$
  select count(*)::int from messages
  where school_id = p_school and ip_hash = p_ip_hash and created_at > now() - interval '1 hour'
$$;

create function unsent_messages(p_limit int default 50)
returns setof messages language sql stable security definer set search_path = public as $$
  select * from messages
  where not was_emailed and created_at > now() - interval '3 days'
  order by created_at limit p_limit
$$;

revoke all on function contact_recent_count(uuid, text), unsent_messages(int)
  from public, anon, authenticated;
