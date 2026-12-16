# Technical implementation

No migration. Data only. Not listed in `config.toml`; never run on production.

## Files
```
backend/demo/demo-school.sql     school, members, content
backend/demo/demo-users.mjs      creates the three accounts through the Auth admin API
backend/demo/images/             a few generated placeholder images (no real people)
backend/demo/upload-demo-files.mjs  uploads them (read seed-assets/upload-seed-files.mjs first and reuse it)
```

## School identity
Use the local school's id so local and staging match.
```sql
begin;
insert into schools (id, slug, name, short_name, plan, timezone) values
  ('10000000-0000-0000-0000-000000000002', 'demo-academy', 'Demo Academy', 'Demo', 'tier1', 'America/Nassau')
on conflict (id) do nothing;
insert into school_profiles (school_id) values ('10000000-0000-0000-0000-000000000002') on conflict do nothing;
insert into school_branding (school_id, brand_primary, brand_accent, theme_tokens, wordmark_line1, wordmark_line2)
values ('10000000-0000-0000-0000-000000000002', '#1f3a5f', '#c8772e', '{}'::jsonb, 'Demo', 'Academy')
on conflict (school_id) do nothing;
insert into rebuild_state (school_id) values ('10000000-0000-0000-0000-000000000002') on conflict do nothing;
commit;
```
No `school_domains` row: the demo school has no public site.

## Accounts
`demo-users.mjs` calls `auth.admin.createUser({ email, password, email_confirm: true })`, so no email is sent. Ids are fixed: `…0000000000d1` to `d3`.

| Email | Role | Sections |
|---|---|---|
| `demo-admin@example.com` | `school_admin` | |
| `demo-editor@example.com` | `editor` | |
| `demo-coach@example.com` | `section_editor` | `athletics`, `events` |

Passwords come from `DEMO_ADMIN_PASSWORD`, `DEMO_EDITOR_PASSWORD`, `DEMO_COACH_PASSWORD` in the gitignored `backend/supabase/.env.staging`. Never print or commit them. `school_members` and `member_sections` rows are inserted by the SQL, after the accounts exist.

## Content
Copy the table shapes from the matching file in `backend/seed-assets/`, with invented text.

| Area | Minimum |
|---|---|
| School year | 2026–2027, current, with theme |
| Announcements | one each of live, scheduled, expired, archived; one pinned |
| Events | 8, spread over the current month |
| Terms | 3 |
| Lunch | current week, 5 days |
| Documents | 4 of different types |
| Uniforms | 2 groups, 2 options each |
| People | 5 staff, 2 student leaders (one without consent) |
| Athletics | 3 teams, 3 honours |
| Admissions | 3 steps, 3 dates, 3 items, 3 fees, 2 payment methods, application form |
| Academics | 3 divisions, 4 grades, 2 categories with 4 courses, 3 achievements, 1 schedule |
| About | 3 of each list |
| Gallery | 6 photos, 2 categories |
| Messages | 3, addressed from `@example.com` |

The script deletes the demo school's content rows and inserts them again, always filtered by the demo school id.

## Pending draft
Sign in as the editor on staging, change two announcements and one event, press "Submit for approval".

## Run (staging)
From `backend/`, with `.env.staging` loaded in the same command:
1. `node demo/demo-users.mjs`
2. `supabase.cmd db query --linked -f demo/demo-school.sql`
3. `node demo/upload-demo-files.mjs`

The Supabase access token may have been deleted after setup. If calls return 401 or 403, the owner issues a new one.
