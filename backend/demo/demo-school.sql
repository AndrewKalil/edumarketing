-- Demo Academy: fictional school for the Help screenshots (ticket 70-demo-school). Staging or local only, never production.
-- Every statement is limited to the demo school id. Safe to run again. Accounts first: node demo/demo-users.mjs
begin;

insert into schools (id, slug, name, short_name, plan, timezone) values
  ('10000000-0000-0000-0000-000000000002', 'demo-academy', 'Demo Academy', 'Demo', 'tier1', 'America/Nassau')
on conflict (id) do nothing;
insert into school_profiles (school_id) values ('10000000-0000-0000-0000-000000000002') on conflict do nothing;
insert into school_branding (school_id, brand_primary, brand_accent, theme_tokens, wordmark_line1, wordmark_line2)
values ('10000000-0000-0000-0000-000000000002', '#1f3a5f', '#c8772e', '{}'::jsonb, 'Demo', 'Academy')
on conflict (school_id) do update set brand_primary = excluded.brand_primary, brand_accent = excluded.brand_accent;
insert into rebuild_state (school_id) values ('10000000-0000-0000-0000-000000000002') on conflict do nothing;
update school_profiles set motto = 'Learn, grow, belong', address = '1 Example Road, Sample Town', phone = '000-555-0100',
  email = 'office@example.com', office_hours = 'Monday to Friday, 8:00 am to 4:00 pm', admissions_year_label = '2027–2028'
  where school_id = '10000000-0000-0000-0000-000000000002';

delete from site_versions where school_id = '10000000-0000-0000-0000-000000000002';
delete from drafts where school_id = '10000000-0000-0000-0000-000000000002';
delete from edit_locks where school_id = '10000000-0000-0000-0000-000000000002';
delete from activity_log where school_id = '10000000-0000-0000-0000-000000000002';
delete from messages where school_id = '10000000-0000-0000-0000-000000000002';
delete from gallery_photos where school_id = '10000000-0000-0000-0000-000000000002';
delete from gallery_categories where school_id = '10000000-0000-0000-0000-000000000002';
delete from achievements where school_id = '10000000-0000-0000-0000-000000000002';
delete from course_grades where school_id = '10000000-0000-0000-0000-000000000002';
delete from person_courses where school_id = '10000000-0000-0000-0000-000000000002';
delete from courses where school_id = '10000000-0000-0000-0000-000000000002';
delete from course_categories where school_id = '10000000-0000-0000-0000-000000000002';
delete from grades where school_id = '10000000-0000-0000-0000-000000000002';
delete from timetable_slots where school_id = '10000000-0000-0000-0000-000000000002';
delete from timetable_schedules where school_id = '10000000-0000-0000-0000-000000000002';
delete from about_reasons where school_id = '10000000-0000-0000-0000-000000000002';
delete from history_items where school_id = '10000000-0000-0000-0000-000000000002';
delete from principles where school_id = '10000000-0000-0000-0000-000000000002';
delete from admission_steps where school_id = '10000000-0000-0000-0000-000000000002';
delete from admission_dates where school_id = '10000000-0000-0000-0000-000000000002';
delete from required_documents where school_id = '10000000-0000-0000-0000-000000000002';
delete from fees where school_id = '10000000-0000-0000-0000-000000000002';
delete from payment_methods where school_id = '10000000-0000-0000-0000-000000000002';
delete from honours where school_id = '10000000-0000-0000-0000-000000000002';
delete from events where school_id = '10000000-0000-0000-0000-000000000002';
delete from teams where school_id = '10000000-0000-0000-0000-000000000002';
delete from announcements where school_id = '10000000-0000-0000-0000-000000000002';
delete from uniform_options where school_id = '10000000-0000-0000-0000-000000000002';
delete from uniform_groups where school_id = '10000000-0000-0000-0000-000000000002';
delete from lunch_items where school_id = '10000000-0000-0000-0000-000000000002';
delete from lunch_days where school_id = '10000000-0000-0000-0000-000000000002';
delete from lunch_weeks where school_id = '10000000-0000-0000-0000-000000000002';
delete from documents where school_id = '10000000-0000-0000-0000-000000000002';
delete from terms where school_id = '10000000-0000-0000-0000-000000000002';
delete from people where school_id = '10000000-0000-0000-0000-000000000002';
update divisions set parent_id = null, leader_person_id = null where school_id = '10000000-0000-0000-0000-000000000002';
delete from divisions where school_id = '10000000-0000-0000-0000-000000000002';

