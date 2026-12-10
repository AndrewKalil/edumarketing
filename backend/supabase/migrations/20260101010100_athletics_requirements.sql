-- Ticket 61-athletics-requirements-columns. The Joining a team section of the athletics page is
-- switched on and written by staff in Settings. Off by default.
alter table school_profiles
  add column show_athletics_requirements boolean not null default false,
  add column athletics_requirements_md text;
