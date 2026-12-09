# QA

- [ ] `supabase migration up` applies the four new migrations in order.
- [ ] Inserting an announcement with title, body and image all null is rejected.
- [ ] Inserting with only an image, or only a title, or only a body is accepted.
- [ ] A blank-string title or body is rejected.
- [ ] Inserting with no slug and a title gives a slugified slug; with no title gives `post-YYYYMMDD-xxxxxx`; two with the same title get `-2`.
- [ ] Existing seed announcements still read from `public_api.announcements`.
- [ ] A photo-only post with an `alt_pending` image cannot be published; with alt text set in the same publish it can.
- [ ] `public_api.announcements` returns the photo-only seed post with null `title` and `body_md`.
- [ ] A user from another school still cannot read or write these rows.
