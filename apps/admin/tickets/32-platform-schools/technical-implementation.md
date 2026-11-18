# Ticket 32 — Technical implementation

Wizard state in one `useFormik` instance (steps are subcomponents receiving slices, per the form-grouping rule), validated per step with yup; slug auto-generated from the name with a uniqueness pre-check (`select count` on `schools`); hostname optional.

Submit handler order: `createSchool(...)` → on `SLUG_OR_DOMAIN_TAKEN` show the field error → `inviteUser({ schoolId, email, role: 'school_admin' })` → success screen. If the invite fails after the school was created, show a clear state ("School created. The invitation could not be sent. Resend it from the school's Users screen as platform admin.") rather than rolling back.

List data: `schools` (+ `school_domains`, storage via `school_storage_usage` per school: one RPC call per row replaced by a platform-only `platform_school_overview()` RPC returning all rows in one query; add it to backend ticket 31 when implementing this screen).

## Tests
Wizard validation per step; slug/hostname collisions; atomic create then invite; partial failure state; list rendering with plans and storage; turn off/on confirmation and effect (school hidden from public view); school admins/editors cannot reach `/platform/*`; neutral theme applies; axe; 390px.
