# Ticket 20 — QA checklist

- [ ] `pnpm db:reset` creates both buckets with the expected limits and MIME types
- [ ] A section editor can upload into their own school's folder only
- [ ] Uploading to another school's folder is rejected
- [ ] A path whose first segment is not a uuid is rejected
- [ ] Overwriting (update) an existing object is rejected for every role
- [ ] An editor cannot delete an object; a school admin can, in their own school only
- [ ] A 6 MB image and a 12 MB PDF are rejected by the bucket
- [ ] An `image/gif` upload is rejected by the bucket
- [ ] Public GET of an uploaded image URL works without a token
- [ ] `mediaPaths.test.ts` passes in `packages/domain`
- [ ] `pnpm db:test` passes
