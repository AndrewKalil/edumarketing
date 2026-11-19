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

insert into school_branding (school_id, brand_primary, brand_accent, wordmark_line1, wordmark_line2) values
  ('10000000-0000-0000-0000-000000000001', '#1f4e79', '#c9a227', 'Sunland',      'Baptist Academy'),
  ('10000000-0000-0000-0000-000000000002', '#7a1f3d', null,      'Demo',         'Academy'),
  ('10000000-0000-0000-0000-000000000003', '#444444', null,      'Closed',       'School')
on conflict (school_id) do nothing;

insert into school_profiles (school_id) values
  ('10000000-0000-0000-0000-000000000001'),
  ('10000000-0000-0000-0000-000000000002'),
  ('10000000-0000-0000-0000-000000000003')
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

commit;
