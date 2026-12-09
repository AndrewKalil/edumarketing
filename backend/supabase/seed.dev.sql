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

-- Announcements (25) -------------------------------------------------------
-- Current/Live (8): publish_at in the past, expires_at auto-set +30 days (still future)
insert into announcements (id, school_id, slug, title, body_md, publish_at, is_pinned) values
  ('a0000000-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000001',
   'welcome-back-fall','Welcome Back – Fall Semester 2026',
   'We are thrilled to welcome all students and families back for the fall semester. School begins at 8:00 AM sharp on Monday. Please review the updated drop-off procedures in the parent handbook.',
   '2026-11-01T08:00:00Z', true),
  ('a0000000-0000-0000-0000-000000000002','10000000-0000-0000-0000-000000000001',
   'parent-teacher-conferences','Parent–Teacher Conferences – Sign Up Now',
   'Conferences will be held on 25–26 November. Book your slot through the school portal. Each session is 15 minutes; please arrive on time.',
   '2026-11-05T10:00:00Z', false),
  ('a0000000-0000-0000-0000-000000000003','10000000-0000-0000-0000-000000000001',
   'chapel-schedule-update','Chapel Schedule Update',
   'The Wednesday morning chapel will move to the main hall starting this week due to renovation work in the auditorium. Students should report directly to the main hall at 7:50 AM.',
   '2026-11-07T09:00:00Z', false),
  ('a0000000-0000-0000-0000-000000000004','10000000-0000-0000-0000-000000000001',
   'school-photo-day','School Photo Day – 20 November',
   'Individual and class photos will be taken on Thursday. Students should wear their full dress uniform. Order forms are available at the front office.',
   '2026-11-10T08:00:00Z', false),
  ('a0000000-0000-0000-0000-000000000005','10000000-0000-0000-0000-000000000001',
   'thanksgiving-lunch-menu','Thanksgiving Lunch Menu',
   'The canteen will serve a special Thanksgiving menu on the 26th. Turkey, stuffing, sweet potato, and pumpkin pie will be available. Regular menu returns on the 27th.',
   '2026-11-12T07:00:00Z', false),
  ('a0000000-0000-0000-0000-000000000006','10000000-0000-0000-0000-000000000001',
   'lost-property-reminder','Lost Property Collection Reminder',
   'The lost property box in the main foyer is overflowing. Please ask your child to check for items. All uncollected items will be donated to charity at the end of term.',
   '2026-11-14T08:30:00Z', false),
  ('a0000000-0000-0000-0000-000000000007','10000000-0000-0000-0000-000000000001',
   'sports-day-results','Sports Day Results',
   'Congratulations to the Blue team for winning Sports Day 2026 with 487 points. Full results and photos have been uploaded to the school gallery.',
   '2026-11-15T16:00:00Z', false),
  ('a0000000-0000-0000-0000-000000000008','10000000-0000-0000-0000-000000000001',
   'library-book-fair','Library Book Fair',
   'The annual Book Fair opens Monday 18 November and runs through Friday the 22nd. Parents are welcome during dismissal hours. Proceeds support the library fund.',
   '2026-11-17T08:00:00Z', false)
on conflict (id) do nothing;

-- Scheduled (3): publish_at in the future
insert into announcements (id, school_id, slug, title, body_md, publish_at, is_pinned) values
  ('a0000000-0000-0000-0000-000000000009','10000000-0000-0000-0000-000000000001',
   'christmas-concert-2026','Christmas Concert 2026',
   'The annual Christmas Concert will be held on 12 December at 7:00 PM in the main auditorium. Tickets are free but seats are limited — RSVP through the parent portal by 5 December.',
   '2026-11-25T08:00:00Z', false),
  ('a0000000-0000-0000-0000-000000000010','10000000-0000-0000-0000-000000000001',
   'end-of-term-assembly','End of Term Assembly',
   'The end of term assembly will be held on 19 December at 10:00 AM. All parents and guardians are welcome to attend. Dress code for students is full dress uniform.',
   '2026-12-01T08:00:00Z', false),
  ('a0000000-0000-0000-0000-000000000011','10000000-0000-0000-0000-000000000001',
   'january-reopen-date','School Reopens 12 January 2027',
   'The spring semester begins on Monday 12 January. Students should arrive no later than 7:50 AM. Updated supply lists will be distributed before the break.',
   '2026-12-10T08:00:00Z', false)
