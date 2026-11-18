# Ticket 20 — Storage buckets and policies

## Parent
`tickets/02-content-schema/context.md`

## Why this ticket exists
Photos and PDFs live in Supabase Storage. Buckets, size and type limits, and per-school path rules must be enforced by the storage policies, not just by the admin UI, so a modified client cannot write into another school's folder or upload an executable.

## What you will have at the end
Migration `0020_storage.sql`:
- Buckets `images` and `documents` (public read) with size and MIME limits
- Insert policy: authenticated members who can edit something, only under `{school_id}/…`
- No update policy (files are immutable; replacing a photo means a new file and a new `media` row)
- Delete policy: school admins, and only through the cleanup job or the "delete file" action
- A path convention and a naming helper shared with the admin upload code

## What this builds on
Tickets 03, 06.

## Key concepts
**Path convention:** `{school_id}/{yyyy}/{uuid}-{slugified-name}.{ext}`. The first segment is the school id and is what policies check; the `media.path` column stores the same string.

**Two image sizes.** The free plan has no image transformations, so the admin uploads a 2000px WebP (stored in `media.path`) and a 1200px variant next to it (`…-1200.webp`). The web derives `srcset` from the path convention; `packages/domain` exports the helper.

**Public buckets and unpublished PDFs.** A public bucket serves any file whose URL is known. File names include a random uuid, so URLs cannot be guessed, which is acceptable for this scope (handoff decision). If that stops being acceptable, make `documents` private and serve through signed URLs from an edge function. Record this trade-off in the runbooks.

**Storage limits at two layers.** Bucket config (hard limit) and `media` constraints (ticket 06) agree: images ≤ 5 MB, PDFs ≤ 10 MB.

## Affected files
- `backend/supabase/migrations/0020_storage.sql`
- `backend/supabase/tests/database/0020_storage.test.sql`
- `packages/domain/src/media/mediaPaths.ts` (path builder + `-1200` variant helper; tested in the domain package)

## References
- `docs/schema.md` §2.5, §2.12 (upload flow)
- `sunland-website-project/supabase/schema.sql` lines 690–709
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §5.5
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §12.4 (storage limits), §8.7–8.8
