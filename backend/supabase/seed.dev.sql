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

-- Events (25) ---------------------------------------------------------------
-- Upcoming (12): starts_at > 2026-11-19
insert into events (id, school_id, title, starts_at, ends_at, is_all_day, place, category, description_md) values
  ('e0000000-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000001',
   'Thanksgiving Break Begins','2026-11-26T17:00:00Z',null,false,'School Campus','holiday',
   'School closes for Thanksgiving break. Students return on Monday 1 December.'),
  ('e0000000-0000-0000-0000-000000000002','10000000-0000-0000-0000-000000000001',
   'Grade 10 Exam – Mathematics','2026-11-27T08:00:00Z','2026-11-27T10:00:00Z',false,'Main Hall','exam',
   'End of term mathematics examination for Grade 10. Bring your calculator and pencils.'),
  ('e0000000-0000-0000-0000-000000000003','10000000-0000-0000-0000-000000000001',
   'Chapel Service – Advent Week 1','2026-11-28T07:50:00Z','2026-11-28T08:40:00Z',false,'Main Auditorium','chapel',
   'First Advent chapel service. Guest speaker: Pastor James Moreau.'),
  ('e0000000-0000-0000-0000-000000000004','10000000-0000-0000-0000-000000000001',
   'Girls Basketball vs Eastwood','2026-12-02T16:00:00Z','2026-12-02T18:00:00Z',false,'Athletics Center','athletics',
   'Home game against Eastwood Academy. Parents and students welcome to attend.'),
  ('e0000000-0000-0000-0000-000000000005','10000000-0000-0000-0000-000000000001',
   'Grade 11 Exam – English Literature','2026-12-03T08:00:00Z','2026-12-03T11:00:00Z',false,'Main Hall','exam',
   'End of term English Literature examination for Grade 11.'),
  ('e0000000-0000-0000-0000-000000000006','10000000-0000-0000-0000-000000000001',
   'PTA Meeting – December','2026-12-04T18:30:00Z','2026-12-04T20:00:00Z',false,'Library','school',
   'Monthly PTA meeting. Agenda items include Christmas Concert logistics and the new playground proposal.'),
  ('e0000000-0000-0000-0000-000000000007','10000000-0000-0000-0000-000000000001',
   'Middle School Science Fair','2026-12-05T09:00:00Z','2026-12-05T14:00:00Z',false,'Gymnasium','school',
   'Students in Grades 6–8 present their science fair projects. Parents are welcome from 11 AM onward.'),
  ('e0000000-0000-0000-0000-000000000008','10000000-0000-0000-0000-000000000001',
   'Chapel Service – Advent Week 2','2026-12-05T07:50:00Z','2026-12-05T08:40:00Z',false,'Main Auditorium','chapel',
   'Second Advent chapel service. Theme: Hope.'),
  ('e0000000-0000-0000-0000-000000000009','10000000-0000-0000-0000-000000000001',
   'Christmas Concert 2026','2026-12-12T19:00:00Z','2026-12-12T21:00:00Z',false,'Main Auditorium','school',
   'The annual Christmas Concert featuring the school choir, band, and drama department. Free admission; seats are limited.'),
  ('e0000000-0000-0000-0000-000000000010','10000000-0000-0000-0000-000000000001',
   'Boys Soccer State Qualifier','2026-12-13T10:00:00Z','2026-12-13T12:00:00Z',false,'Sports Field','athletics',
   'State qualifier match. Supporters welcome. Wear school colors!'),
  ('e0000000-0000-0000-0000-000000000011','10000000-0000-0000-0000-000000000001',
   'Last Day of Term – Early Dismissal','2026-12-19T12:00:00Z',null,false,'School Campus','school',
   'Last day of the fall term. School dismisses at noon. Have a wonderful Christmas break!'),
  ('e0000000-0000-0000-0000-000000000012','10000000-0000-0000-0000-000000000001',
   'Spring Semester Begins','2027-01-12T08:00:00Z',null,false,'School Campus','school',
   'First day of the spring semester. All students should arrive by 7:50 AM.')
on conflict (id) do nothing;

