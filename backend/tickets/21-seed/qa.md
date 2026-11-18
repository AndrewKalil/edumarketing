# Ticket 21 — QA checklist

- [ ] `pnpm tsx scripts/generate-seed/generateSeed.ts` succeeds and rewrites `seed.sql` with no diff on a second run
- [ ] The generator fails with a clear message when an image has no alt text
- [ ] The generator fails when the JSON gains an unmapped key
- [ ] `pnpm db:reset` loads `seed.sql` and `seed.dev.sql` without error
- [ ] 39 `page_sections` exist and each passes its definition
- [ ] Sunland has one current school year and the theme text "Equipped for every good work."
- [ ] `[bracketed]` placeholders appear verbatim in the data
- [ ] Every student leader has `consent_recorded_at` set
- [ ] `pnpm tsx scripts/seed-media.ts` uploads every image; the public URL of the crest loads
- [ ] You can sign in locally as each of the six dev users
- [ ] `grep -rn "seed.dev" backend/supabase/config.toml` is the only reference; no workflow runs the dev seed against staging/prod
- [ ] `pnpm db:types` still generates after the seed loads
- [ ] `pnpm db:test` passes (including `0021_seed.test.sql`)
