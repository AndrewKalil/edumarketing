# Ticket 21 — Technical implementation

## Generator (`scripts/generate-seed.ts`), structure
```
scripts/generate-seed/
  generateSeed.ts            # orchestrates, writes seed.sql
  generateSeed.types.ts      # SeedJson types (or import from content-model.ts)
  generateSeed.constants.ts  # table order, placeholder alt texts policy
  generateSeed.utils.ts      # sqlString(), sqlJson(), sqlUuid(), insertStatement()
  mappers/                   # one file per area: school.ts, calendar.ts, lunch.ts, people.ts, pageSections.ts, ...
  generateSeed.test.ts       # snapshot-free assertions: counts, FK order, no unmapped keys
```
Run: `pnpm tsx scripts/generate-seed/generateSeed.ts > backend/supabase/seed.sql`.

**Order** (FK-safe): `schools` → `school_profiles`, `school_branding`(needs media) → `media` → `school_years` → everything else. Insert `media` first and `update school_branding set crest_media_id` afterwards if needed to avoid cycles.

**Idempotent form**
```sql
insert into events (id, school_id, title, starts_at, ...) values (...)
on conflict (id) do update set title = excluded.title, starts_at = excluded.starts_at, ...;
```

**Unmapped data check.** The generator walks the JSON and fails if any key is neither mapped nor listed in an explicit `IGNORED_KEYS` constant. Catches silent drops when the handoff JSON changes.

**Alt text.** Media rows need alt text or `is_decorative`. Take alt from the JSON (`*_alt`). If missing, fail with the path of the offending image; never fabricate descriptions.

**Consent.** `consent_recorded = true` → `consent_recorded_at = '2026-08-01T00:00:00Z'` (a fixed seed date), `consent_note = 'Seed data'`.

**Page sections.** For each `page_content` block, write the `page_sections` row from `heading/body_md/image`, then apply the table in ticket 15: `data.buttons[]` → `cta1/cta2`; `data.link` → `cta1`; `data.note|_note|notes_md|supplier_note|price_md|facebook_text` → `note_md`; `data.subline` → `subheading`; `data.caption` → `caption`; `data.links|images|groups|methods|quote` → `page_section_items`. `data.lede_paragraphs` are appended to `body_md` separated by blank lines. `data.topics` → `school_profiles.contact_topics`; `data.map_placeholder` is dropped (listed in `IGNORED_KEYS` with a comment).

## `seed.dev.sql` (local only)
```sql
-- password for every dev user: "password" (local stack only)
insert into auth.users (id, instance_id, aud, role, email, encrypted_password, email_confirmed_at,
                        raw_user_meta_data, created_at, updated_at)
values
  ('00000000-0000-0000-0000-0000000000a1', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
   'platform@dev.local', crypt('password', gen_salt('bf')), now(), '{"full_name":"Andrew (platform)"}', now(), now()),
  -- school_admin, editor, section editor (lunch), section editor (athletics + events) ...
;
insert into auth.identities (...) ... ;   -- Supabase requires an identity row for email sign-in
insert into platform_admins (user_id) values ('00000000-0000-0000-0000-0000000000a1');
insert into school_members (...) ...;
insert into member_sections (...) ...;
```
Dev accounts: `platform@dev.local`, `admin@dev.local`, `editor@dev.local`, `canteen@dev.local` (lunch), `coach@dev.local` (athletics + events), `nobody@dev.local` (no membership, for the "No access yet" screen). The file starts with a guard: `do $$ begin if current_setting('app.env', true) = 'production' then raise exception ...; end if; end $$;` as a belt-and-braces check.

## `scripts/seed-media.ts`
Uses the local service-role key (read from `supabase status -o json`) to upload each file listed by the generator to `images/{school_id}/seed/{uuid}-{name}.webp` and verify the `media` row exists (seed.sql creates the rows with the final path; the script uploads the bytes). Convert JPEG→WebP at 2000px and 1200px with `sharp`. Exits non-zero if any file in the JSON is missing on disk.

## `config.toml`
```toml
[db.seed]
enabled = true
sql_paths = ["./seed.sql", "./seed.dev.sql"]
```

## Tests
- `generateSeed.test.ts`: every top-level JSON key is mapped or ignored; row counts per table equal JSON array lengths; no `insert` precedes its FK target; running the generator twice yields identical output
- pgTAP `0021_seed.test.sql` (runs after reset): 39 `page_sections`; every `page_sections` row passes its definition; Sunland has exactly one current year; every student has consent; the 6 dev users exist; `select count(*) from events` equals JSON length