-- Members (accounts are created by demo-users.mjs).
insert into school_members (id, school_id, user_id, role) values
  ('20000000-0000-0000-0000-0000000000d1', '10000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-0000000000d1', 'school_admin'),
  ('20000000-0000-0000-0000-0000000000d2', '10000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-0000000000d2', 'editor'),
  ('20000000-0000-0000-0000-0000000000d3', '10000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-0000000000d3', 'section_editor') on conflict (id) do nothing;
insert into member_sections (member_id, section) values
  ('20000000-0000-0000-0000-0000000000d3', 'athletics'),
  ('20000000-0000-0000-0000-0000000000d3', 'events') on conflict do nothing;
insert into school_years (id, school_id, label, starts_on, ends_on, is_current, theme_text, theme_reference, sort_order, published_at)
values ('50000000-0000-0000-0000-0000000000d1', '10000000-0000-0000-0000-000000000002', '2026–2027', '2026-08-01', '2027-06-30', true, 'Growing together', 'A demo theme', 1, now())
on conflict (id) do update set theme_text = excluded.theme_text, theme_reference = excluded.theme_reference, is_current = true;
insert into media (id, school_id, bucket, path, mime_type, size_bytes, width, height, alt_text, uploaded_by) values
  ('de000000-0000-4000-8000-000100000001', '10000000-0000-0000-0000-000000000002', 'images', '10000000-0000-0000-0000-000000000002/2026/de000000-0000-4000-8000-000100000001-library-2000.webp', 'image/webp', 20328, 2000, 1333, 'A blue drawing of hills under an orange sun', '00000000-0000-0000-0000-0000000000d1'),
  ('de000000-0000-4000-8000-000100000002', '10000000-0000-0000-0000-000000000002', 'images', '10000000-0000-0000-0000-000000000002/2026/de000000-0000-4000-8000-000100000002-garden-2000.webp', 'image/webp', 19662, 2000, 1333, 'A green drawing of hills under a yellow sun', '00000000-0000-0000-0000-0000000000d1'),
  ('de000000-0000-4000-8000-000100000003', '10000000-0000-0000-0000-000000000002', 'images', '10000000-0000-0000-0000-000000000002/2026/de000000-0000-4000-8000-000100000003-science-2000.webp', 'image/webp', 17580, 2000, 1333, 'A purple drawing of hills under a teal sun', '00000000-0000-0000-0000-0000000000d1'),
  ('de000000-0000-4000-8000-000100000004', '10000000-0000-0000-0000-000000000002', 'images', '10000000-0000-0000-0000-000000000002/2026/de000000-0000-4000-8000-000100000004-sports-2000.webp', 'image/webp', 17908, 2000, 1333, 'A red drawing of hills under a peach sun', '00000000-0000-0000-0000-0000000000d1'),
  ('de000000-0000-4000-8000-000100000005', '10000000-0000-0000-0000-000000000002', 'images', '10000000-0000-0000-0000-000000000002/2026/de000000-0000-4000-8000-000100000005-music-2000.webp', 'image/webp', 19088, 2000, 1333, 'A blue drawing of hills under a pink sun', '00000000-0000-0000-0000-0000000000d1'),
  ('de000000-0000-4000-8000-000100000006', '10000000-0000-0000-0000-000000000002', 'images', '10000000-0000-0000-0000-000000000002/2026/de000000-0000-4000-8000-000100000006-lunch-2000.webp', 'image/webp', 15368, 2000, 1333, 'A brown drawing of hills under a green sun', '00000000-0000-0000-0000-0000000000d1') on conflict (id) do update set size_bytes = excluded.size_bytes;
insert into media (id, school_id, bucket, path, mime_type, size_bytes, uploaded_by) values
  ('de000000-0000-4000-8000-000200000001', '10000000-0000-0000-0000-000000000002', 'documents', '10000000-0000-0000-0000-000000000002/2026/de000000-0000-4000-8000-000200000001-handbook.pdf', 'application/pdf', 934, '00000000-0000-0000-0000-0000000000d1'),
  ('de000000-0000-4000-8000-000200000002', '10000000-0000-0000-0000-000000000002', 'documents', '10000000-0000-0000-0000-000000000002/2026/de000000-0000-4000-8000-000200000002-uniform_guide.pdf', 'application/pdf', 934, '00000000-0000-0000-0000-0000000000d1'),
  ('de000000-0000-4000-8000-000200000003', '10000000-0000-0000-0000-000000000002', 'documents', '10000000-0000-0000-0000-000000000002/2026/de000000-0000-4000-8000-000200000003-application_form.pdf', 'application/pdf', 934, '00000000-0000-0000-0000-0000000000d1'),
  ('de000000-0000-4000-8000-000200000004', '10000000-0000-0000-0000-000000000002', 'documents', '10000000-0000-0000-0000-000000000002/2026/de000000-0000-4000-8000-000200000004-calendar.pdf', 'application/pdf', 934, '00000000-0000-0000-0000-0000000000d1') on conflict (id) do update set size_bytes = excluded.size_bytes;
