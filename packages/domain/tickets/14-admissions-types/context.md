# Domain ticket 14 — Admissions types

## Parent

`tickets/44-admissions-redesign`

## Why

The admin and the public site read the same four admissions tables. Shared camelCase types live in the domain package, as for athletics.

## End state

`packages/domain/src/admissions/` exports `AdmissionStep`, `AdmissionDate`, `Fee`, `RequiredDocument` (camelCase mirrors of the rows). Placeholder detection reuses `hasPlaceholderText` from `athletics`.

## Technical implementation

Files: `admissions.types.ts`, `index.ts`; re-export from `src/index.ts`. All rows carry `id, schoolId, sortOrder, archivedAt, publishedAt` plus their content columns (`title/bodyMd`, `label/dateText`, `level/amountText/note`, `label/note`).