on conflict (id) do nothing;

-- Expired (5): publish_at was 60–90 days ago; trigger auto-sets expires_at to 30–60 days ago
insert into announcements (id, school_id, slug, title, body_md, publish_at, is_pinned) values
  ('a0000000-0000-0000-0000-000000000012','10000000-0000-0000-0000-000000000001',
   'back-to-school-night','Back to School Night Recap',
   'Thank you to all the families who attended Back to School Night. The presentation slides have been emailed to all registered parents.',
   '2026-09-05T08:00:00Z', false),
  ('a0000000-0000-0000-0000-000000000013','10000000-0000-0000-0000-000000000001',
   'fee-payment-deadline-q1','Fee Payment Deadline – Q1',
   'First quarter fee payments were due by 15 September. Accounts with outstanding balances will be contacted by the bursar office. Contact finance@sunland.edu for queries.',
   '2026-09-08T08:00:00Z', false),
  ('a0000000-0000-0000-0000-000000000014','10000000-0000-0000-0000-000000000001',
   'hurricane-closure','School Closure – Hurricane Warning',
   'School will be closed on Wednesday and Thursday due to the hurricane warning. Remote learning packets will be sent by email. Stay safe, Sunland families!',
   '2026-09-15T06:00:00Z', false),
  ('a0000000-0000-0000-0000-000000000015','10000000-0000-0000-0000-000000000001',
   'homecoming-week','Homecoming Week Schedule',
   'Homecoming Week activities will run 20–24 October. See the full schedule attached. Spirit wear is encouraged every day, and the homecoming dance is on Friday at 7 PM.',
   '2026-10-01T08:00:00Z', false),
  ('a0000000-0000-0000-0000-000000000016','10000000-0000-0000-0000-000000000001',
   'uniform-sale-october','Second Hand Uniform Sale',
   'The PTA is running a second-hand uniform sale on 10 October from 3:00–5:00 PM in the main hall. All items are priced at $5 or under.',
   '2026-10-05T08:00:00Z', false)
on conflict (id) do nothing;

-- Post kinds (ticket 55): a photo-only post (no title, no text) and a text-only post with no slug typed.
-- The photo reuses a seeded lunch image; the row is skipped when that image is not in this database.
insert into announcements (id, school_id, slug, title, body_md, image_media_id, publish_at, is_pinned)
select 'a0000000-0000-0000-0000-000000000030','10000000-0000-0000-0000-000000000001','post-20261201',null,null,m.id,
       '2026-12-01T09:00:00Z', false
from media m where m.path like '%hot-dog-2000.png' limit 1
on conflict (id) do nothing;

