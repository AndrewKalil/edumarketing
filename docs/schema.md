# Database schema

> Diagrams are Mermaid. In VS Code install `bierner.markdown-mermaid` and open this file with Ctrl+Shift+V.


## 2.1 Big picture

Everything belongs to a **school**. Staff get into a school through a **membership**, which has a **role** and (for section editors) a list of **sections**. Content tables are grouped by the admin section that edits them.

```mermaid
flowchart TB
  S((schools))
  S --> ID[School identity<br/>profile · branding · years · domains]
  S --> ACC[Access<br/>members · sections · invitations]
  S --> MED[media<br/>every uploaded file]
  S --> CAL[Calendar<br/>terms · events]
  S --> ANN[Announcements]
  S --> DOC[Documents]
  S --> LUN[Lunch<br/>weeks → days → items]
  S --> PPL[People]
  S --> ATH[Athletics<br/>teams · honours]
  S --> UNI[Uniforms<br/>groups → options]
  S --> ADM[Admissions<br/>steps · dates · fees · required docs]
  S --> ACA[Academics<br/>divisions · grades · courses · timetable]
  S --> ABT[About<br/>reasons · history · principles]
  S --> OPS[Ops<br/>messages · activity log]
  MED -. images & files used by .-> CAL & ANN & DOC & LUN & PPL & ATH & UNI
```

## 2.2 Rules every table follows

| Rule | Why |
|---|---|
| Every row has `school_id` (even child rows like lunch items) | RLS can check access with one cheap column, no joins |
| **Live tables hold only published content.** Every edit is a change inside a **draft** (§2.11) until a school admin publishes it | The website never shows half-finished edits; no Save button needed |
| Content tables share the **standard columns**: `id, school_id, sort_order, archived_at, published_at, created_at, created_by, updated_at, updated_by` | One trigger sets audit fields, one policy helper applies permissions |
| Archiving is a change like any other (`archived_at` set on publish) | No separate draft/published status column |
| "Scheduled", "expired", "past" and "needs consent" are **computed**, never stored | Nobody has to untick anything (D13) |
| Child rows (lunch days/items, uniform options, page items, course cells) are created and removed through the same draft changes as their parent | One review list covers everything |
| Images and files are **rows in `media`**, referenced by `*_media_id` | Alt text, size, focal point in one place; storage usage = `sum(size_bytes)` |
| School years are **rows**, not text like `'2026-27'` | Terms, students and book lists link to a real year, which makes year rollover one action |
| Enums for fixed vocabularies; join tables instead of arrays | The DB rejects bad values; no `text[]` validity checks |
| All times are `timestamptz` (UTC); display uses `school.timezone` | DST-safe |

> In diagrams below, the standard columns are left out of content tables to keep them readable. ★ = has standard columns.

## 2.3 Tenancy and access

```mermaid
erDiagram
  schools ||--o{ school_domains : "served at"
  schools ||--o{ school_members : "has staff"
  profiles ||--o{ school_members : "belongs to"
  school_members ||--o{ member_sections : "may edit"
  schools ||--o{ invitations : "sent"
  profiles ||--o| platform_admins : "is"

  schools {
    uuid id PK
    text slug UK "sunland"
    text name "Sunland Baptist Academy"
    text short_name "Sunland"
    school_plan plan "tier1 | tier2"
    text timezone "America/Nassau"
    bool is_active
  }
  school_domains {
    text hostname PK "sunland.edu.bs"
    uuid school_id FK
    bool is_primary
  }
  profiles {
    uuid user_id PK "= auth.users.id"
    text full_name
    text email
  }
  platform_admins {
    uuid user_id PK "Andrew"
  }
  school_members {
    uuid id PK
    uuid school_id FK
    uuid user_id FK
    member_role role "school_admin | editor | section_editor"
    bool is_active
  }
  member_sections {
    uuid member_id PK,FK
    section_key section PK "lunch, events, ..."
  }
  invitations {
    uuid id PK
    uuid school_id FK
    text email
    member_role role
    section_key_array sections
    timestamptz expires_at "+24 hours"
    timestamptz accepted_at
    uuid invited_by FK
  }
```

**Section keys:** `announcements, events, terms, lunch, documents, people, athletics, uniforms, admissions, academics, about, pages`.

### How a permission check works (RLS)

