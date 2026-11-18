# Ticket 05 — QA checklist

- [ ] `pnpm db:reset` applies `0005_media` then `0006_school_identity` in that order
- [ ] A second `is_current = true` year for the same school is rejected
- [ ] Overlapping non-archived years are rejected
- [ ] `brand_primary = 'green'` is rejected; `'#173F2A'` accepted
- [ ] `theme_tokens = '[]'` is rejected
- [ ] `school_year_label_for` returns the right label for 31 July, 1 August, 1 January
- [ ] Member of school A sees A's profile and branding, not B's
- [ ] `anon` selecting any of the three tables returns zero rows or permission denied
- [ ] Updating `school_profiles` as a superuser stamps `updated_at`
- [ ] Deleting a media row used as crest sets `crest_media_id` to null instead of failing
- [ ] `pnpm db:test` passes
