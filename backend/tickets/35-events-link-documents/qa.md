# QA — backend/35-events-link-documents

- [ ] `pnpm db:reset` completes with no errors
- [ ] `pnpm db:types` regenerates cleanly; `events` row type includes `link_label`, `link_url`, `document_media_id`
- [ ] `record_change('update', 'events', <id>, 'link_url', '"https://example.com"')` succeeds
- [ ] `record_change('update', 'events', <id>, 'link_url', '"ftp://bad.com"')` raises constraint error
- [ ] `record_change('update', 'events', <id>, 'document_media_id', <media-not-in-documents-bucket>)` raises constraint error
- [ ] `record_change('update', 'events', <id>, 'document_media_id', null)` succeeds
