# Technical implementation

Replace the table body of `apps/admin/src/pages/AnnouncementsPage/` with sibling components:
```
AnnouncementsPage/
  PostPrompt/        # prompt bar + photo shortcut
  PostFilters/       # chips; filter state in AnnouncementsPage.hooks.ts
  PostCard/          # replaces AnnouncementRow (delete AnnouncementRow)
    PostCardHeader/  # crest, name, date, chips, hover tools
    PostCardMedia/   # photo, or attachment row
```
- Data stays from `useAnnouncementOverlay`; chips come from `AnnouncementStatusBadge` plus Pinned, Changed, New and a new `NeedsPhotoDescription` variant (domain: `image alt_pending`).
- Order: pinned first, then newest (`getHeroAnnouncements` is not used here; use the visibility sort helper).
- Hover tools use `.post:hover` / `:focus-within` opacity, not display, so keyboard users reach them.
- Photo via the same media URL helper the other admin pages use; `aspect-ratio: 16 / 9`, `object-fit: cover`, focal point from the media row.
- Crest and school name from the school data hook; no literals.
- `ListPage` pattern is dropped for this page (it is a feed, not a table); the topbar actions still go through `useSetTopBarActions`, title through `useSetPageTitle`.
- Remove unused `admin-table` markup for this page only.

`npx eslint --fix <each file>`, `pnpm --filter admin typecheck`.
