# Ticket 01 — Technical implementation

## `0001_enums.sql`

```sql
-- Access
create type member_role as enum ('school_admin', 'editor', 'section_editor');

create type section_key as enum (
  'announcements', 'events', 'terms', 'lunch', 'documents', 'people',
  'athletics', 'uniforms', 'admissions', 'academics', 'about', 'pages'
);

create type school_plan as enum ('tier1', 'tier2');

-- Calendar
create type event_category as enum ('school', 'athletics', 'chapel', 'holiday', 'exam', 'other');

-- Documents and media
create type document_type as enum (
  'book_list', 'uniform_guide', 'application_form', 'medical_form', 'permission_form',
  'athletics_form', 'lunch_menu', 'calendar', 'handbook', 'announcement_attachment', 'other'
);
create type media_bucket as enum ('images', 'documents');

-- Lunch
create type lunch_item_kind as enum ('main', 'side', 'drink', 'dessert', 'snack');

-- People
create type person_category as enum ('staff', 'student');
create type person_role as enum (
  'principal', 'vice_principal', 'senior_master', 'lead_teacher', 'teacher', 'coach', 'office', 'other',
  'head_prefect', 'deputy_head_prefect', 'prefect'
);
create type person_division as enum ('high_school', 'lower_school', 'whole_school');
create type person_gender as enum ('female', 'male', 'unspecified');

-- Pages
create type page_key as enum (
  'home', 'about', 'academics', 'admissions', 'athletics', 'calendar', 'resources', 'contact'
);

-- Activity
create type activity_action as enum ('create', 'update', 'publish', 'unpublish', 'archive', 'delete');
```

## Mapping document types to sections (used later by storage and the document field)
Encoded as a table in ticket 06 (`document_type_sections`), not here.

## Test (`0001_enums.test.sql`)
```sql
begin;
select plan(3);
select enum_has_labels('public', 'section_key',
  array['announcements','events','terms','lunch','documents','people','athletics','uniforms','admissions','academics','about','pages']);
select enum_has_labels('public', 'member_role', array['school_admin','editor','section_editor']);
select has_type('public', 'activity_action');
select * from finish();
rollback;
```

## Verification
```bash
pnpm db:reset && pnpm db:test
```

## Implementation notes
- Migration file is `backend/supabase/migrations/20260101000100_enums.sql`. The CLI requires a timestamp prefix, so `0001_` numbering in this doc maps to `2026010100NN00_` filenames (0001 to 0006 map to 000100 to 000600).