```mermaid
flowchart TD
  Q[Staff user saves a lunch item] --> PA{platform admin?}
  PA -- yes --> OK[allowed]
  PA -- no --> M{active member<br/>of this school?}
  M -- no --> NO[denied]
  M -- yes --> R{role}
  R -- school_admin --> OK
  R -- editor --> D{is it a delete?}
  D -- yes --> NO
  D -- no --> OK
  R -- section_editor --> SEC{'lunch' in<br/>member_sections?}
  SEC -- yes --> D
  SEC -- no --> NO
```

These are four SQL helpers, used by every policy: `is_platform_admin()`, `is_member(school)`, `has_role(school, roles)`, `can_edit(school, section)`.

| Who | Read content | Edit (into a draft) | Publish | Delete | Users & settings |
|---|---|---|---|---|---|
| Platform admin | all schools | all | **yes** | yes | yes + create schools |
| School admin | own school | all sections | **yes** | yes | yes |
| Editor | own school | all sections | no: submits draft for approval | no (archive) | no |
| Section editor | own school | only their sections | no: submits draft for approval | no | no |
| Anonymous visitor | only `public_api` (published + visible) | — | — | — | — |

The admin app never writes live content tables directly. Edits go through `record_change()`, which checks `can_edit()` and the editing lock. Live tables are written only by `publish_changes()`, which checks `has_role(school, ['school_admin'])` or platform admin.

## 2.4 School identity (one row each per school, plus years)

The old `schools` table had about 40 columns mixing contact details, colours and the theme of the year. Here it's split by what changes together.

```mermaid
erDiagram
  schools ||--|| school_profiles : "contact info"
  schools ||--|| school_branding : "look"
  schools ||--o{ school_years : "runs"
  media ||--o| school_branding : "crest / share image"
  media ||--o| school_years : "hero photo"

  school_profiles {
    uuid school_id PK,FK
    text motto
    text tagline "Soaring to excellence (Sunland: 'watchword')"
    text athletics_name "Stingers"
    text address
    text phone
    text email
    text office_hours
    text bank_name "optional"
    text bank_code "optional"
    text bank_branch "optional"
    text bank_branch_code "optional"
    text bank_account_name "optional"
    text bank_account_number "optional, public once published"
    text business_office_hours "optional, payment hours"
    text business_office_email "optional, receipts go here"
    text facebook_url
    text map_embed_url
    text_array contact_topics
  }
  school_branding {
    uuid school_id PK,FK
    text brand_primary "#173F2A"
    text brand_accent "optional"
    jsonb theme_overrides "platform admin only"
    jsonb theme_tokens "generated by deriveTheme()"
    uuid crest_media_id FK
    text wordmark_line1 "SUNLAND"
    text wordmark_line2 "BAPTIST ACADEMY"
    uuid share_image_media_id FK
  }
  school_years {
    uuid id PK
    uuid school_id FK
    text label "2026–27"
    date starts_on
    date ends_on
    bool is_current "exactly one per school"
    text theme_text "Equipped for every good work."
    text theme_reference "2 Timothy 3:17"
    uuid hero_media_id FK
  }
```

## 2.5 Media (every upload)

```mermaid
erDiagram
  schools ||--o{ media : owns
  media {
    uuid id PK
    uuid school_id FK
    media_bucket bucket "images | documents"
    text path "{school_id}/{uuid}-{name}.webp"
    text mime_type
    bigint size_bytes
    int width
    int height
    text alt_text "required for images..."
    bool is_decorative "...unless decorative"
    text focal_point "center 30%"
    uuid uploaded_by FK
  }
```

Every `*_media_id` column in other tables points here. Constraint: an image must have `alt_text` or `is_decorative = true`, or be `alt_pending` (bulk upload; the gallery refuses to publish such a photo). A media update that sets alt text or `is_decorative` clears `alt_pending` by trigger.

## 2.6 Calendar, announcements, documents

