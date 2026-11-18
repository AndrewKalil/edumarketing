-- Ticket 01-enums. Every enum used by the schema, in one place.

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
