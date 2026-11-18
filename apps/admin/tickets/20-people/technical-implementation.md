# Ticket 20 — Technical implementation

Table `people`: `honorific` [change], `full_name` [blur], `role` [change], `gender` [change], `division` [change], `display_title` [blur], `image_media_id` [confirm], `profile_url` [blur], `school_year_id` [change], `show_on_site` [change]; consent: `consent_recorded_at` [change; checkbox writes `now()` ISO or `null`], `consent_note` [blur].

Student role options are restricted to the leadership roles; staff options exclude them (mirrors DB checks). Changing gender updates the label preview immediately (derived, not stored).

`removeConsentAndArchive(personId)` records the two-change batch described above. Second-principal warning: `getDuplicatePrincipal(people)` util (warning text from the catalogue).

List: `Tabs` Staff/Students (URL `?tab=`), students filter by school year (default current). Row: photo or initials, name, title preview, division, status, consent badge. Drag reorder via shared `DragSortCardList` or the shared sortable list from ticket 17.

## Tests
- Gender change updates preview and role wording
- Student without consent: badge, review-screen validation message, publish blocked by the database
- Remove consent → two-change batch; publishing both succeeds, publishing only the consent clear fails the constraint (message surfaced)
- Staff/student role option sets
- Second principal warning
- Previous-year students listed under the year filter, never in the website snapshot
- Reorder on drop
- axe; 390px
