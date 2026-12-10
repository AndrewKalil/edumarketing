# 60 — Documents accept images (backend)

## Parent
`tickets/67-lunch-menu-photo`

## Why
A lunch menu photo is stored as a document. The `documents` bucket and the `media_bucket_mime` check allow only `application/pdf`.

## End state
- `storage.buckets.documents.allowed_mime_types` = pdf, image/jpeg, image/png, image/webp. Size limit stays 10 MB.
- `media_bucket_mime`: bucket `documents` accepts the same four types. `images` bucket unchanged. `media_alt_required` unchanged (documents need no alt text).
- `public_api.documents` already exposes `mime_type`; no view change.
- No type-vs-mime rule in SQL: any document may be a photo; only the site decides how to show it.

## Builds on
`20260101000500_media.sql`, `20260101001800_storage.sql`

## References
`docs/schema.md` media section

## As built
- Constraint and bucket list checked in the local database. Browser QA (upload, Storage refusal, view row) not yet done.
