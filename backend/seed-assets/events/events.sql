-- Sunland events from sunland-website-project/content/sunland-seed.json. Undated events are left out until the school confirms dates:
-- Grade 12 college fair; Hugh Campbell Basketball Classic, Nassau; Spiritual emphasis week; Sports day; BJC and BGCSE exams; Awards day; Graduation, class of 2027
begin;
insert into events (id, school_id, title, starts_at, ends_at, is_all_day, place, category, description_md, is_hidden, sort_order) values
('6668107a-c39d-53bd-a98b-abed66e0b27b', '10000000-0000-0000-0000-000000000001', 'Parent–teacher conferences', '2026-11-12T15:00:00-05:00', '2026-11-12T18:00:00-05:00', false, null, 'school', null, false, 0),
('ecda15a7-b801-5825-8a74-ebe5e68cdf3a', '10000000-0000-0000-0000-000000000001', 'Report cards go home', '2026-11-20T00:00:00-05:00', null, true, null, 'school', null, false, 1),
('2bb00352-bd6f-5532-812a-5a207b62259b', '10000000-0000-0000-0000-000000000001', 'Junior high science fair', '2026-11-27T00:00:00-05:00', null, true, null, 'school', null, false, 2),
('bb85740a-be55-52ae-9b36-601735e7c418', '10000000-0000-0000-0000-000000000001', 'Christmas programme', '2026-12-10T18:30:00-05:00', null, false, null, 'school', null, false, 3),
('fd526a82-f530-56e8-bfa3-55f2ba6c589c', '10000000-0000-0000-0000-000000000001', 'Term one ends at noon', '2026-12-18T12:00:00-05:00', null, false, null, 'school', null, false, 4),
('c82357dc-8ecf-5e51-96a3-6e42528b55c7', '10000000-0000-0000-0000-000000000001', 'Term two begins', '2027-01-12T00:00:00-05:00', null, true, null, 'school', null, false, 5),
('156c2f91-b061-5256-9c14-b2f8a77aabe4', '10000000-0000-0000-0000-000000000001', 'Term two ends', '2027-03-25T00:00:00-04:00', null, true, null, 'school', null, false, 10),
('ba774887-38db-5b16-b41c-e7392bdcb358', '10000000-0000-0000-0000-000000000001', 'National Heroes'' Day', '2026-10-12T00:00:00-04:00', null, true, null, 'holiday', null, false, 14),
('099335a1-868a-5075-8f72-3c1f76de5235', '10000000-0000-0000-0000-000000000001', 'Christmas Day', '2026-12-25T00:00:00-05:00', null, true, null, 'holiday', null, false, 15),
('10ea0d36-1045-5388-9963-760dd621e594', '10000000-0000-0000-0000-000000000001', 'Boxing Day', '2026-12-26T00:00:00-05:00', null, true, null, 'holiday', null, false, 16),
('1ddd11d1-16b1-5f64-87c1-8672c28acea1', '10000000-0000-0000-0000-000000000001', 'New Year''s Day', '2027-01-01T00:00:00-05:00', null, true, null, 'holiday', null, false, 17),
('d1af9068-205f-5317-95c9-ea5094151eb3', '10000000-0000-0000-0000-000000000001', 'Majority Rule Day (observed)', '2027-01-11T00:00:00-05:00', null, true, null, 'holiday', null, false, 18),
('bb645d46-ee70-5bef-bac1-4e4a1344f1e1', '10000000-0000-0000-0000-000000000001', 'Good Friday', '2027-03-26T00:00:00-04:00', null, true, null, 'holiday', null, false, 19),
('4c69928f-5cae-5ebf-a30d-5744ac706dcc', '10000000-0000-0000-0000-000000000001', 'Easter Monday', '2027-03-29T00:00:00-04:00', null, true, null, 'holiday', null, false, 20),
('cb56f60d-b4fc-55a6-b0f2-a0a81cb1658e', '10000000-0000-0000-0000-000000000001', 'Whit Monday', '2027-05-17T00:00:00-04:00', null, true, null, 'holiday', null, false, 21),
('c984f0ce-9885-59b4-9b9e-9e73eef5358f', '10000000-0000-0000-0000-000000000001', 'Randol Fawkes Labour Day', '2027-06-04T00:00:00-04:00', null, true, null, 'holiday', null, false, 22)
on conflict (id) do nothing;
commit;