insert into documents (id, school_id, name, type, school_year_id, file_media_id, sort_order, published_at) values
  ('de000000-0000-4000-8000-000300000001', '10000000-0000-0000-0000-000000000002', 'Student handbook', 'handbook', '50000000-0000-0000-0000-0000000000d1', 'de000000-0000-4000-8000-000200000001', 1, now()),
  ('de000000-0000-4000-8000-000300000002', '10000000-0000-0000-0000-000000000002', 'Uniform guide', 'uniform_guide', '50000000-0000-0000-0000-0000000000d1', 'de000000-0000-4000-8000-000200000002', 2, now()),
  ('de000000-0000-4000-8000-000300000003', '10000000-0000-0000-0000-000000000002', 'Application form', 'application_form', '50000000-0000-0000-0000-0000000000d1', 'de000000-0000-4000-8000-000200000003', 3, now()),
  ('de000000-0000-4000-8000-000300000004', '10000000-0000-0000-0000-000000000002', 'School calendar', 'calendar', '50000000-0000-0000-0000-0000000000d1', 'de000000-0000-4000-8000-000200000004', 4, now());
insert into announcements (id, school_id, slug, title, body_md, image_media_id, publish_at, expires_at, is_pinned, published_at, archived_at) values
  ('de000000-0000-4000-8000-000400000001', '10000000-0000-0000-0000-000000000002', 'open-house', 'Open house this term', 'Families are welcome to visit classrooms and meet the teachers.', 'de000000-0000-4000-8000-000100000001', now() + interval '-3 days', now() + interval '30 days', true, now(), null),
  ('de000000-0000-4000-8000-000400000002', '10000000-0000-0000-0000-000000000002', 'library-week', 'Library week begins', 'Bring a favourite book to share with your class.', 'de000000-0000-4000-8000-000100000002', now() + interval '-1 days', now() + interval '20 days', false, now(), null),
  ('de000000-0000-4000-8000-000400000003', '10000000-0000-0000-0000-000000000002', 'winter-concert', 'Winter concert tickets', 'Tickets will be available at the school office.', 'de000000-0000-4000-8000-000100000005', now() + interval '10 days', now() + interval '45 days', false, now(), null),
  ('de000000-0000-4000-8000-000400000004', '10000000-0000-0000-0000-000000000002', 'sports-day-results', 'Sports day results', 'Thank you to everyone who came to cheer.', 'de000000-0000-4000-8000-000100000004', now() + interval '-60 days', now() + interval '-30 days', false, now(), null),
  ('de000000-0000-4000-8000-000400000005', '10000000-0000-0000-0000-000000000002', 'old-notice', 'Old parking notice', 'The front car park has reopened.', null, now() + interval '-90 days', now() + interval '-60 days', false, now(), now() + interval '-50 days');
insert into events (id, school_id, title, starts_at, ends_at, category, place, sort_order, published_at) values
  ('de000000-0000-4000-8000-000500000001', '10000000-0000-0000-0000-000000000002', 'Morning assembly', (date_trunc('month', now() at time zone 'America/Nassau') + interval '2 days 8 hours') at time zone 'America/Nassau', (date_trunc('month', now() at time zone 'America/Nassau') + interval '2 days 9 hours') at time zone 'America/Nassau', 'school', 'Main hall', 1, now()),
  ('de000000-0000-4000-8000-000500000002', '10000000-0000-0000-0000-000000000002', 'Chapel service', (date_trunc('month', now() at time zone 'America/Nassau') + interval '5 days 9 hours') at time zone 'America/Nassau', (date_trunc('month', now() at time zone 'America/Nassau') + interval '5 days 10 hours') at time zone 'America/Nassau', 'chapel', 'Chapel', 2, now()),
  ('de000000-0000-4000-8000-000500000003', '10000000-0000-0000-0000-000000000002', 'Basketball game', (date_trunc('month', now() at time zone 'America/Nassau') + interval '8 days 15 hours') at time zone 'America/Nassau', (date_trunc('month', now() at time zone 'America/Nassau') + interval '8 days 16 hours') at time zone 'America/Nassau', 'athletics', 'Gym', 3, now()),
  ('de000000-0000-4000-8000-000500000004', '10000000-0000-0000-0000-000000000002', 'Science fair', (date_trunc('month', now() at time zone 'America/Nassau') + interval '11 days 10 hours') at time zone 'America/Nassau', (date_trunc('month', now() at time zone 'America/Nassau') + interval '11 days 11 hours') at time zone 'America/Nassau', 'school', 'Science room', 4, now()),
  ('de000000-0000-4000-8000-000500000005', '10000000-0000-0000-0000-000000000002', 'Parent meeting', (date_trunc('month', now() at time zone 'America/Nassau') + interval '15 days 18 hours') at time zone 'America/Nassau', (date_trunc('month', now() at time zone 'America/Nassau') + interval '15 days 19 hours') at time zone 'America/Nassau', 'school', 'Library', 5, now()),
  ('de000000-0000-4000-8000-000500000006', '10000000-0000-0000-0000-000000000002', 'Mid-term exams', (date_trunc('month', now() at time zone 'America/Nassau') + interval '18 days 8 hours') at time zone 'America/Nassau', (date_trunc('month', now() at time zone 'America/Nassau') + interval '18 days 9 hours') at time zone 'America/Nassau', 'exam', 'Classrooms', 6, now()),
  ('de000000-0000-4000-8000-000500000007', '10000000-0000-0000-0000-000000000002', 'Soccer practice', (date_trunc('month', now() at time zone 'America/Nassau') + interval '22 days 15 hours') at time zone 'America/Nassau', (date_trunc('month', now() at time zone 'America/Nassau') + interval '22 days 16 hours') at time zone 'America/Nassau', 'athletics', 'Field', 7, now()),
  ('de000000-0000-4000-8000-000500000008', '10000000-0000-0000-0000-000000000002', 'Staff development day', (date_trunc('month', now() at time zone 'America/Nassau') + interval '25 days 8 hours') at time zone 'America/Nassau', (date_trunc('month', now() at time zone 'America/Nassau') + interval '25 days 9 hours') at time zone 'America/Nassau', 'holiday', 'Campus', 8, now());
