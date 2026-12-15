-- Ticket 69-portal-link-columns. Parent and teacher portal addresses, set by staff in Settings.
alter table school_profiles
  add column parent_portal_url text check (parent_portal_url is null or parent_portal_url ~ '^https?://'),
  add column teacher_portal_url text check (teacher_portal_url is null or teacher_portal_url ~ '^https?://');
