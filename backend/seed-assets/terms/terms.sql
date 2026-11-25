-- Sunland terms for 2026-27 from sunland-seed.json. midterm_note keeps the school's [Dates] placeholder until confirmed.
begin;
insert into terms (id, school_id, school_year_id, name, starts_on, ends_on, midterm_note, sort_order) values
('979d5812-2675-51e8-82e0-f20332f5d54b', '10000000-0000-0000-0000-000000000001', '50000000-0000-0000-0000-000000000001', 'One', '2026-08-31', '2026-12-18', '[Dates]', 0),
('5df7d999-16d5-5c3e-9f2c-9ef78d5cef0f', '10000000-0000-0000-0000-000000000001', '50000000-0000-0000-0000-000000000001', 'Two', '2027-01-12', '2027-03-25', '[Dates]', 1),
('8cc552a7-def0-5583-a31f-21231562663d', '10000000-0000-0000-0000-000000000001', '50000000-0000-0000-0000-000000000001', 'Three', '2027-04-05', '2027-06-18', '[Dates]', 2)
on conflict (id) do nothing;
commit;