```mermaid
erDiagram
  school_years ||--o{ terms : contains
  schools ||--o{ events : has
  schools ||--o{ announcements : has
  schools ||--o{ documents : has
  school_years |o--o{ documents : "book list year"
  media ||--o{ documents : "the file"
  media |o--o{ events : image
  media |o--o{ announcements : image
  documents |o--o{ announcements : attachment

  terms {
    uuid id PK "★"
    uuid school_year_id FK
    text name "First term"
    date starts_on "nullable: blank = to be confirmed"
    date ends_on "nullable, set together with starts_on"
    text midterm_note "26–30 Oct"
  }
  events {
    uuid id PK "★"
    text title
    timestamptz starts_at
    timestamptz ends_at "≥ starts_at"
    bool is_all_day
    text place
    event_category category "school | athletics | chapel | holiday | exam | other"
    text description_md
    uuid image_media_id FK
    bool is_hidden
  }
  announcements {
    uuid id PK "★"
    text slug UK "unique per school"
    text title
    text subtitle "optional larger line under the title"
    text body_md
    timestamptz publish_at
    timestamptz expires_at "optional; empty → publish_at + 30 days on save"
    bool is_pinned "first in hero and feed; several allowed"
    bool is_welcome "home welcome block; at most one live per school"
    uuid image_media_id FK
    uuid document_id FK
    text link_url
  }
  documents {
    uuid id PK "★"
    text name
    text description
    document_type type "book_list | lunch_menu | ..."
    text grade "Grade 4"
    uuid school_year_id FK
    uuid file_media_id FK
  }
```

**Announcement expiry default:**
- `expires_at` is optional in the form.
- On save, if it's empty, a `before insert or update` trigger (`set_default_announcement_expiry`) sets it to `publish_at + 30 days`.
- The 30 days is one named constant, kept in the SQL function and mirrored in `packages/domain` (`ANNOUNCEMENT_DEFAULT_EXPIRY_DAYS`).
- Constraint: `expires_at > publish_at`.
- Admin field help text: *"Optional. If left empty, this announcement expires 30 days after it's published."* Once saved, the form shows the computed date, so staff can see it and change it.
- pgTAP test: insert without `expires_at` → equals `publish_at + 30 days`.

## 2.7 Lunch

```mermaid
erDiagram
  lunch_weeks ||--|{ lunch_days : "Mon–Fri (created with the week)"
  lunch_days ||--o{ lunch_items : serves
  lunch_weeks |o--o{ lunch_weeks : "copied from"
  media |o--o{ lunch_items : image

  lunch_weeks {
    uuid id PK "★"
    date week_start UK "must be a Monday"
    text title
    text notes_md
    uuid copied_from_week_id FK
  }
  lunch_days {
    uuid id PK
    uuid week_id FK
    smallint weekday "1–5"
    bool is_no_lunch
    text note
  }
  lunch_items {
    uuid id PK
    uuid day_id FK
    text name
    lunch_item_kind kind "main | side | drink | dessert | snack"
    numeric price
    bool is_special
    text_array dietary_tags
    uuid image_media_id FK
    int sort_order
  }
```

`copy_lunch_week_to_draft(source, target_monday)` is one RPC that writes a copy of the week (days and items) into the caller's draft, so it can be reviewed and undone.

## 2.8 People and athletics

```mermaid
erDiagram
  schools ||--o{ people : has
  school_years |o--o{ people : "student's year"
  people |o--o{ teams : coaches
  teams |o--o{ honours : won
  media |o--o{ people : photo
  media |o--o{ teams : photo

  people {
    uuid id PK "★"
    person_category category "staff | student"
    person_role role "stored neutral: head_prefect"
    person_gender gender "label derived: Head girl"
    text display_title "manual override"
    text honorific "Mrs."
    text full_name
    boolean is_plural "card for more than one person"
    uuid division_id FK "divisions row"
    uuid image_media_id FK
    uuid school_year_id FK "required for students"
    timestamptz consent_recorded_at "required to publish a student"
    uuid consent_recorded_by FK
    bool show_on_site
  }
  teams {
    uuid id PK "★"
    text name "Basketball"
    text groups_text "Senior boys · Junior girls"
    uuid coach_person_id FK
    text coach_name "if coach isn't on staff list"
    uuid image_media_id FK
  }
  honours {
    uuid id PK "★"
    text year_label "2023"
    text title
    uuid team_id FK "optional"
  }
```

## 2.9 Uniforms, admissions, academics, about

```mermaid
erDiagram
  uniform_groups ||--o{ uniform_options : shows
  media |o--o{ uniform_options : image

  uniform_groups { uuid id PK "★"
    text label "Pre-K to Grade 3"
    text rules_md }
  uniform_options { uuid id PK
    uuid group_id FK
    text caption
    uuid image_media_id FK
    int sort_order }
  admission_steps { uuid id PK "★"
    text title
    text body_md }
  admission_dates { uuid id PK "★"
    text label
    text date_text }
  fees { uuid id PK "★"
    text level
    text amount_text
    text note }
  required_documents { uuid id PK "★"
    text label
    text note }
  payment_methods { uuid id PK "★"
    text title
    text details }
  timetable_slots { uuid id PK "★"
    text time_text "8:00 am"
    text activity }
  about_reasons { uuid id PK "★"
    text title
    text body_md }
  history_items { uuid id PK "★"
    text year_label
    text body_md }
  principles { uuid id PK "★"
    text title
    text body_md }
```

