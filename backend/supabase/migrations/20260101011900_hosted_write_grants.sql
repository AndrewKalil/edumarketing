-- Hosted projects do not grant write privileges to the API roles by default (local does), so the admin's direct writes
-- failed with 42501 "permission denied for table media". Grant only the tables that have an RLS write policy for
-- authenticated; the policy stays the gate. Everything else is written through RPCs.
grant insert on media to authenticated;
grant update on profiles to authenticated;
grant insert, update, delete on invitations, member_sections, school_domains, school_members, schools to authenticated;
