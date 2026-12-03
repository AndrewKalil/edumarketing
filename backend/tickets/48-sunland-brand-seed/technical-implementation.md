# Technical implementation

`backend/supabase/seed.dev.sql`, `school_branding` insert: add the `theme_overrides` column. Sunland gets `'#173F2A'`, `'#B8892B'` and the `theme_overrides` object copied exactly from `sunland-website-project/content/sunland-seed.json`. Other schools get `'{}'`. `theme_tokens` stays empty, so both apps derive it.

An existing local database is **not** reset (that would lose content entered in the admin). The seed uses `on conflict do nothing`, so run a one-off `update school_branding set brand_primary, brand_accent, theme_overrides, theme_tokens = '{}' where school_id = '10000000-0000-0000-0000-000000000001'` against it.

No migration.