The **course grid** used to be `course_rows.cells text[]`, which could silently fall out of step with the columns. Now each cell is a real row: `subject × level → text`. The grid is being replaced by the academics structure below and is retired in backend 53.

### Academics structure (divisions, grades, courses)

```mermaid
erDiagram
  divisions |o--o{ divisions : "parent_id"
  people |o--o{ divisions : leads
  divisions ||--o{ grades : has
  people }o--o| divisions : "division_id"
  course_categories ||--o{ courses : groups
  courses ||--o{ course_grades : "taught in"
  grades ||--o{ course_grades : ""
  documents |o--o{ course_grades : curriculum

  divisions { uuid id PK "★"
    uuid parent_id FK "tree, no cycles"
    text name "High school"
    text leader_title "Senior mistress"
    uuid leader_person_id FK
    uuid image_media_id FK "overrides the leader's photo"
    text description
    bool show_on_site }
  grades { uuid id PK "★"
    uuid division_id FK
    text title "Grade 10"
    text description
    uuid image_media_id FK
    bool show_on_site }
  course_categories { uuid id PK "★"
    text name "Sciences"
    text icon "lucide name; null = BookOpen"
    text colour "swatch key; null = brand" }
  courses { uuid id PK "★"
    uuid category_id FK "one each"
    text name "Biology"
    text slug "unique per school"
    text description
    uuid image_media_id FK
    bool show_on_site }
  course_grades { uuid id PK
    uuid course_id FK
    uuid grade_id FK
    text book_list "one book per line"
    uuid curriculum_document_id FK }
```

All five tables are drafts in the `academics` section; `course_grades` is a child table (no own activity entry, no archive). `people.division_id` replaced the old fixed division enum (backfilled into "Whole school" → "High school" / "Elementary"; the enum and the course grid were dropped in backend 53).

Rules the database enforces (checked at commit, so one publish may re-shape the tree):
- A division's parent, leader, grades and photo belong to the same school; so do a course's category, a course grade's course, grade and curriculum document, and a person's division.
- No cycles in the division tree, and at most `division_max_depth()` (20) levels.
- A division with live subdivisions or grades cannot be archived; with any subdivisions or grades it cannot be deleted.
- A grade linked to a course cannot be deleted. Deleting a course deletes its `course_grades`; deleting a `course_grades` row drops that grade's books and curriculum link. Deleting the document clears the link.
- Course slugs are URL-safe and unique per school.