insert into terms (id, school_id, school_year_id, name, starts_on, ends_on, midterm_note, sort_order, published_at) values
  ('de000000-0000-4000-8000-000600000001', '10000000-0000-0000-0000-000000000002', '50000000-0000-0000-0000-0000000000d1', 'Christmas', '2026-08-31', '2026-12-18', '19–23 October', 0, now()),
  ('de000000-0000-4000-8000-000600000002', '10000000-0000-0000-0000-000000000002', '50000000-0000-0000-0000-0000000000d1', 'Easter', '2027-01-11', '2027-03-25', '15–19 February', 1, now()),
  ('de000000-0000-4000-8000-000600000003', '10000000-0000-0000-0000-000000000002', '50000000-0000-0000-0000-0000000000d1', 'Summer', '2027-04-12', '2027-06-25', '17–21 May', 2, now());
insert into lunch_weeks (id, school_id, week_start, published_at) values
  ('de000000-0000-4000-8000-000700000001', '10000000-0000-0000-0000-000000000002', date_trunc('week', now() at time zone 'America/Nassau')::date, now());
insert into lunch_days (id, school_id, week_id, weekday) values
  ('de000000-0000-4000-8000-000800000001', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000700000001', 1),
  ('de000000-0000-4000-8000-000800000002', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000700000001', 2),
  ('de000000-0000-4000-8000-000800000003', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000700000001', 3),
  ('de000000-0000-4000-8000-000800000004', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000700000001', 4),
  ('de000000-0000-4000-8000-000800000005', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000700000001', 5);
insert into lunch_items (id, school_id, day_id, name, kind, price, image_media_id, sort_order) values
  ('de000000-0000-4000-8000-000900000001', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000800000001', 'Chicken and rice', 'main', 6.5, 'de000000-0000-4000-8000-000100000006', 0),
  ('de000000-0000-4000-8000-00090000000b', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000800000001', 'Fresh fruit', 'side', 1.5, null, 1),
  ('de000000-0000-4000-8000-000900000002', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000800000002', 'Pasta with tomato sauce', 'main', 6.5, 'de000000-0000-4000-8000-000100000006', 0),
  ('de000000-0000-4000-8000-00090000000c', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000800000002', 'Fresh fruit', 'side', 1.5, null, 1),
  ('de000000-0000-4000-8000-000900000003', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000800000003', 'Fish and potatoes', 'main', 6.5, 'de000000-0000-4000-8000-000100000006', 0),
  ('de000000-0000-4000-8000-00090000000d', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000800000003', 'Fresh fruit', 'side', 1.5, null, 1),
  ('de000000-0000-4000-8000-000900000004', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000800000004', 'Vegetable soup', 'main', 6.5, 'de000000-0000-4000-8000-000100000006', 0),
  ('de000000-0000-4000-8000-00090000000e', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000800000004', 'Fresh fruit', 'side', 1.5, null, 1),
  ('de000000-0000-4000-8000-000900000005', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000800000005', 'Turkey sandwich', 'main', 6.5, 'de000000-0000-4000-8000-000100000006', 0),
  ('de000000-0000-4000-8000-00090000000f', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000800000005', 'Fresh fruit', 'side', 1.5, null, 1);
insert into uniform_groups (id, school_id, label, rules_md, sort_order, published_at) values
  ('de000000-0000-4000-8000-000a00000001', '10000000-0000-0000-0000-000000000002', 'Junior school', '- White polo shirt.
- Navy shorts or skirt.', 1, now()),
  ('de000000-0000-4000-8000-000a00000002', '10000000-0000-0000-0000-000000000002', 'Senior school', '- White shirt and tie.
- Navy trousers or skirt.', 2, now());
insert into uniform_options (id, school_id, group_id, caption, image_media_id, sort_order) values
  ('de000000-0000-4000-8000-000b00000001', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000a00000001', 'Everyday uniform', 'de000000-0000-4000-8000-000100000001', 1),
  ('de000000-0000-4000-8000-000b00000002', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000a00000001', 'Sports uniform', 'de000000-0000-4000-8000-000100000004', 2),
  ('de000000-0000-4000-8000-000b00000003', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000a00000002', 'Everyday uniform', 'de000000-0000-4000-8000-000100000003', 3),
  ('de000000-0000-4000-8000-000b00000004', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000a00000002', 'Formal uniform', 'de000000-0000-4000-8000-000100000005', 4);
insert into divisions (id, school_id, parent_id, name, leader_title, sort_order, published_at) values
  ('de000000-0000-4000-8000-000c00000001', '10000000-0000-0000-0000-000000000002', null, 'Whole school', 'Principal', 0, now()),
  ('de000000-0000-4000-8000-000c00000002', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000c00000001', 'Junior school', 'Head of junior school', 1, now()),
  ('de000000-0000-4000-8000-000c00000003', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000c00000001', 'Senior school', 'Head of senior school', 2, now());
insert into people (id, school_id, category, role, full_name, gender, division_id, sort_order, published_at) values
  ('de000000-0000-4000-8000-000d00000001', '10000000-0000-0000-0000-000000000002', 'staff', 'principal', 'Alex Sample', 'unspecified', 'de000000-0000-4000-8000-000c00000001', 1, now()),
  ('de000000-0000-4000-8000-000d00000002', '10000000-0000-0000-0000-000000000002', 'staff', 'vice_principal', 'Jordan Placeholder', 'unspecified', 'de000000-0000-4000-8000-000c00000001', 2, now()),
  ('de000000-0000-4000-8000-000d00000003', '10000000-0000-0000-0000-000000000002', 'staff', 'teacher', 'Sam Example', 'unspecified', 'de000000-0000-4000-8000-000c00000002', 3, now()),
  ('de000000-0000-4000-8000-000d00000004', '10000000-0000-0000-0000-000000000002', 'staff', 'teacher', 'Casey Demo', 'unspecified', 'de000000-0000-4000-8000-000c00000003', 4, now()),
  ('de000000-0000-4000-8000-000d00000005', '10000000-0000-0000-0000-000000000002', 'staff', 'coach', 'Riley Specimen', 'unspecified', null, 5, now());
insert into people (id, school_id, category, role, full_name, gender, school_year_id, consent_recorded_at, sort_order, published_at) values
  ('de000000-0000-4000-8000-000d00000006', '10000000-0000-0000-0000-000000000002', 'student', 'head_prefect', 'Taylor Sample', 'unspecified', '50000000-0000-0000-0000-0000000000d1', now(), 0, now());
update divisions set leader_person_id = 'de000000-0000-4000-8000-000d00000001' where school_id = '10000000-0000-0000-0000-000000000002' and id = 'de000000-0000-4000-8000-000c00000001';
update divisions set leader_person_id = 'de000000-0000-4000-8000-000d00000003' where school_id = '10000000-0000-0000-0000-000000000002' and id = 'de000000-0000-4000-8000-000c00000002';
update divisions set leader_person_id = 'de000000-0000-4000-8000-000d00000004' where school_id = '10000000-0000-0000-0000-000000000002' and id = 'de000000-0000-4000-8000-000c00000003';
insert into grades (id, school_id, division_id, title, description, sort_order, published_at) values
  ('de000000-0000-4000-8000-000e00000001', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000c00000002', 'Grade 1', 'Lessons, clubs and time outdoors.', 1, now()),
  ('de000000-0000-4000-8000-000e00000002', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000c00000002', 'Grade 4', 'Lessons, clubs and time outdoors.', 2, now()),
  ('de000000-0000-4000-8000-000e00000003', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000c00000003', 'Grade 7', 'Lessons, clubs and time outdoors.', 3, now()),
  ('de000000-0000-4000-8000-000e00000004', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000c00000003', 'Grade 10', 'Lessons, clubs and time outdoors.', 4, now());
insert into course_categories (id, school_id, name, sort_order, published_at) values
  ('de000000-0000-4000-8000-000f00000001', '10000000-0000-0000-0000-000000000002', 'Languages', 0, now()),
  ('de000000-0000-4000-8000-000f00000002', '10000000-0000-0000-0000-000000000002', 'Sciences', 1, now());
insert into courses (id, school_id, category_id, name, slug, description, sort_order, published_at) values
  ('de000000-0000-4000-8000-001000000001', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000f00000001', 'English', 'english', 'An introduction for every learner.', 1, now()),
  ('de000000-0000-4000-8000-001000000002', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000f00000001', 'Spanish', 'spanish', 'An introduction for every learner.', 2, now()),
  ('de000000-0000-4000-8000-001000000003', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000f00000002', 'Biology', 'biology', 'An introduction for every learner.', 3, now()),
  ('de000000-0000-4000-8000-001000000004', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000f00000002', 'Mathematics', 'mathematics', 'An introduction for every learner.', 4, now());
insert into course_grades (id, school_id, course_id, grade_id, book_list) values
  ('de000000-0000-4000-8000-00110000000d', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-001000000001', 'de000000-0000-4000-8000-000e00000003', 'Workbook
Reader'),
  ('de000000-0000-4000-8000-00110000000e', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-001000000001', 'de000000-0000-4000-8000-000e00000004', 'Workbook
Reader'),
  ('de000000-0000-4000-8000-001100000017', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-001000000002', 'de000000-0000-4000-8000-000e00000003', 'Workbook
Reader'),
  ('de000000-0000-4000-8000-001100000018', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-001000000002', 'de000000-0000-4000-8000-000e00000004', 'Workbook
Reader'),
  ('de000000-0000-4000-8000-001100000021', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-001000000003', 'de000000-0000-4000-8000-000e00000003', 'Workbook
Reader'),
  ('de000000-0000-4000-8000-001100000022', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-001000000003', 'de000000-0000-4000-8000-000e00000004', 'Workbook
Reader'),
  ('de000000-0000-4000-8000-00110000002b', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-001000000004', 'de000000-0000-4000-8000-000e00000003', 'Workbook
Reader'),
  ('de000000-0000-4000-8000-00110000002c', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-001000000004', 'de000000-0000-4000-8000-000e00000004', 'Workbook
Reader');
insert into achievements (id, school_id, year_label, title, description, image_media_id, is_featured, sort_order, published_at) values
  ('de000000-0000-4000-8000-001200000001', '10000000-0000-0000-0000-000000000002', '2026–2027', 'Reading challenge winners', 'A demo achievement used for screenshots.', 'de000000-0000-4000-8000-000100000001', true, 1, now()),
  ('de000000-0000-4000-8000-001200000002', '10000000-0000-0000-0000-000000000002', '2026–2027', 'Regional science award', 'A demo achievement used for screenshots.', 'de000000-0000-4000-8000-000100000003', true, 2, now()),
  ('de000000-0000-4000-8000-001200000003', '10000000-0000-0000-0000-000000000002', '2026–2027', 'Community garden project', 'A demo achievement used for screenshots.', 'de000000-0000-4000-8000-000100000002', false, 3, now());
insert into timetable_schedules (id, school_id, heading, sort_order, published_at) values
  ('de000000-0000-4000-8000-001300000001', '10000000-0000-0000-0000-000000000002', 'Whole school', 0, now());
insert into timetable_slots (id, school_id, schedule_id, time_text, activity, sort_order, published_at) values
  ('de000000-0000-4000-8000-001400000000', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-001300000001', '8:00 am', 'Registration', 0, now()),
  ('de000000-0000-4000-8000-001400000001', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-001300000001', '8:15 am', 'Lessons begin', 1, now()),
  ('de000000-0000-4000-8000-001400000002', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-001300000001', '12:00 pm', 'Lunch', 2, now()),
  ('de000000-0000-4000-8000-001400000003', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-001300000001', '3:00 pm', 'Dismissal', 3, now());
insert into teams (id, school_id, name, groups_text, coach_name, image_media_id, sort_order, published_at) values
  ('de000000-0000-4000-8000-001500000001', '10000000-0000-0000-0000-000000000002', 'Basketball', 'Junior and senior', 'Riley Specimen', 'de000000-0000-4000-8000-000100000004', 1, now()),
  ('de000000-0000-4000-8000-001500000002', '10000000-0000-0000-0000-000000000002', 'Soccer', 'Junior and senior', null, 'de000000-0000-4000-8000-000100000004', 2, now()),
  ('de000000-0000-4000-8000-001500000003', '10000000-0000-0000-0000-000000000002', 'Athletics', 'Junior and senior', null, 'de000000-0000-4000-8000-000100000004', 3, now());
insert into honours (id, school_id, year_label, title, team_id, is_featured, sort_order, published_at) values
  ('de000000-0000-4000-8000-001600000001', '10000000-0000-0000-0000-000000000002', '2026–2027', 'League champions', 'de000000-0000-4000-8000-001500000001', true, 1, now()),
  ('de000000-0000-4000-8000-001600000002', '10000000-0000-0000-0000-000000000002', '2026–2027', 'Sportsmanship award', 'de000000-0000-4000-8000-001500000002', false, 2, now()),
  ('de000000-0000-4000-8000-001600000003', '10000000-0000-0000-0000-000000000002', '2026–2027', 'Relay winners', 'de000000-0000-4000-8000-001500000003', false, 3, now());
insert into admission_steps (id, school_id, title, body_md, sort_order, published_at) values
  ('de000000-0000-4000-8000-001700000001', '10000000-0000-0000-0000-000000000002', 'Visit the school', 'Call the office to arrange a tour.', 1, now()),
  ('de000000-0000-4000-8000-001700000002', '10000000-0000-0000-0000-000000000002', 'Send the form', 'Return the completed application form.', 2, now()),
  ('de000000-0000-4000-8000-001700000003', '10000000-0000-0000-0000-000000000002', 'Meet with us', 'Families meet a member of staff.', 3, now());
insert into admission_dates (id, school_id, label, date_text, sort_order, published_at) values
  ('de000000-0000-4000-8000-001800000001', '10000000-0000-0000-0000-000000000002', 'Applications open', '1 February', 1, now()),
  ('de000000-0000-4000-8000-001800000002', '10000000-0000-0000-0000-000000000002', 'Applications close', '30 April', 2, now()),
  ('de000000-0000-4000-8000-001800000003', '10000000-0000-0000-0000-000000000002', 'Offers sent', '31 May', 3, now());
insert into required_documents (id, school_id, label, sort_order, published_at) values
  ('de000000-0000-4000-8000-001900000001', '10000000-0000-0000-0000-000000000002', 'Completed application form', 1, now()),
  ('de000000-0000-4000-8000-001900000002', '10000000-0000-0000-0000-000000000002', 'Birth certificate', 2, now()),
  ('de000000-0000-4000-8000-001900000003', '10000000-0000-0000-0000-000000000002', 'Last school report', 3, now());
insert into fees (id, school_id, level, amount_text, sort_order, published_at) values
  ('de000000-0000-4000-8000-001a00000001', '10000000-0000-0000-0000-000000000002', 'Junior school', '$1,000 per term', 1, now()),
  ('de000000-0000-4000-8000-001a00000002', '10000000-0000-0000-0000-000000000002', 'Senior school', '$1,200 per term', 2, now()),
  ('de000000-0000-4000-8000-001a00000003', '10000000-0000-0000-0000-000000000002', 'Registration', '$100 once', 3, now());
insert into payment_methods (id, school_id, title, details, sort_order, published_at) values
  ('de000000-0000-4000-8000-001b00000001', '10000000-0000-0000-0000-000000000002', 'At the school office', 'Card or cheque during office hours.', 1, now()),
  ('de000000-0000-4000-8000-001b00000002', '10000000-0000-0000-0000-000000000002', 'Bank transfer', 'Use the student name as the reference.', 2, now());
insert into about_reasons (id, school_id, title, body_md, sort_order, published_at) values
  ('de000000-0000-4000-8000-001c00000001', '10000000-0000-0000-0000-000000000002', 'Small classes', 'Teachers know every child.', 1, now()),
  ('de000000-0000-4000-8000-001c00000002', '10000000-0000-0000-0000-000000000002', 'Caring community', 'Families and staff work together.', 2, now()),
  ('de000000-0000-4000-8000-001c00000003', '10000000-0000-0000-0000-000000000002', 'Broad activities', 'Sport, music and clubs for all.', 3, now());
insert into history_items (id, school_id, year_label, body_md, sort_order, published_at) values
  ('de000000-0000-4000-8000-001d00000001', '10000000-0000-0000-0000-000000000002', '1990', 'The demo school opens with two classrooms.', 1, now()),
  ('de000000-0000-4000-8000-001d00000002', '10000000-0000-0000-0000-000000000002', '2005', 'The library is added.', 2, now()),
  ('de000000-0000-4000-8000-001d00000003', '10000000-0000-0000-0000-000000000002', '2020', 'The science room is renovated.', 3, now());
insert into principles (id, school_id, title, body_md, sort_order, published_at) values
  ('de000000-0000-4000-8000-001e00000001', '10000000-0000-0000-0000-000000000002', 'Respect', 'We listen to each other.', 1, now()),
  ('de000000-0000-4000-8000-001e00000002', '10000000-0000-0000-0000-000000000002', 'Effort', 'We try our best.', 2, now()),
  ('de000000-0000-4000-8000-001e00000003', '10000000-0000-0000-0000-000000000002', 'Kindness', 'We help one another.', 3, now());
insert into gallery_categories (id, school_id, name, sort_order, published_at) values
  ('de000000-0000-4000-8000-001f00000001', '10000000-0000-0000-0000-000000000002', 'Campus life', 0, now()),
  ('de000000-0000-4000-8000-001f00000002', '10000000-0000-0000-0000-000000000002', 'Sport', 1, now());
insert into gallery_photos (id, school_id, image_media_id, category_id, school_year_id, title, home_sort_order, sort_order, published_at) values
  ('de000000-0000-4000-8000-002000000001', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000100000001', 'de000000-0000-4000-8000-001f00000001', '50000000-0000-0000-0000-0000000000d1', 'Demo library', 1, 1, now()),
  ('de000000-0000-4000-8000-002000000002', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000100000002', 'de000000-0000-4000-8000-001f00000001', '50000000-0000-0000-0000-0000000000d1', 'Demo garden', 2, 2, now()),
  ('de000000-0000-4000-8000-002000000003', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000100000003', 'de000000-0000-4000-8000-001f00000001', '50000000-0000-0000-0000-0000000000d1', 'Demo science', 3, 3, now()),
  ('de000000-0000-4000-8000-002000000004', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000100000004', 'de000000-0000-4000-8000-001f00000002', '50000000-0000-0000-0000-0000000000d1', 'Demo sports', null, 4, now()),
  ('de000000-0000-4000-8000-002000000005', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000100000005', 'de000000-0000-4000-8000-001f00000001', '50000000-0000-0000-0000-0000000000d1', 'Demo music', null, 5, now()),
  ('de000000-0000-4000-8000-002000000006', '10000000-0000-0000-0000-000000000002', 'de000000-0000-4000-8000-000100000006', 'de000000-0000-4000-8000-001f00000001', '50000000-0000-0000-0000-0000000000d1', 'Demo lunch', null, 6, now());
insert into messages (id, school_id, name, email, topic, body) values
  ('de000000-0000-4000-8000-002100000001', '10000000-0000-0000-0000-000000000002', 'Jamie Parent', 'jamie@example.com', 'Admissions', 'When is the next open day?'),
  ('de000000-0000-4000-8000-002100000002', '10000000-0000-0000-0000-000000000002', 'Robin Guardian', 'robin@example.com', 'General', 'Where can I find the school calendar?'),
  ('de000000-0000-4000-8000-002100000003', '10000000-0000-0000-0000-000000000002', 'Drew Family', 'drew@example.com', 'Admissions', 'Do you have places in Grade 4?');
-- One submitted draft from the editor, so Approvals and Review have something to show.
do $$
declare v_draft uuid;
begin
  perform set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000d2","role":"authenticated"}', true);
  perform record_change('10000000-0000-0000-0000-000000000002', 'update', 'announcements', 'de000000-0000-4000-8000-000400000001', 'title', to_jsonb('Open house next Friday'::text));
  perform record_change('10000000-0000-0000-0000-000000000002', 'update', 'announcements', 'de000000-0000-4000-8000-000400000002', 'body_md', to_jsonb('Bring a favourite book to share with your class on Monday.'::text));
  perform record_change('10000000-0000-0000-0000-000000000002', 'update', 'events', 'de000000-0000-4000-8000-000500000005', 'place', to_jsonb('Main hall'::text));
  select id into v_draft from drafts where school_id = '10000000-0000-0000-0000-000000000002' and owner_id = '00000000-0000-0000-0000-0000000000d2' and status = 'open';
  perform submit_draft(v_draft, 'Please check the new open house date.');
end $$;

-- A student without consent can only exist in a draft (constraint student_consent): put one in the admin's draft.
do $$
begin
  perform set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000d1","role":"authenticated"}', true);
  perform record_change('10000000-0000-0000-0000-000000000002', 'create', 'people', 'de000000-0000-4000-8000-000d00000007', null,
    jsonb_build_object('category', 'student', 'role', 'prefect', 'full_name', 'Morgan Demo', 'gender', 'unspecified',
      'school_year_id', '50000000-0000-0000-0000-0000000000d1', 'sort_order', 1));
end $$;

-- Re-running deletes and re-inserts: keep that noise out of the Activity page.
delete from activity_log where school_id = '10000000-0000-0000-0000-000000000002' and action = 'delete';

commit;
