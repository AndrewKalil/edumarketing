# QA

- [ ] `supabase migration up` applies the three new migrations in order.
- [x] Inserting an announcement with title, body and image all null is rejected.
- [x] Inserting with only an image, or only a title, or only a body is accepted.
- [x] A blank-string title or body is rejected.
- [x] Inserting with no slug and a title gives a slugified slug; with no title gives `post-YYYYMMDD`; two with the same title get `-2`.
- [x] Existing seed announcements still read from `public_api.announcements`.
- [ ] A photo-only post with an `alt_pending` image cannot be published (verified); with alt text set in the same publish it can.
- [x] `public_api.announcements` returns the photo-only seed post with null `title` and `body_md`.
- [ ] A user from another school still cannot read or write these rows.