Public views: `public_api.divisions` (leader name and photo only when the leader is visible; the division photo overrides the leader's), `grades` (only under a visible division), `course_categories`, `courses`, `course_grades` (only for a visible course and grade; the curriculum download only while the document is live). A child of a hidden division still appears in `public_api.divisions`; the site's tree builder drops it. `public_api.people` adds `division_id` and `division_name`.

### Gallery

`gallery_categories` (`name`, `sort_order`, archivable; unique live name per school) and `gallery_photos` (`image_media_id`, `category_id`, `school_year_id`, `title`, `caption`, `taken_on`, `home_sort_order`, `sort_order`, archivable) are draft-managed tables of section `gallery` (`apply_content_policies`, `editable_tables`).

- `school_year_id` null means evergreen. The public views show evergreen photos and photos of the current year.
- `home_sort_order` not null pins a photo to the home mosaic. A deferred exclusion constraint keeps it unique per school; a deferred trigger allows at most `gallery_home_pin_limit()` (10, raised from 5 by migration 20260101012400) pinned, unarchived photos per school. `GALLERY_HOME_PIN_LIMIT` in `packages/domain` mirrors it.
- Alt-pending: a deferred trigger refuses a live, unarchived photo whose media is still `alt_pending`, so publish fails with "Add a description to every gallery photo before publishing" unless the same publish sets the alt text.
- Same-school guards on media, category and year (`assert_same_school_gallery_refs`).
- Rollover: `start_school_year_to_draft` accepts `p_options.gallery = {keep: [id], evergreen: [id]}` (keep moves a photo to the new year, evergreen clears its year; ids from another school are rejected). `preview_school_year_rollover` adds `gallery_keep`, `gallery_evergreen`, `gallery_left_behind`.

Public views: `public_api.gallery_categories`, `public_api.gallery_photos` (live, unarchived, alt-complete; adds `is_pinned`, `image_path`, `image_alt`, `image_position`, `width`, `height`).

## 2.10 Operations

```mermaid
erDiagram
  schools ||--o{ messages : receives
  schools ||--o{ activity_log : records

  messages {
    uuid id PK
    text name
    text email
    text phone
    text topic
    text body
    timestamptz read_at "unread count on dashboard"
    bool was_emailed
    timestamptz created_at
  }
  activity_log {
    bigint id PK
    uuid user_id FK
    section_key section "filter by what you can edit"
    activity_action action "create | update | publish | unpublish | archive | delete"
    text table_name
    uuid row_id
    text summary "Published 'Sports day'"
    timestamptz created_at
  }
```

There are no page text tables. Fixed website copy lives in each school's own website; the year labels in its titles come from `school_years` and `school_profiles.admissions_year_label`.

## 2.11 Drafts, autosave, versions and publishing

### How it feels in the admin
- **No Save button.** Each value saves itself on **blur** (text), **drop** (reorder, image) or **confirm** (selects, dialogs, toggles). Each save is one **change** in your **draft**.
- **One editor at a time per school.** You get the lock with your first change. Others see the admin read-only, with a banner: *"{name} is editing. Editing unlocks when they finish or after 15 minutes without changes."* (The banner uses no pronoun for the person.)
- The lock frees when you click **Done editing**, or after **15 minutes without a change**. Your draft is kept either way. You take the lock again with your next change, or with **Continue editing** / Undo / Restore (`acquire_lock`).
- **Admins can take over** an active lock, after a confirmation modal. The other person's draft is kept untouched, and they see *"An admin took over editing."*
- **Review & publish screen:** lists the draft's changes, grouped by item. Each row shows what changed, old → new, who and when. Actions:
  - **Restore to here:** discards every change after this one. A warning modal lists exactly what will be lost.
  - **Undo this change:** puts the field back to its original value. Only enabled when no later change depends on it; otherwise disabled with *"2 later changes depend on this. Undo them first, or use Restore."*
  - **Checkboxes** (all checked by default) choose what to publish. Dependencies are enforced: you can't publish a lunch item without the new week it belongs to.
- **Who publishes:** school admins and platform admins press **Publish**. Editors and section editors press **Submit for approval**. Their draft appears in the admin's "Needs attention" list and on the **Approvals** page, and the admin opens it on the same review screen (reviewer mode: publish a selection, send back with a note, or discard).
- **Preview** shows the site as it would look with this draft applied.

### Tables

```mermaid
erDiagram
  schools ||--o| edit_locks : "one at a time"
  schools ||--o{ drafts : has
  profiles ||--o{ drafts : owns
  drafts ||--o{ draft_changes : contains
  draft_changes ||--o{ change_dependencies : "depends on"
  drafts ||--o| site_versions : "published as"

  edit_locks {
    uuid school_id PK,FK
    uuid user_id FK
    uuid draft_id FK
    timestamptz acquired_at
    timestamptz last_activity_at "expires at +15 min"
  }
  drafts {
    uuid id PK
    uuid school_id FK
    int number "Draft #12 (per school)"
    uuid owner_id FK
    draft_status status "open | submitted | published | conflicted | discarded"
    int base_version "site version it started from"
    timestamptz submitted_at
    text review_note "admin note when sent back; cleared on resubmit or dismiss"
    text submit_note "optional note from the owner when submitting"
    text lock_lost_reason "taken_over | expired"
    timestamptz created_at
  }
  draft_changes {
    uuid id PK
    uuid draft_id FK
    uuid school_id FK
    int seq "order inside the draft"
    change_op op "create | update | archive | restore | delete"
    text table_name "registry-checked"
    uuid row_id "ids made in the browser for new rows"
    text field "null for create/delete"
    jsonb old_value "value just before this change (for undo and old → new)"
    jsonb base_value "live value when the draft first touched the field (for merge)"
    jsonb new_value
    change_state state "pending | published | undone | conflicted | dropped"
    int published_in "site version"
    uuid created_by FK
    timestamptz created_at
  }
  change_dependencies {
    uuid change_id PK,FK
    uuid depends_on_change_id PK,FK
  }
  site_versions {
    int version PK "per school, +1 per publish"
    uuid school_id PK,FK
    uuid draft_id FK
    uuid published_by FK
    timestamptz published_at
    int change_count
  }
```

- Each user has **at most one open draft per school**. When they come back, they continue it.
- `edit_lock_ttl` (15 min) and `ANNOUNCEMENT_DEFAULT_EXPIRY_DAYS` (30) are named constants in SQL, mirrored in `packages/domain`.
- **Registry (`editable_tables` + `editable_field_overrides`):** an allowlist of the live tables the engine may write, with the permission kind (`section`, `admin` or `any_editor`), the section, the key column and whether rows can be archived. A field is editable when it is a real column of a registered table and not in the fixed denylist (ids, school id, audit columns, `archived_at`, `published_at`); platform-only fields are flagged. That is why one generic engine is safe: table and column names never come from the client. A pgTAP test fails if a content table is missing from the registry.
- **Overlay is client-side.** Live rows plus pending changes are combined by a pure function in `packages/domain` (`applyDraftChanges`), not by SQL views.
- **Activity log** is created with the content conventions (ticket 04), not with messages; the apps write to live tables only through `publish_changes()`.
- **Year rollover** (`start_school_year_to_draft`) and **lunch copy** (`copy_lunch_week_to_draft`) write into the caller's draft like any other edit.

### Draft lifecycle

```mermaid
stateDiagram-v2
  [*] --> open: first change (takes the lock)
  open --> open: autosave (blur / drop / confirm)
  open --> submitted: Submit for approval (editor, section editor)
  open --> published: Publish (school / platform admin)
  submitted --> published: Admin publishes
  submitted --> open: Admin sends back / owner recalls
  open --> conflicted: another draft published, unsafe merge
  submitted --> conflicted: another draft published, unsafe merge
  conflicted --> open: admin resolves conflicts
  open --> discarded: Discard draft
  conflicted --> discarded: Start from scratch
  published --> [*]
  discarded --> [*]
```

Partial publish: unchecked changes stay `pending` in the draft, which stays open or submitted.

### Autosave (one change)

```mermaid
sequenceDiagram
  participant UI as Admin field
  participant RPC as record_change()
  participant DB as Postgres
  UI->>RPC: blur → (table, row_id, field, value)
  RPC->>DB: has the lock (or lock free/expired → take it)?
  RPC->>DB: can_edit(school, section of field)? field in registry? value type OK?
  RPC->>DB: same as current draft value? → no-op
  RPC->>DB: insert draft_changes + dependencies (previous change on same field, create of this row, create of any referenced row)
  RPC->>DB: edit_locks.last_activity_at = now()
  RPC-->>UI: saved ✓ (small "Saved" indicator, no toast)
```

Announcement creates get `expires_at = publish_at + 30 days` filled in here when empty, so the default shows in the form at once. A trigger on the live table repeats this as a safety net.

### Undo vs restore

```mermaid
flowchart TD
  U[Undo change C] --> D{any pending change<br/>depends on C?}
  D -- no --> OK[C.state = undone<br/>field back to old_value]
  D -- yes --> BLOCK[disabled:<br/>'N later changes depend on this']
  R[Restore to change C] --> W[warning modal lists<br/>every change after C]
  W -- confirm --> ALL[all changes with seq > C.seq<br/>→ undone]
```

### Publishing and merging other drafts

```mermaid
sequenceDiagram
  participant AD as School admin
  participant P as publish_changes(draft, change_ids)
  participant LIVE as live tables
  participant O as other open/submitted drafts
  participant F as trigger-rebuild
  AD->>P: publish selected changes
  P->>P: role check (school_admin / platform)<br/>selection respects dependencies
  P->>LIVE: apply changes in seq order (one transaction)
  LIVE-->>P: DB constraints run (alt text, consent, dates…)
  alt any constraint fails
    P-->>AD: rollback; list failing items (nothing published)
  else ok
    P->>P: site_versions +1, changes → published, activity_log
    P->>O: three-way merge per field (base = base_value, live = current live value, theirs = draft value)
    O-->>O: live == base → no conflict (keep change)<br/>theirs == live → redundant (drop change)<br/>row deleted/archived under them, or both changed differently → draft = conflicted
    P->>F: rebuild site (debounced)
  end
```

**Conflicted draft:**
- The owner sees *"This draft clashes with changes published on {date}. Ask a school admin for help, or start from scratch."* with **Discard draft**.
- Admins get a **Resolve conflicts** view showing each clashing field (published value vs draft value), and pick one per field. Once all are resolved, the draft returns to `open`.

### Publish validation (DB constraints, can't be bypassed)
- an image must have alt text or be marked decorative
- a student must have consent and a school year
- an event's end must be after its start
- an announcement's expiry must be after its publish time
- a lunch week must have at least one meal or "no lunch" day (checked by `publish_changes()`)

Computed on live rows, never stored: **Scheduled** (`publish_at` in the future), **Expired** (past `expires_at`), **Past** (event ended), **Hidden** (`is_hidden`), **Needs consent** (student with no `consent_recorded_at`).

## 2.12 Key flows

**What a visitor sees (web)**
```mermaid
sequenceDiagram
  participant B as Browser
  participant CF as Cloudflare Pages
  participant API as public_api (anon)
  B->>CF: GET /calendar
  CF-->>B: pre-rendered HTML (content as of last build)
  B->>API: refresh: events, terms (published only)
  API-->>B: fresh rows → page updates
```

**Admin publishes → site updates:** see §2.11 for the publish and merge sequence. After a successful publish, `trigger-rebuild` calls the Cloudflare deploy hook (debounced to one rebuild per 5 minutes), and the static pages rebuild.

**Image upload**
```mermaid
sequenceDiagram
  participant A as Admin app
  participant S as Storage
  participant DB as media table
  A->>A: resize in browser (2000px WebP), strip GPS/EXIF
  A->>S: upload to images/{school_id}/... (policy checks membership)
  A->>DB: insert media (path, size, alt_text required)
  A->>DB: set events.image_media_id = media.id
```

**Invite a staff member**
```mermaid
sequenceDiagram
  participant SA as School admin
  participant F as invite-user fn
  participant DB as Postgres
  participant AU as Supabase Auth
  SA->>F: email, role, sections
  F->>DB: is caller school_admin? (else 403)
  F->>DB: insert invitations
  F->>AU: inviteUserByEmail (or "you've been added" if exists)
  Note over SA,AU: On first login: invitation → school_members + member_sections
```

## 2.13 What changed vs the handoff `schema.sql`

| Before | After | Why |
|---|---|---|
| `schools` with about 40 mixed columns | `schools` + `school_profiles` + `school_branding` + `school_years` | Each table has one job; the year becomes a real entity |
| `image_path / image_alt / image_position` on 12 tables | One `media` table + `*_media_id` | Alt text rule and storage accounting in one place |
| `school_year text` in several tables | `school_year_id → school_years` | Real links; year rollover is simple |
| `school_members.sections text[]` | `member_sections` join table (enum) | DB-validated, queryable |
| No invite tracking | `invitations` | "Invite expired / Resend" UI |
| `display_name` on membership | `profiles` (one per user) | A user's name doesn't change per school |
| `primary_domain` + `school_domains` | `school_domains.is_primary` only | No duplicate source of truth |
| `course_columns` + `course_rows.cells text[]` | `divisions` → `grades`, `courses` → `course_grades` | Books and curriculum per course and grade |
| `page_content` (generic page text) | Dropped: fixed copy lives in each school's own website | Schools differ too much for one editor |
| `consent_recorded boolean` | `consent_recorded_at` + `consent_recorded_by` | Who and when, for safeguarding |
| `form_submissions` | `messages` with `read_at` | Dashboard "unread messages" |
| `activity_log` without section | adds `section` + typed `action` | Activity filtered to the user's sections |
| `status draft/published/archived`, edit in place, Save button, localStorage autosave | Drafts + `draft_changes` log, field autosave, school-wide edit lock, admin-only publish, three-way merge | Site never shows half-done edits; full history; undo/restore |
| `do $$ … execute format(...)` loops | One explicit `apply_content_policies('events','events')` call per table, in that table's migration | Readable, greppable, no hidden magic |

### Open decision for you
- **Admissions/About lists:** 7 small list tables (steps, dates, fees, required docs, reasons, history, principles). They could merge into one `page_list_items` table with a `list_key`. That means fewer tables but looser validation. **Recommendation:** keep them separate (clearer and strictly typed).

---

