# Ticket 32 — QA checklist

- [ ] The Deno/import-map spike is done and its decision is recorded in this ticket
- [ ] With a draft that renames an event, the response for `/calendar` shows the new title; the public site (`public_api`) still shows the old one
- [ ] Calling again with the returned `seq` and `siteVersion` returns `{ unchanged: true }`
- [ ] After another autosave, `seq` increases and the snapshot is rebuilt
- [ ] A different editor asking for my draft gets 403; a school admin gets it
- [ ] A request for a draft of another school gets 403
- [ ] An unknown `path` returns 422
- [ ] No service-role key is used (grep the function folder)
- [ ] Calls without a token return 401
- [ ] A student without consent created in a draft is absent from the snapshot
- [ ] `deno test` passes