-- Past (10): starts_at before 2026-11-19
insert into events (id, school_id, title, starts_at, ends_at, is_all_day, place, category, description_md) values
  ('e0000000-0000-0000-0000-000000000013','10000000-0000-0000-0000-000000000001',
   'Opening Assembly 2026–2027','2026-08-18T08:00:00Z','2026-08-18T09:00:00Z',false,'Main Auditorium','school',
   'Welcome back assembly for all students and staff. Principal address and prize-giving.'),
  ('e0000000-0000-0000-0000-000000000014','10000000-0000-0000-0000-000000000001',
   'Labor Day – No School','2026-09-07T00:00:00Z',null,true,'School Campus','holiday',
   'School is closed for Labor Day.'),
  ('e0000000-0000-0000-0000-000000000015','10000000-0000-0000-0000-000000000001',
   'Grade 9 Field Trip – Natural History Museum','2026-09-18T07:30:00Z','2026-09-18T16:00:00Z',false,'Natural History Museum','school',
   'Grade 9 students visit the Natural History Museum as part of the biology curriculum. Permission forms required.'),
  ('e0000000-0000-0000-0000-000000000016','10000000-0000-0000-0000-000000000001',
   'Chapel Service – Term Kickoff','2026-09-02T07:50:00Z','2026-09-02T08:40:00Z',false,'Main Auditorium','chapel',
   'Opening chapel service for the new school year. Theme: Courage.'),
  ('e0000000-0000-0000-0000-000000000017','10000000-0000-0000-0000-000000000001',
   'Cross Country Invitational','2026-10-03T07:00:00Z','2026-10-03T12:00:00Z',false,'Riverside Park','athletics',
   'Sunland hosts the annual Cross Country Invitational. Eight schools competing.'),
  ('e0000000-0000-0000-0000-000000000018','10000000-0000-0000-0000-000000000001',
   'Fall PSAT Day','2026-10-14T08:00:00Z','2026-10-14T13:00:00Z',false,'Main Hall','exam',
   'Grade 10 and 11 students sit the PSAT. Grades 9 and 12 follow modified schedule.'),
  ('e0000000-0000-0000-0000-000000000019','10000000-0000-0000-0000-000000000001',
   'Homecoming Dance','2026-10-24T19:00:00Z','2026-10-24T22:00:00Z',false,'Gymnasium','other',
   'Annual Homecoming Dance. Formal attire required. Tickets $20 at the door.'),
  ('e0000000-0000-0000-0000-000000000020','10000000-0000-0000-0000-000000000001',
   'Grandparents Day','2026-11-07T09:00:00Z','2026-11-07T12:00:00Z',false,'School Campus','school',
   'Grandparents and special guests are invited to visit classrooms and join students for morning tea.'),
  ('e0000000-0000-0000-0000-000000000021','10000000-0000-0000-0000-000000000001',
   'Veterans Day Assembly','2026-11-11T09:00:00Z','2026-11-11T10:00:00Z',false,'Main Auditorium','chapel',
   'Annual assembly honoring veterans. Guest speakers from the local veterans association.'),
  ('e0000000-0000-0000-0000-000000000022','10000000-0000-0000-0000-000000000001',
   'Sports Day 2026','2026-11-14T08:00:00Z','2026-11-14T16:00:00Z',true,'Athletics Field','athletics',
   'All-day sports day for the whole school. Teams compete in track, field, and relay events.')
on conflict (id) do nothing;

-- Archived (3)
insert into events (id, school_id, title, starts_at, is_all_day, category, archived_at) values
  ('e0000000-0000-0000-0000-000000000023','10000000-0000-0000-0000-000000000001',
   'Cancelled – Grade 8 Drama Night','2026-10-15T18:30:00Z',false,'school','2026-10-10T12:00:00Z'),
  ('e0000000-0000-0000-0000-000000000024','10000000-0000-0000-0000-000000000001',
   'Postponed – Swim Meet','2026-11-01T08:00:00Z',false,'athletics','2026-10-28T12:00:00Z'),
  ('e0000000-0000-0000-0000-000000000025','10000000-0000-0000-0000-000000000001',
   'Cancelled – Winter Dance','2026-12-06T19:00:00Z',false,'other','2026-11-30T12:00:00Z')
on conflict (id) do nothing;

commit;
