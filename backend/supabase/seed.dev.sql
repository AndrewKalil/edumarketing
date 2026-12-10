-- LOCAL DEV ONLY. Dev accounts and sample schools so the admin app can be exercised.
-- Password for every dev user: "password" (local stack only).
-- The real content seed (ticket 21-seed) will replace the school rows below.
-- Idempotent: safe to run again against a database that already has this data.

do $$ begin
  if current_setting('app.env', true) = 'production' then
    raise exception 'seed.dev.sql must never run in production';
  end if;
end $$;

begin;

-- Schools -------------------------------------------------------------------
insert into schools (id, slug, name, short_name, plan, is_active) values
  ('10000000-0000-0000-0000-000000000001', 'sunland',       'Sunland Baptist Academy', 'Sunland', 'tier1', true),
  ('10000000-0000-0000-0000-000000000002', 'demo-academy',  'Demo Academy',            'Demo',    'tier1', true),
  ('10000000-0000-0000-0000-000000000003', 'closed-school', 'Closed School',           'Closed',  'tier1', false)
on conflict (id) do nothing;

insert into school_domains (hostname, school_id, is_primary) values
  ('localhost',       '10000000-0000-0000-0000-000000000001', true),
  ('demo.localhost',  '10000000-0000-0000-0000-000000000002', true)
on conflict (hostname) do nothing;

-- Sunland carries its approved palette; it applies while the brand colours equal the pinned ones.
insert into school_branding (school_id, brand_primary, brand_accent, theme_overrides, wordmark_line1, wordmark_line2) values
  ('10000000-0000-0000-0000-000000000001', '#173F2A', '#B8892B',
   '{"--color-primary":"#173F2A","--color-primary-hover":"#0E2A1B","--color-primary-deep":"#0E2A1B","--color-accent":"#B8892B","--color-accent-light":"#D9C08A","--color-accent-dark":"#6B5A2E","--color-tint-1":"#E3EFE6","--color-tint-1-border":"#CFE0D4","--color-tint-2":"#F3F5F4","--color-ink":"#1A1F1C","--color-ink-2":"#3A4540","--color-muted":"#5A6560","--color-line":"#DCE3DE","--color-placeholder-bg":"#EEF0EF","--color-placeholder-border":"#A9B6AE","--color-on-primary-soft":"#E3EFE6","--color-footer-text":"#D3E2D8","--color-footer-base":"#B5CABC"}',
   'Sunland', 'Baptist Academy'),
  ('10000000-0000-0000-0000-000000000002', '#7a1f3d', null, '{}', 'Demo',   'Academy'),
  ('10000000-0000-0000-0000-000000000003', '#444444', null, '{}', 'Closed', 'School')
on conflict (school_id) do nothing;

insert into school_profiles (school_id, admissions_year_label) values
  ('10000000-0000-0000-0000-000000000001', '2027–28'),
  ('10000000-0000-0000-0000-000000000002', null),
  ('10000000-0000-0000-0000-000000000003', null)
on conflict (school_id) do nothing;

-- Users ---------------------------------------------------------------------
insert into auth.users (
  id, instance_id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
  confirmation_token, recovery_token, email_change, email_change_token_new
) values
  ('00000000-0000-0000-0000-0000000000a1', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
   'platform@dev.local', crypt('password', gen_salt('bf')), now(),
   '{"provider":"email","providers":["email"]}', '{"full_name":"Platform Admin"}', now(), now(), '', '', '', ''),
  ('00000000-0000-0000-0000-0000000000a2', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
   'admin@dev.local', crypt('password', gen_salt('bf')), now(),
   '{"provider":"email","providers":["email"]}', '{"full_name":"School Admin"}', now(), now(), '', '', '', ''),
  ('00000000-0000-0000-0000-0000000000a3', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
   'editor@dev.local', crypt('password', gen_salt('bf')), now(),
   '{"provider":"email","providers":["email"]}', '{"full_name":"Editor"}', now(), now(), '', '', '', ''),
  ('00000000-0000-0000-0000-0000000000a4', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
   'canteen@dev.local', crypt('password', gen_salt('bf')), now(),
   '{"provider":"email","providers":["email"]}', '{"full_name":"Canteen Lead"}', now(), now(), '', '', '', ''),
  ('00000000-0000-0000-0000-0000000000a5', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
   'coach@dev.local', crypt('password', gen_salt('bf')), now(),
   '{"provider":"email","providers":["email"]}', '{"full_name":"Coach"}', now(), now(), '', '', '', ''),
  ('00000000-0000-0000-0000-0000000000a6', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
   'nobody@dev.local', crypt('password', gen_salt('bf')), now(),
   '{"provider":"email","providers":["email"]}', '{"full_name":"Nobody"}', now(), now(), '', '', '', ''),
  ('00000000-0000-0000-0000-0000000000a7', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
   'multi@dev.local', crypt('password', gen_salt('bf')), now(),
   '{"provider":"email","providers":["email"]}', '{"full_name":"Shared Staff"}', now(), now(), '', '', '', '')
on conflict (id) do nothing;

insert into auth.identities (id, user_id, provider_id, provider, identity_data, last_sign_in_at, created_at, updated_at)
select u.id, u.id, u.id::text, 'email',
       jsonb_build_object('sub', u.id::text, 'email', u.email, 'email_verified', true),
       now(), now(), now()
from auth.users u
where u.email like '%@dev.local'
on conflict do nothing;

-- Access --------------------------------------------------------------------
insert into platform_admins (user_id) values ('00000000-0000-0000-0000-0000000000a1')
on conflict do nothing;

insert into school_members (id, school_id, user_id, role) values
  ('20000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000a2', 'school_admin'),
  ('20000000-0000-0000-0000-000000000003', '10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000a3', 'editor'),
  ('20000000-0000-0000-0000-000000000004', '10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000a4', 'section_editor'),
  ('20000000-0000-0000-0000-000000000005', '10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000a5', 'section_editor'),
  ('20000000-0000-0000-0000-000000000007', '10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000a7', 'editor'),
  ('20000000-0000-0000-0000-000000000008', '10000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-0000000000a7', 'school_admin'),
  ('20000000-0000-0000-0000-000000000009', '10000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-0000000000a2', 'school_admin')
on conflict (id) do nothing;

insert into member_sections (member_id, section) values
  ('20000000-0000-0000-0000-000000000004', 'lunch'),
  ('20000000-0000-0000-0000-000000000005', 'athletics'),
  ('20000000-0000-0000-0000-000000000005', 'events')
on conflict do nothing;

-- Sample content (seed date: 2026-11-19) ------------------------------------
-- Enough rows to demonstrate sticky scroll on the list pages.

-- School year (required for terms; also wires the sidebar year display) ----
insert into school_years (id, school_id, label, starts_on, ends_on, is_current, sort_order) values
  ('50000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001',
   '2026–2027', '2026-08-01', '2027-06-30', true, 1)
on conflict (id) do nothing;

-- Announcements: the real welcome post lives in backend/seed-assets/announcements, loaded after People so the principal's portrait exists.

-- Events, terms, documents, lunch, uniforms and people: the real Sunland content lives in backend/seed-assets/*, loaded by config.toml after this file.
-- Documents, lunch, uniforms and people also need their files: pnpm seed:files.

commit;
