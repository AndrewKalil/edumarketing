# Ticket 19 — Technical implementation

Table `documents`: `name` [blur], `description` [blur], `type` [change; restricted options], `grade` [change; required for book lists], `school_year_id` [change; default current], `file_media_id` [confirm via FileField].

`getCreatableDocumentTypes(membership)` in `~utils` (uses domain `DOCUMENT_TYPE_SECTIONS` + `canEditDocumentType`). Group labels from a constant (table in design §11.10).

`guessGradeFromFileName(name)` pure util (tests: "Grade 4 books.pdf", "G4", "pre-k", "Year 7 → Grade 7?" returns null when unsure). Bulk upload dialog (`BulkUploadDialog`): drop zone → validate each PDF (ticket 15) → upload in parallel (max 3) → table with editable grade/year → "Create drafts" records `create` changes (one batch).

Used-by: `getDocumentUsage(documentId)` reading announcements (live + overlay) with link to each.

## Tests
- Creatable types per role (coach: athletics forms only; documents editor: all)
- Grade required for book lists (soft message; publish validation catches empty)
- Guess-grade table; bulk upload review and batch creation; partial failure leaves successfully uploaded files as orphans (reported, not silently lost) and lets the user retry the rest
- Used-by list and the archive warning
- Storage meter thresholds (80%/95%) and visibility (school admin only)
- Grouping/sorting: book lists by grade order
- axe; 390px
