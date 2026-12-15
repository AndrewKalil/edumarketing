-- Hosted Supabase projects do not auto-grant EXECUTE on functions to service_role (local does).
-- Edge Functions call RPCs as service_role (contact_recent_count, unsent_messages, rebuild_claim_*,
-- platform_health, purge_*), and those RPCs revoke everyone else, so they failed with a 500 on hosted.
-- Mirrors 20260101011600_hosted_table_grants.sql for functions. anon and authenticated are not touched.
grant execute on all functions in schema public to service_role;
alter default privileges for role postgres in schema public grant execute on functions to service_role;
