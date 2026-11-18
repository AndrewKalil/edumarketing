# Ticket 22 — Technical implementation

## `tests/support/helpers.sql`

```sql
create schema if not exists tests;

-- Create an auth user with a fixed uuid derived from the name, so tests are readable.
create or replace function tests.make_user(p_name text) returns uuid
language plpgsql as $$
declare v_id uuid := uuid_generate_v5(uuid_ns_dns(), p_name);
begin
  insert into auth.users (id, instance_id, aud, role, email, raw_user_meta_data)
  values (v_id, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
          p_name || '@test.local', jsonb_build_object('full_name', p_name))
  on conflict (id) do nothing;
  return v_id;
end $$;

create or replace function tests.uid(p_name text) returns uuid
language sql immutable as $$ select uuid_generate_v5(uuid_ns_dns(), p_name) $$;

create or replace function tests.act_as(p_name text) returns void
language plpgsql as $$
begin
  perform set_config('request.jwt.claims',
    json_build_object('sub', tests.uid(p_name), 'role', 'authenticated')::text, true);
  set local role authenticated;
end $$;

create or replace function tests.act_as_anon() returns void
language plpgsql as $$
begin
  perform set_config('request.jwt.claims', '{"role":"anon"}', true);
  set local role anon;
end $$;

create or replace function tests.act_as_superuser() returns void
language plpgsql as $$ begin reset role; end $$;
```
(`uuid_generate_v5` needs `create extension if not exists "uuid-ossp"` in the helper file.)

## `tests/support/fixtures.sql`
```sql
select tests.make_user(n) from unnest(array[
  'pa','admin_a','editor_a','lunch_a','coach_a','admin_b','outsider']) n;

insert into schools (id, slug, name, short_name) values
  (tests.uid('school_a'), 'school-a', 'School A', 'A'),
  (tests.uid('school_b'), 'school-b', 'School B', 'B');

insert into platform_admins (user_id) values (tests.uid('pa'));

insert into school_members (id, school_id, user_id, role) values
  (tests.uid('m_admin_a'),  tests.uid('school_a'), tests.uid('admin_a'),  'school_admin'),
  (tests.uid('m_editor_a'), tests.uid('school_a'), tests.uid('editor_a'), 'editor'),
  (tests.uid('m_lunch_a'),  tests.uid('school_a'), tests.uid('lunch_a'),  'section_editor'),
  (tests.uid('m_coach_a'),  tests.uid('school_a'), tests.uid('coach_a'),  'section_editor'),
  (tests.uid('m_admin_b'),  tests.uid('school_b'), tests.uid('admin_b'),  'school_admin');

insert into member_sections (member_id, section) values
  (tests.uid('m_lunch_a'), 'lunch'),
  (tests.uid('m_coach_a'), 'athletics'),
  (tests.uid('m_coach_a'), 'events');
```
The deferred role/section constraint (ticket 02) is satisfied at commit; the fixtures run inside the test transaction, so call `set constraints all immediate` before asserting, or insert members and sections in the same statement order shown.

## Test file template
```sql
begin;
\ir ../support/helpers.sql
\ir ../support/fixtures.sql
select plan(2);

select tests.act_as('lunch_a');
select ok(can_edit(tests.uid('school_a'), 'lunch'), 'lunch editor can edit lunch');
select ok(not can_edit(tests.uid('school_a'), 'events'), 'lunch editor cannot edit events');

select * from finish();
rollback;
```

## Conventions (write these in `tests/database/README.md`)
- File name: `<migration-number>_<topic>.test.sql`
- One concept per assertion; message is a sentence ("section editor cannot edit other sections")
- Always end with `finish()` and `rollback`
- Use `throws_ok(sql, errcode, message)` for constraint tests; never `lives_ok` alone
- Reset identity with `select tests.act_as_superuser()` before arranging data

## Verification
```bash
pnpm db:reset && pnpm db:test
```
