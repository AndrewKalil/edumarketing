# Technical implementation

## Files
```
components/PostCard/                  # shared by the feed and the detail page
  PostCard.tsx  PostCard.types.ts  PostCard.utils.ts  PostCard.module.scss
  PostCardHeader/  PostCardMedia/  PostCardActions/
pages/AnnouncementsPage/
  AnnouncementsPage.tsx             # column + list + load-more
  AnnouncementsPage.hooks.ts        # visible count, IntersectionObserver sentinel, loadMore
  AnnouncementsPage.constants.ts    # POSTS_PER_BATCH = 10
```
- Delete `AnnouncementItem/` and `Pagination/` and their utils once unused.
- `PostCard` takes the service `Announcement`; `getAnnouncementPostKind` (domain) picks the media layout. Photo via `SmartImage` with `sizes="(min-width: 720px) 680px, 100vw"` and the focal point.
- All data is already loaded by `getAnnouncements`; "load more" only raises the number rendered, so no new requests. The built page renders the first batch.
- Observer starts only after hydration (`useIsHydrated`). The button calls the same `loadMore`.
- Copy link: `navigator.clipboard.writeText(new URL(path, origin))`, then antd `message.success("Link copied")`. Share: `navigator.share` if present.
- Styling: SCSS module with `@apply`; card `bg-white rounded-xl shadow-sm`, chip colours from semantic tokens (`--color-warning-bg`), page bg `--color-tint-2`. No hex literals; no dark-mode `dark:` in `@apply`.
- Detail page: replace `AnnouncementArticle` markup with `PostCard`; keep `AnnouncementLinks` only if links/attachments are not already in the card (they are, so delete it).
- Page `<title>` and meta: headline, else "Announcement from <date>"; share image = post photo when present (existing share-image logic).

`npx eslint --fix`, `pnpm --filter sunland typecheck`, `pnpm --filter sunland build`.
