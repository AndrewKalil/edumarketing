# Ticket 46 — Technical implementation

## Labels and titles

- `src/constants/drafts.ts`: add field labels for the `documents` table (`name` "Name", `type` "Type", `grade` "Grade", `school_year_id` "School year", `description` "Description", `file_media_id` "File"). `documents: "Document"` already exists as the table label.
- `useLiveRowNames`: documents already map id → name; extend the formatter so a document row title is "Document: {name}" with "(new)" / "(archived)" suffixes from the change op and `archivedAt`.

## File change value

- Add `ValueKind.File` in `ChangeValue.types.ts`, a `FileValue` component in `ChangeValue/FileValue`, and register it in `VALUE_COMPONENTS`.
- `getValueKind` returns `File` when the column is `file_media_id` and the table is `documents`; other media columns (`image_media_id`, …) stay `Media`.
- `FileValue` loads `getMediaById(mediaId)` (react-query, `MEDIA_QUERY_KEYS.byId`) and renders: `FileText` icon, `getFileNameFromPath(media.path)`, `formatBytes(media.sizeBytes)`, and an "Open" link to `getMediaPublicUrl`. Old value and new value use the same component, so the row shows old on the left and new on the right as for other changed fields.
- Remove `file_media_id` from `MEDIA_VALUE_FIELDS` so it is no longer rendered as a thumbnail.

## Blocking issue for missing grade

- In the review issues builder (where "missing required field" items are produced) add a rule: a `documents` row yields one issue per message from `getMissingDocumentFields` (ticket 19): "Add a PDF", "Add a name", "Choose a type", "Choose a grade for this book list". Each links to `documents?edit=<id>` (the setup/edit modal, ticket 48).
- Reuse the existing issue renderer; do not add a new component.

## Commands

`pnpm --filter admin exec tsc -p tsconfig.app.json --noEmit`, `npx eslint --fix <file>`.

## Tests

Paused project-wide.
