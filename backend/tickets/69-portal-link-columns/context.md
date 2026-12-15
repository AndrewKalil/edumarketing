# 69 — Portal link columns (backend)

## Parent
`tickets/79-portal-links`

## End state
- `school_profiles.parent_portal_url text` and `school_profiles.teacher_portal_url text`, both nullable, each with `check (value is null or value ~ '^https?://')`.
- `public_api.schools` exposes both, appended at the end (a replaced view may only append).
- Both are editable through the draft engine like other profile columns (`school_profiles` is already in `editable_tables`; check nothing else lists columns).
- `backend/seed-assets/school/contact.sql` sets Sunland's `parent_portal_url` to `https://sis.factsmgt.com/family-portal/en-us?districtcode=sb-bhs` and `teacher_portal_url` to `https://sis.factsmgt.com/admin?districtcode=sb-bhs`. These are Sunland's real addresses.
- **Staging:** after merge, `db push --linked` for the two migrations, then `db query --linked -f backend/seed-assets/school/contact.sql`. Verify the public view returns both. (Production: same, when it is promoted.)

## Builds on
`20260101010100`/`20260101010200` athletics requirements (latest view body; re-check it is still the latest before copying).
