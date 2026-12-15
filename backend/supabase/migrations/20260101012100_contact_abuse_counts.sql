-- Abuse limits for the public contact form. One call returns everything the contact edge function needs
-- to decide whether to accept a message, so the thresholds live in the function's constants.
-- Counts cover the last 24 hours for one school. Callable only with the service role.

create function contact_abuse_counts(p_school uuid, p_ip_hash text, p_email text, p_body text)
returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'ip_hour', count(*) filter (where ip_hash = p_ip_hash and created_at > now() - interval '1 hour'),
    'ip_day', count(*) filter (where ip_hash = p_ip_hash),
    'email_hour', count(*) filter (where lower(email) = lower(p_email) and created_at > now() - interval '1 hour'),
    'school_hour', count(*) filter (where created_at > now() - interval '1 hour'),
    'school_emailed_day', count(*) filter (where was_emailed),
    'is_duplicate', coalesce(bool_or(lower(email) = lower(p_email) and body = p_body), false)
  )
  from messages
  where school_id = p_school and created_at > now() - interval '1 day'
$$;

revoke all on function contact_abuse_counts(uuid, text, text, text) from public, anon, authenticated;
grant execute on function contact_abuse_counts(uuid, text, text, text) to service_role;