-- Home welcome (ticket 63): the one announcement shown as the welcome block after the student leadership strip.
-- The photo is the principal's seeded portrait; without that image the post still seeds, just with no photo.
insert into announcements (id, school_id, slug, title, subtitle, body_md, image_media_id, publish_at, expires_at, is_pinned, is_welcome)
values ('a0000000-0000-0000-0000-000000000031','10000000-0000-0000-0000-000000000001','welcome-ms-kellie-brown',
  'Welcome, Ms. Kellie Brown',
  'Sunland welcomes Ms. Kellie Brown as our new principal for the 2026–27 school year.',
  E'Ms. Brown brings vision, dedication and wide experience in education leadership, and a commitment to helping every student grow in spirit, mind and purpose.

[A short welcome message from Ms. Brown to families, in her own words.]

[Meet our leadership team](/about#leadership)',
  (select m.id from media m where m.path like '%kellie-2000.jpg' limit 1),
  '2026-12-01T09:00:00Z', '2027-12-01T09:00:00Z', false, true)
on conflict (id) do nothing;

-- Archived (9): archived_at set; varied dates
insert into announcements (id, school_id, slug, title, body_md, publish_at, is_pinned, archived_at) values
  ('a0000000-0000-0000-0000-000000000017','10000000-0000-0000-0000-000000000001',
   'road-closure-2026','Road Closure Notice – Main Entrance',
   'The main entrance road will be closed for resurfacing from 1–5 August. Please use the rear entrance via Oak Street during this period.',
   '2026-07-25T08:00:00Z', false, '2026-08-06T08:00:00Z'),
  ('a0000000-0000-0000-0000-000000000018','10000000-0000-0000-0000-000000000001',
   'summer-reading-list','Summer Reading List 2026',
   'The required and recommended summer reading lists are now available on the school website. All students in Grades 7–12 must complete at least one required title.',
   '2026-06-15T08:00:00Z', false, '2026-08-25T08:00:00Z'),
  ('a0000000-0000-0000-0000-000000000019','10000000-0000-0000-0000-000000000001',
   'track-team-tryouts-2026','Track Team Tryouts',
   'Tryouts for the 2026–2027 track season will be held on 25 August. Please report to the athletics field at 3:30 PM. Bring appropriate footwear and a water bottle.',
   '2026-08-15T08:00:00Z', false, '2026-09-01T08:00:00Z'),
  ('a0000000-0000-0000-0000-000000000020','10000000-0000-0000-0000-000000000001',
   'pta-meeting-aug','PTA Meeting – August',
   'The first PTA meeting of the year will be held on 28 August at 6:30 PM in the library. All parents and guardians are welcome.',
   '2026-08-20T08:00:00Z', false, '2026-09-01T08:00:00Z'),
  ('a0000000-0000-0000-0000-000000000021','10000000-0000-0000-0000-000000000001',
   'science-fair-registration','Science Fair Registration Open',
   'Registration for the 2027 Science Fair is now open. Students in Grades 5–12 may submit a project proposal by 30 November. See your science teacher for the entry form.',
   '2026-10-20T08:00:00Z', false, '2026-11-10T08:00:00Z'),
  ('a0000000-0000-0000-0000-000000000022','10000000-0000-0000-0000-000000000001',
   'pta-meeting-oct','PTA Meeting – October',
   'The October PTA meeting will be held on 23 October at 6:30 PM. The agenda includes budget review and the Christmas Concert fundraising proposal.',
   '2026-10-14T08:00:00Z', false, '2026-10-24T08:00:00Z'),
  ('a0000000-0000-0000-0000-000000000023','10000000-0000-0000-0000-000000000001',
   'early-dismissal-oct','Early Dismissal – 31 October',
   'School will dismiss at 1:00 PM on 31 October for teacher in-service. After-care will operate on its normal schedule. Please arrange early pick-up if needed.',
   '2026-10-24T08:00:00Z', false, '2026-11-01T08:00:00Z'),
  ('a0000000-0000-0000-0000-000000000024','10000000-0000-0000-0000-000000000001',
   'volleyball-state-champs','Volleyball Team Wins State Championship',
   'Congratulations to our varsity volleyball team for winning the State Championship for the second year in a row! The school community is incredibly proud.',
   '2026-10-28T16:00:00Z', true, '2026-11-10T08:00:00Z'),
  ('a0000000-0000-0000-0000-000000000025','10000000-0000-0000-0000-000000000001',
   'curriculum-night-recap','Curriculum Night Recap',
   'Thank you for the excellent turnout at Curriculum Night. For families who could not attend, recordings of each session are available on the parent portal for 30 days.',
   '2026-10-30T08:00:00Z', false, '2026-11-12T08:00:00Z')
on conflict (id) do nothing;

-- Events, terms, documents, lunch, uniforms and people: the real Sunland content lives in backend/seed-assets/*, loaded by config.toml after this file.
-- Documents, lunch, uniforms and people also need their files: pnpm seed:files.

commit;
