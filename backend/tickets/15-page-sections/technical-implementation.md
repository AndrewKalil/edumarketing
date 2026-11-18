# Ticket 15 — Technical implementation

## `0015_page_sections.sql`

```sql
create table page_section_definitions (
  page_key            page_key not null,
  section_key         text not null check (section_key ~ '^[a-z_]+$'),
  label               text not null,                   -- shown in the admin: 'Welcome message'
  has_heading         boolean not null default false,
  has_subheading      boolean not null default false,
  has_body            boolean not null default false,
  has_note            boolean not null default false,
  has_caption         boolean not null default false,
  has_image           boolean not null default false,
  cta_count           smallint not null default 0 check (cta_count between 0 and 2),
  max_items           smallint not null default 0 check (max_items >= 0),
  item_title_label    text,                            -- 'Label' / 'Bold lead-in' / 'Quote'
  item_subtitle_label text,                            -- 'Sub-label' / 'Caption' / 'Source'
  items_have_url      boolean not null default false,
  items_have_image    boolean not null default false,
  required_fields     text[] not null default '{}',
  sort_order          smallint not null default 0,
  primary key (page_key, section_key)
);
alter table page_section_definitions enable row level security;
create policy psd_read on page_section_definitions for select to anon, authenticated using (true);

create table page_sections (
  id              uuid primary key default gen_random_uuid(),
  school_id       uuid not null references schools(id) on delete cascade,
  page_key        page_key not null,
  section_key     text not null,
  heading         text,
  subheading      text,
  body_md         text,
  note_md         text,
  caption         text,
  image_media_id  uuid references media(id) on delete set null,
  cta1_label      text, cta1_url text,
  cta2_label      text, cta2_url text,
  sort_order      int not null default 0,
  archived_at     timestamptz, published_at timestamptz,
  created_at      timestamptz not null default now(), created_by uuid references auth.users(id),
  updated_at      timestamptz not null default now(), updated_by uuid references auth.users(id),
  foreign key (page_key, section_key) references page_section_definitions (page_key, section_key),
  unique (school_id, page_key, section_key),
  constraint cta1_pair check ((cta1_label is null) = (cta1_url is null)),
  constraint cta2_pair check ((cta2_label is null) = (cta2_url is null))
);

create table page_section_items (
  id              uuid primary key default gen_random_uuid(),
  school_id       uuid not null references schools(id) on delete cascade,
  section_id      uuid not null references page_sections(id) on delete cascade,
  title           text not null check (trim(title) <> ''),
  subtitle        text,
  url             text,
  image_media_id  uuid references media(id) on delete set null,
  sort_order      int not null default 0
);
create index on page_section_items (section_id, sort_order);

create trigger page_sections_media_school before insert or update on page_sections
  for each row execute function assert_same_school_media('image_media_id');
create trigger page_items_media_school before insert or update on page_section_items
  for each row execute function assert_same_school_media('image_media_id');

select apply_content_policies('page_sections', 'pages');
select apply_child_policies('page_section_items', 'pages');
```

## Definition guard (reject fields a section does not have)
```sql
create function assert_page_section_matches_definition() returns trigger language plpgsql as $$
declare d page_section_definitions;
begin
  select * into d from page_section_definitions where page_key = new.page_key and section_key = new.section_key;
  if (not d.has_heading    and new.heading    is not null)
  or (not d.has_subheading and new.subheading is not null)
  or (not d.has_body       and new.body_md    is not null)
  or (not d.has_note       and new.note_md    is not null)
  or (not d.has_caption    and new.caption    is not null)
  or (not d.has_image      and new.image_media_id is not null)
  or (d.cta_count < 1 and new.cta1_label is not null)
  or (d.cta_count < 2 and new.cta2_label is not null) then
    raise exception 'Section %.% does not have that field', new.page_key, new.section_key using errcode = '23514';
  end if;
  return new;
end $$;
create trigger page_sections_definition before insert or update on page_sections
  for each row execute function assert_page_section_matches_definition();
```
A second deferred constraint trigger on `page_section_items` checks `count(*) <= max_items`, rejects `url` when `items_have_url = false`, and rejects an image when `items_have_image = false`.

## Seed the 39 definitions (derived from `sunland-seed.json`)
| page.section | heading | sub | body | note | caption | image | CTAs | max items (title / subtitle, url?, image?) |
|---|---|---|---|---|---|---|---|---|
| home.quick_links |  |  |  |  |  |  | 0 | 4 (Label / Sub-label, url) |
| home.hero |  |  | ✔ |  |  |  | 0 | 0 |
| home.intro | ✔ |  | ✔ |  |  |  | 2 | 0 |
| home.leadership | ✔ |  | ✔ |  |  |  | 0 | 0 |
| home.welcome | ✔ |  | ✔ |  |  | ✔ | 1 | 0 |
| home.mosaic | ✔ |  |  |  |  |  | 0 | 5 (Bold lead-in / Caption, image) |
| home.admissions_teaser | ✔ |  | ✔ |  |  |  | 1 | 0 |
| about.head | ✔ |  | ✔ |  |  |  | 0 | 1 (Quote / Source) |
| about.photo |  |  |  |  |  | ✔ | 0 | 0 |
| about.reasons / leadership / history / principles | ✔ |  | ✔ except reasons |  |  |  | 0 | 0 |
| academics.head / courses | ✔ |  | ✔ |  |  |  | 0 | 0 |
| academics.elementary | ✔ | ✔ | ✔ |  | ✔ | ✔ | 0 | 6 (Group) |
| academics.high | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | 0 | 6 (Group) |
| academics.day | ✔ |  | ✔ | ✔ |  |  | 0 | 0 |
| admissions.head / questions | ✔ |  | ✔ |  |  |  | 0 / 1 | 0 |
| admissions.steps / dates / bring | ✔ |  |  |  |  |  | 0 | 0 |
| admissions.fees | ✔ |  |  | ✔ |  |  | 1 | 0 |
| athletics.head / honours | ✔ |  | ✔ |  |  |  | 0 | 0 |
| athletics.hero |  |  |  |  | ✔ | ✔ | 0 | 0 |
| athletics.teams | ✔ |  |  |  |  |  | 0 | 0 |
| athletics.join | ✔ |  | ✔ | ✔ | ✔ | ✔ | 0 | 0 |
| calendar.head / terms / holidays | ✔ |  | ✔ |  |  |  | 0 | 0 |
| calendar.events | ✔ |  |  |  |  |  | 0 | 0 |
| resources.head / books | ✔ |  | ✔ |  |  |  | 0 | 0 |
| resources.uniforms / lunch | ✔ |  | ✔ | ✔ |  |  | 0 | 0 |
| resources.payment | ✔ |  | ✔ |  |  |  | 0 | 8 (Method) |
| resources.forms | ✔ |  |  |  |  |  | 0 | 0 |
| contact.head | ✔ |  | ✔ |  |  |  | 0 | 0 |
| contact.form | ✔ |  |  | ✔ |  |  | 0 | 0 |

(The grouped rows expand to the 39 individual definitions. Write one `insert` row per pair, with `label` and `required_fields` (heading for most). Verify the count is 39.)

## Tests
- `page_sections` with a section key not in the definitions → FK violation
- Setting `body_md` on `home.quick_links` (no body) → rejected
- Five items on a 4-item section → rejected at commit; `url` on an item of a section whose items have none → rejected
- Duplicate `(school, page, section)` → rejected
- CTA label without URL → rejected
- `select count(*) from page_section_definitions` = 39
- Definitions readable by anon (the web app needs labels only for... nothing; keep read open because it is reference data)
