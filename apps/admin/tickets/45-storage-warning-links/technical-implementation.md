# Ticket 45 — Technical implementation

## Thresholds

- Import `STORAGE_WARNING_PERCENT` and `STORAGE_DANGER_PERCENT` (defined in ticket 19, `src/services/storage/storage.constants.ts`) into `NeedsAttention`. Delete `STORAGE_WARNING_RATIO` and `PERCENT_FACTOR` if no longer used; compute `percent = Math.round(bytesUsed / bytesLimit * 100)`.
- Use `getStorageLevel(percent)` (ticket 19 util) to choose normal / warning / danger.

## Link helper

`src/utils/getDocumentsSortedBySizePath.ts`:

```ts
export const getDocumentsSortedBySizePath = (schoolSlug: string): string =>
  generatePath(`${AppRoute.School}/${SchoolRoutePath.Documents}`, { schoolSlug }, { sort: DocumentSort.Size });
```

`DocumentSort` is an enum (`Name = "name"`, `Size = "size"`) in `src/constants/documents.ts`, shared with the Documents page.

## Dashboard

- `NeedsAttention` storage item: title "Storage is {percent}% full", action link "Manage documents" → helper. Visible to school admins only (unchanged). At `Danger` level the item uses `--color-danger` instead of `--color-warning`.

## Upload errors

- `FileUploadErrorCode.StorageFull` in `FileField` and `ImageField`: `getFileErrorMessage` stays as text. A new `StorageFullAlert` is not needed: add an optional `action` to the error `Alert` in each field, rendered when `useCan` says the user is a school admin: `<Link to={path}>Manage documents</Link>`. Other roles see "There isn't enough storage space for this file. Ask your school admin to free up space."
- Update `FILE_FIELD_COPY.storageFull` and the `ImageField` equivalent to that sentence (design §12.4); keep one constant `STORAGE_FULL_COPY` in `src/constants/storage.ts` (file exists) and use it from both fields.

## Commands

`pnpm --filter admin exec tsc -p tsconfig.app.json --noEmit`, `npx eslint --fix <file>`.

## Tests

Paused project-wide.
